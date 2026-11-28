import type { Metadata } from 'next';
import { site } from './site';
import { images, type ImageKey } from './images';
import type { Product } from './products';

const abs = (path: string) => `${site.url}${path}`;

export function pageMeta({
  title,
  description,
  path,
  keywords,
  image,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: ImageKey;
  type?: 'website' | 'article';
}): Metadata {
  const og = image ? [{ url: images[image].src, width: images[image].w, height: images[image].h, alt: images[image].alt }] : undefined;
  const full = `${title} | ${site.name}`;
  return {
    title: full.length <= 62 ? title : { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title: full.length <= 62 ? full : title, description, url: abs(path), siteName: site.name, locale: 'en_IN', type, ...(og && { images: og }) },
    twitter: { card: 'summary_large_image', title, description, ...(og && { images: og.map((o) => o.url) }) },
  };
}

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['ComputerStore', 'ElectronicsStore', 'LocalBusiness'],
  '@id': `${site.url}/#business`,
  name: site.name,
  alternateName: `${site.name} Laptop Repairing`,
  description: site.tagline,
  slogan: 'Sale · Purchase · Repairs · CCTV',
  url: site.url,
  telephone: site.phone,
  email: site.email,
  logo: abs('/icon.svg'),
  image: [abs(images.repairHands.src), abs('/opengraph-image')],
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Credit Card, Debit Card, Bank Transfer',
  foundingDate: site.founded,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${site.address.street}, New Delhi ${site.address.postalCode}`)}`,
  areaServed: ['Nehru Place', 'South Delhi', 'New Delhi', 'Delhi NCR', 'Noida', 'Gurgaon'].map((name) => ({ '@type': 'Place', name })),
  openingHoursSpecification: site.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  makesOffer: ['Laptop repair', 'Laptop screen replacement', 'Motherboard chip-level repair', 'Data recovery', 'Refurbished laptop sales', 'Old laptop purchase', 'Custom gaming PC builds', 'CCTV camera installation'].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  sameAs: Object.values(site.social).filter((u) => u.split('/').filter(Boolean).length > 2),
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: 'en-IN',
  publisher: { '@id': `${site.url}/#business` },
};

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const productListSchema = (name: string, items: Product[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `${p.name} (Refurbished)`,
      sku: p.id,
      image: abs(images[p.image].src),
      brand: { '@type': 'Brand', name: p.brand },
      description: `${p.specs.join(', ')}. Grade ${p.grade}, ${p.warranty} warranty.`,
      offers: {
        '@type': 'Offer',
        price: p.price,
        priceCurrency: 'INR',
        itemCondition: 'https://schema.org/RefurbishedCondition',
        availability: p.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: { '@id': `${site.url}/#business` },
      },
    },
  })),
});

export const imageUrl = (k: ImageKey) => abs(images[k].src);
