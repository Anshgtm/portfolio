import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteUrl } from '../../lib/site';
import { Navigation } from '../navigation';
import './pricing.css';

export const metadata: Metadata = {
  title: 'Pricing | WiseBuild',
  description: 'Pricing for WiseBuild landing pages, custom websites, and website maintenance.',
  ...(siteUrl && { alternates: { canonical: '/pricing' } }),
};

const packages = [
  {
    name: 'Starter',
    price: '₹2,699',
    originalPrice: '₹2,999',
    discount: '10% OFF',
    description: 'A landing site for your brand.',
    features: ['1–2 pages', 'Responsive UI', 'SEO', '2 months of free maintenance'],
  },
  {
    name: 'Most Value',
    price: '₹5,399',
    originalPrice: '₹6,000',
    discount: '10% OFF',
    description: 'A full website with custom design.',
    features: ['5–10 pages', 'Responsive and custom UI', 'SEO', 'SRM', '1 year of free maintenance'],
  },
  {
    name: 'Maintenance',
    price: '₹399',
    description: 'Keep your existing website up to date.',
    features: ['Website maintenance'],
  },
];

export default function PricingPage() {
  return (
    <>
      <a className="skip" href="#pricing">Skip to pricing</a>
      <Navigation onPricing />
      <main className="pricing" id="pricing">
        <header className="pricing-intro">
          <h1 className="section-title">Pricing<span className="period" aria-hidden="true">.</span></h1>
        </header>
        <div className="pricing-grid" role="radiogroup" aria-label="Select a pricing plan">
          {packages.map(({ name, price, originalPrice, discount, description, features }) => (
            <article className="pricing-package" key={name}>
              <input className="pricing-select" type="radio" name="pricing-plan" value={name} aria-label={`Select ${name}`} />
              <h2>{name}<Check className="pricing-selected-icon" size={22} aria-hidden="true" /></h2>
              <p>{description}</p>
              <p className="pricing-amount">
                {originalPrice && (
                  <span className="pricing-discount">
                    <del aria-label={`Before discount ${originalPrice}`}>{originalPrice}</del>
                    {discount && <span className="label">{discount}</span>}
                  </span>
                )}
                <strong>{price}</strong>
              </p>
              <ul>
                {features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
              </ul>
              <a className="pricing-cta" href="/#contact" aria-label={`Get started with ${name.toLowerCase()}`}>
                GET STARTED <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
