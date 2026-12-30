import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { siteUrl } from '../../lib/site';
import { Navigation } from '../navigation';
import { CurrencyStatus, PlanAmount } from './currency';
import { packages } from './packages';
import { SaleCountdown } from './sale-countdown';
import './pricing.css';

export const metadata: Metadata = {
  title: 'Pricing | WiseBuild',
  description: 'Build and monthly maintenance pricing for WiseBuild Starter, Business, and E-commerce websites.',
  ...(siteUrl && { alternates: { canonical: '/pricing' } }),
};

export default function PricingPage() {
  return (
    <div>
      <a className="skip" href="#pricing">Skip to pricing</a>
      <Navigation onPricing />
      <main className="pricing pricing-page-enter" id="pricing">
        <h1 className="sr-only">Pricing</h1>
        <SaleCountdown />
        <div className="pricing-custom">
          <p>Need a bigger store, a booking system, or a web app?</p>
          <Link className="pricing-cta" href="/pricing/custom">
            GET A CUSTOM QUOTE <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <CurrencyStatus />
        <div className="pricing-grid">
          {packages.map(({ id, name, price, originalPrice, maintenance, description, features }) => (
            <article className="pricing-package" key={id}>
              <h2>{name}</h2>
              <p>{description}</p>
              <PlanAmount price={price} originalPrice={originalPrice} maintenance={maintenance} />
              <ul>
                {features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
              </ul>
              <Link className="pricing-cta" href={`/pricing/${id}`} aria-label={`Get started with ${name}`}>
                GET STARTED <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
