import Link from 'next/link';
import { pageMeta, productListSchema } from '@/lib/seo';
import { products } from '@/lib/products';
import PageHero from '@/components/PageHero';
import ShopBrowser from '@/components/ShopBrowser';
import CategoryTiles from '@/components/CategoryTiles';
import SectionHead from '@/components/SectionHead';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Refurbished Laptops & Desktops in Nehru Place, Delhi',
  description: 'Buy refurbished laptops, desktops, workstations and monitors at Global World, Nehru Place. Real prices, live stock, graded condition, warranty and GST invoice.',
  path: '/shop',
  image: 'laptopDell',
  keywords: ['refurbished laptop nehru place', 'second hand laptop delhi', 'refurbished desktop delhi', 'used computer nehru place', 'refurbished workstation delhi'],
});

export default function Shop() {
  return (
    <>
      <JsonLd data={productListSchema('Refurbished computers at Global World', products)} />
      <PageHero title="Refurbished laptops and computers" intro="Real prices, live stock and honest condition grades, with no “call for price”. Every unit passes a 40-point check and comes with warranty and a GST invoice." crumbs={[{ name: 'Shop', path: '/shop' }]} image="laptopDell">
        <div className="hero-meta">
          <span><Icon name="shield" size={18} /> Up to 1 year warranty</span>
          <span><Icon name="receipt" size={18} /> GST invoice</span>
          <span><Icon name="truck" size={18} /> Delivery across Delhi NCR</span>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="notice mb"><Icon name="laptop" size={18} /><span>We sell <b>refurbished and used laptops only</b>, never new laptops. Want something brand-new? See our <Link href="/gaming-pc">new desktop and gaming PCs</Link>. Buying 5 or more units? Get <Link href="/corporate">bulk pricing</Link>.</span></div>
          <div className="mt-3"><ShopBrowser products={products} /></div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="Categories" title="Shop by category" />
          <CategoryTiles />
        </div>
      </section>
      <CtaBand title="Can’t find your model? Tell us your budget and we’ll source it." text="New stock arrives every week from corporate lease returns." msg="Hi, I'm looking for a refurbished laptop/desktop. My budget is " />
    </>
  );
}
