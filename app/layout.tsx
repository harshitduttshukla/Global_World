import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import JsonLd from '@/components/JsonLd';
import { site } from '@/lib/site';
import { localBusinessSchema, websiteSchema } from '@/lib/seo';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const tight = Inter_Tight({ subsets: ['latin'], display: 'swap', weight: ['600', '700'], variable: '--font-tight' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Laptop Repair in Nehru Place, Delhi | Global World',
    template: `%s | ${site.name}`,
  },
  description:
    'Global World, Nehru Place: laptop repair, data recovery, refurbished laptop sale & purchase, custom gaming PCs and CCTV installation. Free diagnosis. Call +91 63937 69830.',
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'Computer repair and sales',
  keywords: ['laptop repair nehru place', 'laptop repair delhi', 'laptop repair near me', 'data recovery delhi', 'refurbished laptop nehru place', 'sell old laptop delhi', 'gaming pc delhi', 'cctv installation delhi', 'Global World Nehru Place'],
  alternates: { canonical: '/' },
  openGraph: { siteName: site.name, locale: 'en_IN', type: 'website', url: site.url },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  formatDetection: { telephone: true, address: true, email: true },
  other: { 'geo.region': 'IN-DL', 'geo.placename': 'Nehru Place, New Delhi', 'geo.position': `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` },
  // verification: { google: 'PASTE_SEARCH_CONSOLE_CODE', other: { 'msvalidate.01': 'PASTE_BING_CODE' } },
};

export const viewport: Viewport = { themeColor: '#0c1424', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${tight.variable}`}>
      <body>
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
