import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { CurrencyProvider, type Currency } from './currency';

const euroRegions = new Set('AD AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MC ME MT NL PT SI SK SM VA XK'.split(' '));
const regionalCurrencies: Partial<Record<string, Currency>> = { IN: 'INR', US: 'USD', GB: 'GBP', CA: 'CAD', AU: 'AUD' };


export default async function PricingLayout({ children }: { children: ReactNode }) {
  const header = (await headers()).get('x-vercel-ip-country') ?? '';
  const country = /^[A-Za-z]{2}$/.test(header) ? header.toUpperCase() : '';
  const currency = euroRegions.has(country)
    ? 'EUR'
    : regionalCurrencies[country] ?? 'INR';

  return <CurrencyProvider currency={currency}>{children}</CurrencyProvider>;
}
