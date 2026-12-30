import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteUrl } from '../../lib/site';
import { Navigation } from '../navigation';
import './pricing.css';

export const metadata: Metadata = {
  title: 'Pricing | WiseBuild',
  description: 'Build and monthly maintenance pricing for WiseBuild Starter, Business, and E-commerce websites.',
  ...(siteUrl && { alternates: { canonical: '/pricing' } }),
};

const sharedFeatures = ['First-year domain included', 'Mobile-friendly design', 'Basic SEO', 'Contact and WhatsApp'];

const packages = [
  {
    name: 'Starter',
    price: '₹2,999',
    maintenance: '₹499',
    description: 'A landing site for your brand.',
    features: ['1 page', ...sharedFeatures],
  },
  {
    name: 'Business',
    price: '₹8,999',
    maintenance: '₹999',
    description: 'A full website with custom design.',
    features: ['Up to 4 pages', ...sharedFeatures],
  },
  {
    name: 'E-commerce',
    price: '₹14,999',
    maintenance: '₹1,699',
    description: 'An online store for your products.',
    features: ['20 products', ...sharedFeatures, 'Cart and cash on delivery'],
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
          {packages.map(({ name, price, maintenance, description, features }) => (
            <article className="pricing-package" key={name}>
              <input className="pricing-select" type="radio" name="pricing-plan" value={name} aria-label={`Select ${name}`} />
              <h2>{name}<Check className="pricing-selected-icon" size={22} aria-hidden="true" /></h2>
              <p>{description}</p>
              <p className="pricing-amount">
                <span className="label">ONE-TIME BUILD COST</span>
                <strong>{price}</strong>
                <span>{maintenance}/month maintenance</span>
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
        <p className="pricing-add-on">Custom online payment integration is available for an additional ₹19,999.</p>
      </main>
    </>
  );
}
