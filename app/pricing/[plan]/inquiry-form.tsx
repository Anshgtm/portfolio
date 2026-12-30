'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function InquiryForm({ planName, email, whatsapp }: { planName?: string; email: string; whatsapp: string }) {
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const introduction = `Hi WiseBuild, I’m ${name.trim() || '[your name]'}.`;
  const message = planName
    ? `${introduction} I’d like to get a website built with your ${planName} plan.`
    : `${introduction} I’d like a custom quote for my project.\n\n${details.trim() || '[your project details]'}`;

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || (!planName && !details.trim())) return;

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const emailQuery = new URLSearchParams({
      view: 'cm', fs: '1', to: email, su: planName ? `${planName} plan inquiry` : 'Custom quote request', body: message,
    });
    const url = submitter?.value === 'whatsapp'
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
      : `https://mail.google.com/mail/?${emailQuery}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form className="inquiry-form" onSubmit={openDraft}>
      <label htmlFor="inquiry-name">Your name</label>
      <input id="inquiry-name" name="name" autoComplete="name" required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} />
      {!planName && (
        <>
          <label htmlFor="inquiry-details">Tell us what you want to build</label>
          <textarea id="inquiry-details" name="details" rows={5} required maxLength={1200} value={details} onChange={(event) => setDetails(event.target.value)} />
        </>
      )}
      <p className="inquiry-message">{message}</p>
      <div className="inquiry-actions">
        <button type="submit" value="email">Send by email <ArrowUpRight size={16} aria-hidden="true" /></button>
        <button type="submit" value="whatsapp">Send on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></button>
      </div>
    </form>
  );
}
