'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { inquiryFields, type InquiryFields } from '../lib/inquiry';

export function ContactForm() {
  const pending = useRef<{ fields: string; requestId: string } | null>(null);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<InquiryFields>({
    resolver: zodResolver(inquiryFields),
    defaultValues: { name: '', email: '', message: '', website: '' },
  });

  async function submit(fields: InquiryFields) {
    try {
      const serialized = JSON.stringify(fields);
      if (pending.current?.fields !== serialized) {
        pending.current = { fields: serialized, requestId: crypto.randomUUID() };
      }
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, requestId: pending.current.requestId }),
      });
      if (!response.ok) {
        const result = await response.json();
        setError('root', { message: result.message || 'We couldn’t send your inquiry. Please try again.' });
        return;
      }
      pending.current = null;
      reset();
      setSent(true);
    } catch {
      setError('root', { message: 'We couldn’t reach the studio. Please try again.' });
    }
  }

  return (
    <form className="contact-form grid gap-4" action="/api/inquiries" method="post" noValidate onChange={() => setSent(false)} onSubmit={handleSubmit(submit)}>
      <div>
        <label htmlFor="inquiry-name">Your name</label>
        <input id="inquiry-name" autoComplete="name" maxLength={100} required {...register('name')}
          aria-invalid={!!errors.name} aria-describedby={errors.name ? 'inquiry-name-error' : undefined} />
        {errors.name && <p id="inquiry-name-error">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="inquiry-email">Email</label>
        <input id="inquiry-email" type="email" autoComplete="email" maxLength={254} required {...register('email')}
          aria-invalid={!!errors.email} aria-describedby={errors.email ? 'inquiry-email-error' : undefined} />
        {errors.email && <p id="inquiry-email-error">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="inquiry-message">Tell us about your project</label>
        <textarea id="inquiry-message" rows={4} maxLength={5000} required {...register('message')}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'inquiry-message-error' : undefined} />
        {errors.message && <p id="inquiry-message-error">{errors.message.message}</p>}
      </div>
      <div className="contact-trap" aria-hidden="true" inert>
        <label htmlFor="inquiry-website">Website</label>
        <input id="inquiry-website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <button type="submit" className="inline-flex items-center justify-between gap-4" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send inquiry'} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      <p className="status" role="status">{errors.root?.message ?? (sent ? 'Thanks! Your inquiry reached us.' : '')}</p>
    </form>
  );
}
