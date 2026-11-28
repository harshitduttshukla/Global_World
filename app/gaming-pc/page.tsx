import { pageMeta, imageUrl } from '@/lib/seo';
import { pcBuilds } from '@/lib/pcs';
import { site, whatsappLink } from '@/lib/site';
import PcCard from '@/components/PcCard';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon, { type IconName } from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Custom Gaming PC Builds in Nehru Place, Delhi',
  description: 'Brand-new custom gaming PCs, office desktops and workstations built in Nehru Place, Delhi. RTX 4060 to RTX 4080 builds with full warranty and free Delhi delivery.',
  path: '/gaming-pc',
  image: 'gamingSetup',
  keywords: ['gaming pc delhi', 'custom pc build nehru place', 'gaming pc under 1 lakh', 'new desktop pc delhi', 'workstation pc delhi'],
});

const groups = [
  { id: 'gaming', title: 'Gaming PCs', intro: 'From high-FPS esports to 4K ray tracing.', cat: 'Gaming' as const },
  { id: 'office', title: 'Office and home PCs', intro: 'Fast, quiet and reliable everyday desktops.', cat: 'Office & Home' as const },
  { id: 'workstation', title: 'Workstations for creators', intro: 'For editing, 3D, CAD and AI workloads.', cat: 'Workstation' as const },
];

const why: [IconName, string, string][] = [
  ['package', '100% new parts', 'Sealed components with full brand warranty.'],
  ['zap', '24-hour stress test', 'Every build is benchmarked and temperature-checked.'],
  ['sparkle', 'Your look, your way', 'Cabinet, fans and RGB chosen to match your setup.'],
  ['wrench', 'Lifetime support', 'Upgrades, cleaning and troubleshooting whenever you need them.'],
];

const faqs = [
  { q: 'Are these PCs brand new?', a: 'Yes. Every desktop and gaming PC is built from brand-new, sealed components with full manufacturer warranty, typically 3 years on the CPU, GPU and SSD.' },
  { q: 'Can I customise a build?', a: 'Absolutely. Tell us your budget and the games or software you use, and we’ll design a custom build with the cabinet, cooling and RGB you like.' },
  { q: 'Do you sell new gaming laptops?', a: 'No. We sell brand-new desktop and gaming PCs, and certified refurbished laptops.' },
  { q: 'Is EMI available?', a: 'Yes, no-cost EMI is available on most credit cards.' },
];

export default function GamingPc() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'New desktop and gaming PCs',
        itemListElement: pcBuilds.map((p, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'Product', name: p.name, image: imageUrl(p.image), category: `${p.category} desktop PC`, description: `${p.cpu}, ${p.gpu}, ${p.ram}, ${p.storage}`,
            offers: { '@type': 'Offer', price: p.price, priceCurrency: 'INR', itemCondition: 'https://schema.org/NewCondition', availability: 'https://schema.org/InStock', seller: { '@id': `${site.url}/#business` } } },
        })),
      }} />
      <PageHero title="Custom gaming PCs and new desktops" intro="Hand-built in Nehru Place from brand-new parts, with clean cable management and a 24-hour stress test. Delivered ready to play." crumbs={[{ name: 'Gaming & New PCs', path: '/gaming-pc' }]} image="gamingSetup">
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={whatsappLink('Hi, I want a custom PC build. My budget is ')} target="_blank" rel="noopener noreferrer">Plan my custom PC</a>
          <a className="btn btn-outline-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> Talk to a PC expert</a>
        </div>
      </PageHero>

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section${i % 2 ? ' section-alt' : ''}`}>
          <div className="container">
            <SectionHead title={g.title} intro={g.intro} />
            <div className="grid grid-3">{pcBuilds.filter((p) => p.category === g.cat).map((p) => <PcCard key={p.id} pc={p} />)}</div>
          </div>
        </section>
      ))}

      <section className="section section-dark">
        <div className="container split">
          <div className="media-frame"><Photo k="gpu" /></div>
          <div>
            <span className="eyebrow">Why build with us</span>
            <h2>Built properly, supported for years</h2>
            <div className="grid grid-2 mt-3">
              {why.map(([ic, t, d]) => (
                <div key={t}><Icon name={ic} size={22} /><h3 className="mt-2" style={{ fontSize: '1rem' }}>{t}</h3><p style={{ fontSize: '0.93rem' }}>{d}</p></div>
              ))}
            </div>
            <p className="mt-3 small">We also sell new graphics cards, SSDs, RAM, monitors and gaming peripherals. Ask on WhatsApp for today’s prices.</p>
          </div>
        </div>
      </section>
      <Faq faqs={faqs} />
      <CtaBand title="Tell us your budget and we’ll design your PC." text="Get a parts list and price on WhatsApp, usually within the hour." msg="Hi, I want a custom PC build. My budget is " />
    </>
  );
}
