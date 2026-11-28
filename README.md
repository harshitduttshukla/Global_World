# Global_World

Website for **Global World**, a laptop repair shop at G-5, Sahyog Building, Nehru Place, New Delhi. The shop also does sales, purchase and CCTV.

Built with Next.js (App Router) and TypeScript. All pages are statically generated and SEO-optimised.

## Pages

- Home, About, Contact (with a WhatsApp booking form)
- Repair services: 9 service pages and a price list
- Data recovery
- Shop: refurbished laptops, desktops, workstations and monitors, with search and filters, plus 8 category pages
- New gaming, office and workstation PC builds
- Sell your old laptop
- Business: bulk orders, rental and AMC
- Warranty policy
- Blog with 6 articles
- 8 Delhi area pages

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Editing content

All content lives in `lib/`. Pages, the sitemap and structured data update automatically.

| File | What it controls |
| --- | --- |
| `lib/site.ts` | Shop name, phone, WhatsApp, address, hours, GST, domain |
| `lib/products.ts` | Refurbished stock and shop categories |
| `lib/pcs.ts` | New gaming and office PC builds |
| `lib/services.ts` | Repair services, prices and FAQs |
| `lib/blog.ts` | Blog posts |
| `lib/locations.ts` | Area landing pages |
| `lib/images.ts` | Photos and their alt text (files are in `public/images/`) |

## SEO

- Per-page titles, descriptions, canonical URLs, and Open Graph and Twitter tags
- JSON-LD: LocalBusiness, WebSite, Service, Product/ItemList, BlogPosting, FAQPage and BreadcrumbList
- `sitemap.xml`, `robots.txt`, a web manifest and a generated OG image
- Optimised images with `next/image` and descriptive alt text

Stock photos are from [Unsplash](https://unsplash.com/license). Replace them with real photos of the shop when possible.
