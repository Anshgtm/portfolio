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

const sharedFeatures = ['Domain included for the first year', 'Mobile-friendly design', 'Contact and WhatsApp links'];

const packages = [
  {
    name: 'Starter',
    price: '₹2,999',
    originalPrice: '₹4,000',
    discount: '25% off',
    maintenance: '₹499',
    maintenanceDays: 60,
    description: 'Put your offer, hours, and contact details on one page.',
    features: ['1 page', ...sharedFeatures, 'Basic SEO'],
  },
  {
    name: 'Business',
    price: '₹8,999',
    originalPrice: '₹12,000',
    discount: '25% off',
    maintenance: '₹999',
    maintenanceDays: 90,
    description: 'Give your services, work, and contact details their own pages.',
    features: [
      'Up to 4 pages',
      ...sharedFeatures,
      'SEO for all pages',
      'Design matched to your brand',
      'Space to show past work or customer reviews',
    ],
  },
  {
    name: 'E-commerce',
    price: '₹14,999',
    originalPrice: '₹20,000',
    discount: '25% off',
    maintenance: '₹1,699',
    maintenanceDays: 120,
    description: 'Let customers browse your products and place orders on your site.',
    features: [
      'Setup for up to 20 products',
      ...sharedFeatures,
      'Store and product SEO',
      'Products grouped into easy-to-browse collections',
      'A page for each product with photos, prices, and details',
      'Shopping cart and cash-on-delivery orders',
    ],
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
          {packages.map(({ name, price, originalPrice, discount, maintenance, maintenanceDays, description, features }) => (
            <article className="pricing-package" key={name}>
              <input className="pricing-select" type="radio" name="pricing-plan" value={name} aria-label={`Select ${name}`} />
              <h2>{name}<Check className="pricing-selected-icon" size={22} aria-hidden="true" /></h2>
              <p>{description}</p>
              <p className="pricing-amount">
                <span className="label">ONE-TIME BUILD</span>
                <span className="pricing-price">
                  <s aria-label={`Original price ${originalPrice}`}>{originalPrice}</s>
                  <span className="pricing-discount">{discount}</span>
                </span>
                <strong>{price}</strong>
                <span>{maintenanceDays} days of maintenance included</span>
                <span>{maintenance}/month after that</span>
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
        <section className="pricing-custom" aria-labelledby="pricing-custom-title">
          <div>
            <h2 id="pricing-custom-title">Custom projects</h2>
            <p>Need a bigger store, a booking system, or a web app? Tell us what you need and we’ll put together a quote.</p>
          </div>
          <a className="pricing-cta" href="/#contact">
            GET A CUSTOM QUOTE <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>
      </main>
    </>
  );
}
