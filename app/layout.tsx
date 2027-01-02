import type { Metadata, Viewport } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Anton, DM_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { siteDescription, siteName, siteUrl } from '../lib/site';
import './globals.css';

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });

export const metadata: Metadata = {
  title: `${siteName} — Websites with character`,
  description: siteDescription,
  ...(siteUrl && { metadataBase: siteUrl, alternates: { canonical: '/' } }),
  openGraph: { title: siteName, description: siteDescription, type: 'website', siteName },
};

export const viewport: Viewport = { themeColor: '#efefeb' };

export default function RootLayout({ children }: { children: ReactNode }) {
  const analyticsId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={`${anton.variable} ${dmSans.variable}`} data-scroll-behavior="smooth">
      <body suppressHydrationWarning>{children}</body>
      {analyticsId && <GoogleAnalytics gaId={analyticsId} />}
    </html>
  );
}
