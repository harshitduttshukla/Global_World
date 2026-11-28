import { pageMeta } from '@/lib/seo';
import { services } from '@/lib/services';
import { site } from '@/lib/site';
import ServiceCard from '@/components/ServiceCard';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import Link from 'next/link';

export const metadata = pageMeta({
  title: 'Laptop Repair Services & Price List, Nehru Place',
  description: 'Laptop repair price list for Nehru Place, Delhi: screen, battery, motherboard, keyboard, liquid damage, SSD upgrade, overheating, software and CCTV. Free diagnosis.',
  path: '/services',
  image: 'motherboard',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Laptop repair services in Nehru Place" intro="Free diagnosis, a written quote before any work, genuine parts and up to 6 months warranty. Walk in at G-5 Sahyog Building or book a pickup." crumbs={[{ name: 'Services', path: '/services' }]} image="motherboard">
        <div className="hero-meta">
          <span><Icon name="checkCircle" size={18} /> No fix, no fee</span>
          <span><Icon name="clock" size={18} /> Same-day for most repairs</span>
          <span><Icon name="phone" size={18} /> {site.phone}</span>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="grid grid-3">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container narrow">
          <SectionHead eyebrow="Transparent pricing" title="Laptop repair price list" intro="Starting prices for common models. The exact price depends on your model and the part, and you always approve it in writing first." />
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Service</th><th scope="col">Typical time</th><th scope="col" className="num">Starting price</th></tr></thead>
              <tbody>
                {services.map((s) => <tr key={s.slug}><td><Link href={`/services/${s.slug}`}>{s.title}</Link></td><td>{s.time}</td><td className="num"><b>{s.price}</b></td></tr>)}
                <tr><td><Link href="/data-recovery">Data recovery</Link></td><td>1–7 days</td><td className="num"><b>₹1,500</b></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
