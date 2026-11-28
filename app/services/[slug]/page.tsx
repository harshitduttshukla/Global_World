import { notFound } from 'next/navigation';
import { services, getService } from '@/lib/services';
import { pageMeta, imageUrl } from '@/lib/seo';
import { site, brands, whatsappLink } from '@/lib/site';
import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon, { WhatsAppIcon } from '@/components/Icon';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: s.image });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const isCctv = s.slug === 'cctv-camera-installation';

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: s.title, serviceType: s.title, description: s.metaDescription,
        image: imageUrl(s.image), url: `${site.url}/services/${s.slug}`,
        provider: { '@id': `${site.url}/#business` }, areaServed: { '@type': 'City', name: 'Delhi' },
        offers: { '@type': 'Offer', priceCurrency: 'INR', price: s.price.replace(/[^\d]/g, ''), availability: 'https://schema.org/InStock' },
      }} />
      <PageHero title={`${s.title} in Nehru Place, Delhi`} intro={s.intro} crumbs={[{ name: 'Services', path: '/services' }, { name: s.title, path: `/services/${s.slug}` }]} image={s.image}>
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> {site.phone}</a>
          <a className="btn btn-wa btn-lg" href={whatsappLink(`Hi, I need ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Get a quote</a>
        </div>
        <div className="hero-meta">
          <span><Icon name="tag" size={18} /> From {s.price}</span>
          <span><Icon name="clock" size={18} /> {s.time}</span>
          <span><Icon name="shield" size={18} /> Warranty included</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split top">
          <div>
            <span className="eyebrow">What we fix</span>
            <h2>Common problems we solve</h2>
            <ul className="check-list mt-3">{s.problems.map((p) => <li key={p}><Icon name="check" size={18} /><span>{p}</span></li>)}</ul>
            {!isCctv && <p className="muted mt-3"><b style={{ color: 'var(--ink)' }}>Brands:</b> {brands.join(', ')}.</p>}
          </div>
          <div className="media-frame"><Photo k={s.image} alt={`${s.title} at ${site.name}, Nehru Place`} /></div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split top">
          <div>
            <span className="eyebrow">Our process</span>
            <h2>How we handle your {isCctv ? 'installation' : 'repair'}</h2>
            <ol className="steps mt-3">{s.process.map((p) => <li key={p}><b>{p}</b></li>)}</ol>
          </div>
          <div className="panel">
            <h3>At a glance</h3>
            <div className="table-wrap mt-2">
              <table>
                <tbody>
                  <tr><th scope="row">Starting price</th><td>{s.price}</td></tr>
                  <tr><th scope="row">Typical time</th><td>{s.time}</td></tr>
                  <tr><th scope="row">Diagnosis</th><td>Free</td></tr>
                  <tr><th scope="row">Warranty</th><td>{isCctv ? '1 year on installation + brand warranty' : '3–6 months on replaced parts'}</td></tr>
                  <tr><th scope="row">Payment</th><td>Cash, UPI and cards, with a GST invoice</td></tr>
                </tbody>
              </table>
            </div>
            <a className="btn btn-block mt-3" href={whatsappLink(`Hi, I need ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">Ask for an exact price</a>
          </div>
        </div>
      </section>

      <Faq faqs={s.faqs} title={`${s.title}: questions`} />

      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="More services" title="Other repairs we do" link={{ href: '/services', label: 'All services' }} />
          <div className="grid grid-3">{others.map((o) => <ServiceCard key={o.slug} s={o} />)}</div>
        </div>
      </section>
      <CtaBand msg={`Hi, I need ${s.title.toLowerCase()}.`} />
    </>
  );
}
