import * as Sentry from '@sentry/nextjs';
import { Resend } from 'resend';
import { database } from '../../../lib/db';
import { inquiryRequest } from '../../../lib/inquiry';

export const runtime = 'nodejs';

function reportFailure(stage: string) {
  console.error(`Inquiry ${stage} failed.`);
  Sentry.captureMessage(`Inquiry ${stage} failed.`, 'error');
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim();
  if (contentType !== 'application/json' || request.headers.get('sec-fetch-site') === 'cross-site') {
    return Response.json({ message: 'Invalid submission.' }, { status: 400 });
  }

  const body = request.body?.getReader();
  const decoder = new TextDecoder();
  let payload = '';
  let bytes = 0;
  try {
    if (!body) return Response.json({ message: 'Invalid submission.' }, { status: 400 });
    while (true) {
      const { done, value } = await body.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32_000) {
        await body.cancel().catch(() => {});
        return Response.json({ message: 'Your submission is too large.' }, { status: 413 });
      }
      payload += decoder.decode(value, { stream: true });
    }
    payload += decoder.decode();
  } catch {
    return Response.json({ message: 'Invalid submission.' }, { status: 400 });
  } finally {
    body?.releaseLock();
  }

  let json: unknown;
  try {
    json = JSON.parse(payload);
  } catch {
    return Response.json({ message: 'Invalid submission.' }, { status: 400 });
  }
  const parsed = inquiryRequest.safeParse(json);
  if (!parsed.success) return Response.json({ message: 'Check your name, email, and message and try again.' }, { status: 400 });

  const { requestId: id, name, email, message, website } = parsed.data;
  if (website) return Response.json({ ok: true });

  const db = database();
  if (!db) return Response.json({ message: 'The contact form is temporarily unavailable. Please email us directly.' }, { status: 503 });

  try {
    await db.inquiry.createMany({ data: { id, name, email, message }, skipDuplicates: true });
    const inquiry = await db.inquiry.findUniqueOrThrow({ where: { id } });
    if (inquiry.name !== name || inquiry.email !== email || inquiry.message !== message) {
      return Response.json({ message: 'Start a new submission and try again.' }, { status: 409 });
    }

    const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env;
    if (!inquiry.notifiedAt && (key || from || to)) {
      try {
        if (!key || !from || !to) throw new Error('Incomplete notification configuration');
        const { error } = await new Resend(key).emails.send({
          from, to, replyTo: email, subject: 'New Fieldwork Studio inquiry',
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }, { idempotencyKey: `inquiry/${id}` });
        if (error) throw new Error('Notification rejected');
        await db.inquiry.update({ where: { id }, data: { notifiedAt: new Date() } });
      } catch {
        reportFailure('notification');
      }
    }
    return Response.json({ ok: true });
  } catch {
    reportFailure('storage');
    return Response.json({ message: 'We couldn’t save your inquiry. Please try again.' }, { status: 503 });
  }
}
