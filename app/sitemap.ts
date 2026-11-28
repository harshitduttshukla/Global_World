import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { services } from '@/lib/services';
import { posts } from '@/lib/blog';
import { locations } from '@/lib/locations';
import { categories } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ['', '/services', '/data-recovery', '/shop', '/corporate', '/warranty-policy', '/gaming-pc', '/sell-laptop', '/blog', '/about', '/contact'];
  return [
    ...staticPages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/shop/${c.slug}`, lastModified: now, changeFrequency: 'daily' as const, priority: 0.9 })),
    ...locations.map((l) => ({ url: `${site.url}/locations/${l.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
