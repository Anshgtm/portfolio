'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import './sale-countdown.css';

const saleEndsAt = Date.parse('2027-01-06T00:00:00+05:30');

export function SaleCountdown({ onHome = false }: { onHome?: boolean }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    function update() {
      const seconds = Math.max(0, Math.ceil((saleEndsAt - Date.now()) / 1_000));
      setRemaining(seconds);
      return seconds;
    }

    if (update() === 0) return;

    const interval = window.setInterval(() => {
      if (update() === 0) window.clearInterval(interval);
    }, 1_000);

    return () => window.clearInterval(interval);
  }, []);

  if (remaining === 0) return null;

  const units = [
    ['days', remaining === null ? null : Math.floor(remaining / 86_400)],
    ['hrs', remaining === null ? null : Math.floor(remaining / 3_600) % 24],
    ['min', remaining === null ? null : Math.floor(remaining / 60) % 60],
    ['sec', remaining === null ? null : remaining % 60],
  ] as const;

  return (
    <section className={onHome ? 'pricing-sale home-sale' : 'pricing-sale'} aria-labelledby="pricing-sale-title">
      <div>
        <h2 id="pricing-sale-title">{onHome ? <Link href="/pricing">New Year Sale ↗</Link> : 'New Year Sale'}</h2>
        <p>Through <time dateTime="2027-01-05">January 5</time> (IST)</p>
      </div>
      <div className="pricing-countdown" role="timer" aria-label="Time left in the New Year Sale">
        {units.map(([label, value]) => (
          <span key={label}><strong>{value === null ? '––' : String(value).padStart(2, '0')}</strong> {label}</span>
        ))}
      </div>
    </section>
  );
}
