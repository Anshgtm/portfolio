'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const currencies = ['INR', 'USD', 'GBP', 'EUR', 'CAD', 'AUD'] as const;
export type Currency = (typeof currencies)[number];
type Rates = Partial<Record<Currency, number>>;

function isCurrency(value: unknown): value is Currency {
  return currencies.some((currency) => currency === value);
}

const CurrencyContext = createContext<{ currency: Currency; rates: Rates | null }>(
  { currency: 'INR', rates: null },
);

export function CurrencyProvider({ children, currency }: { children: ReactNode; currency: Currency }) {
  const [rates, setRates] = useState<Rates | null>(null);

  const needsRates = currency !== 'INR' && rates === null;
  useEffect(() => {
    if (!needsRates) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setRates({});
    }, 5_000);

    async function loadRates() {
      try {
        const response = await fetch('https://api.frankfurter.dev/v2/rates?base=INR&quotes=USD,GBP,EUR,CAD,AUD', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Exchange rates unavailable');
        const rows: { quote: string; rate: number }[] = await response.json();
        const nextRates: Rates = {};
        for (const { quote, rate } of rows) {
          if (isCurrency(quote) && Number.isFinite(rate) && rate > 0) nextRates[quote] = rate;
        }
        if (!controller.signal.aborted) setRates(nextRates);
      } catch {
        if (!controller.signal.aborted) setRates({});
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void loadRates();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [needsRates]);

  return <CurrencyContext.Provider value={{ currency, rates }}>{children}</CurrencyContext.Provider>;
}

function usePricingCurrency() {
  const { currency, rates } = useContext(CurrencyContext);
  const rate = currency === 'INR' ? undefined : rates?.[currency];
  const displayCurrency = rate ? currency : 'INR';
  const formatter = new Intl.NumberFormat(displayCurrency === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency', currency: displayCurrency, minimumFractionDigits: rate ? 2 : 0,
  });
  const amount = (rupees: number, step = 5) => rate
    ? (Math.ceil((rupees * rate + 0.01) / step) * step * 100 - 1) / 100
    : rupees;
  return { amount, format: formatter.format, isEstimate: Boolean(rate) };
}

export function CurrencyStatus() {
  const { currency, rates } = useContext(CurrencyContext);
  if (currency === 'INR') return null;

  return (
    <p className="pricing-currency" role="status">
      {rates === null ? 'Loading exchange rates…' : rates[currency] ? `Approximate prices in ${currency}` : 'Rates unavailable. Showing INR.'}
    </p>
  );
}

export function PlanAmount({ price, originalPrice, maintenance }: { price: number; originalPrice: number; maintenance: number }) {
  const { amount, format, isEstimate } = usePricingCurrency();
  const sale = amount(price);
  const original = amount(originalPrice);
  const discount = isEstimate ? Math.floor(100 * (original - sale) / original) : 25;
  return (
    <p className="pricing-amount">
      <span className="label">ONE-TIME BUILD</span>
      {original > sale && (
        <span className="pricing-price">
          <s aria-label={`Original price ${format(original)}`}>{format(original)}</s>
          <span className="pricing-discount">{discount}% off</span>
        </span>
      )}
      <strong>{format(sale)}</strong>
      <span>{format(amount(maintenance, 1))}/month maintenance</span>
    </p>
  );
}

export function InquiryAmount({ amountInRupees }: { amountInRupees: number }) {
  const { amount, format, isEstimate } = usePricingCurrency();
  return <>{isEstimate && 'Approx. '}{format(amount(amountInRupees))} one-time build</>;
}
