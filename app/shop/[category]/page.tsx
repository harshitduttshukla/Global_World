import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getCategory, products, inr } from '@/lib/products';
import { pageMeta, productListSchema } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import ShopBrowser from '@/components/ShopBrowser';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.description, path: `/shop/${c.slug}`, image: c.image });
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const items = products.filter(c.match);
  const from = items.length ? inr(Math.min(...items.map((p) => p.price))) : null;

  return (
    <>
      <JsonLd data={productListSchema(c.name, items)} />
      <PageHero title={c.h1} intro={c.description} crumbs={[{ name: 'Shop', path: '/shop' }, { name: c.name, path: `/shop/${c.slug}` }]} image={c.image}>
        <div className="hero-meta">
          {from && <span><Icon name="tag" size={18} /> From {from}</span>}
          <span><Icon name="package" size={18} /> {items.filter((p) => p.inStock).length} in stock</span>
          <span><Icon name="shield" size={18} /> Warranty and 7-day replacement</span>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <nav className="chips" aria-label="Product categories">
            <Link href="/shop">All</Link>
            {categories.map((x) => <Link key={x.slug} href={`/shop/${x.slug}`} className={x.slug === c.slug ? 'active' : ''} aria-current={x.slug === c.slug ? 'page' : undefined}>{x.name}</Link>)}
          </nav>
          <ShopBrowser products={items} showTypeFilter={false} />
        </div>
      </section>
      <Faq faqs={[
        { q: `Do ${c.name.toLowerCase()} come with a warranty?`, a: 'Yes. Every unit includes a written warranty (shown on each product), a 7-day replacement guarantee and a GST invoice.' },
        { q: 'Can I check the product before buying?', a: 'Of course. Visit our store at G-5 Sahyog Building, Nehru Place to test it, or check it on delivery anywhere in Delhi NCR.' },
        { q: 'Can you upgrade RAM or SSD before delivery?', a: 'Yes. We can upgrade RAM and SSD on most machines at discounted part prices before handing them over.' },
        { q: 'Do you offer bulk or corporate pricing?', a: 'Yes. Orders of 5 or more units get special pricing. See our business page or WhatsApp us your requirement.' },
      ]} />
      <CtaBand title={`Looking for something specific in ${c.name}?`} text="New stock arrives every week. Tell us the model and budget." msg={`Hi, I'm looking for ${c.name}. My budget is `} />
    </>
  );
}
