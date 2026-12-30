'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function InquiryForm({ planName, email, whatsapp }: { planName?: string; email: string; whatsapp: string }) {
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');
  const [customization, setCustomization] = useState(false);
  const request = planName
    ? `I’d like to get a website built with your ${planName} plan.`
    : 'I’d like a custom quote for my project.';
  const introduction = `Hi WiseBuild, I’m ${name.trim() || '[your name]'}.`;
  const customizationNote = customization ? '\n\nI’d also like some extra customization.' : '';
  const projectDetails = (!planName || customization) && details.trim() ? `\n\n${details.trim()}` : '';
  const message = `${introduction} ${request}${customizationNote}${projectDetails}`;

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
      <p className="inquiry-message">
        Hi WiseBuild, I’m{' '}
        <input aria-label="Your name" name="name" placeholder="Your name" autoComplete="name" required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} />
        . {request}
      </p>
      {planName && (
        <label className="inquiry-customization">
          <input type="checkbox" checked={customization} onChange={(event) => setCustomization(event.target.checked)} />
          I’d like extra customization
        </label>
      )}
      {(!planName || customization) && (
        <>
          <label htmlFor="inquiry-details">{planName ? 'What would you like to add? (optional)' : 'Tell us what you want to build'}</label>
          <textarea id="inquiry-details" name="details" rows={planName ? 3 : 5} required={!planName} maxLength={1200} value={details} onChange={(event) => setDetails(event.target.value)} />
        </>
      )}
      <div className="inquiry-actions">
        <button type="submit" value="email">Send by email <ArrowUpRight size={16} aria-hidden="true" /></button>
        <button type="submit" value="whatsapp">Send on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></button>
      </div>
    </form>
  );
}
