'use client';

import { useState } from 'react';

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('Copy email');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied!');
    } catch {
      setStatus(email);
    }
  }

  return (
    <button type="button" className="copy-email" onClick={copyEmail} aria-live="polite">
      {status}
    </button>
  );
}
