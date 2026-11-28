import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon, { type IconName } from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Bulk Laptops, Laptop Rental & IT AMC in Delhi',
  description: 'Bulk refurbished laptops and desktops with GST invoice, laptop rental from ₹1,199/month, CCTV, office AMC and IT asset buyback across Delhi NCR.',
  path: '/corporate',
  image: 'office',
  keywords: ['bulk refurbished laptops delhi', 'laptop on rent delhi', 'desktop rental nehru place', 'computer amc delhi', 'corporate laptop supplier'],
});

const offers: { icon: IconName; t: string; d: string; p: string }[] = [
  { icon: 'package', t: 'Bulk laptops and desktops', d: 'Same-model batches of 5 to 500 units for offices, schools and call centres, with uniform specs and a GST invoice.', p: 'Special pricing on 5+ units' },
  { icon: 'calendar', t: 'Laptop and desktop rental', d: 'Monthly rentals for new hires, projects, exams, events and training.', p: 'From ₹1,199 / month' },
  { icon: 'wrench', t: 'Annual maintenance (AMC)', d: 'Scheduled visits, priority repairs, standby devices and network support.', p: 'Custom plans per device' },
  { icon: 'video', t: 'CCTV for offices', d: 'Multi-camera IP systems with NVR, remote viewing and maintenance.', p: 'Free site survey' },
  { icon: 'recycle', t: 'IT asset buyback', d: 'We buy old office laptops and desktops, with certified data wiping and e-waste disposal.', p: 'Data-wipe certificate' },
  { icon: 'lock', t: 'Corporate data recovery', d: 'Server, RAID and NAS recovery under NDA.', p: 'Priority support' },
];

const faqs = [
  { q: 'What is the minimum order for bulk pricing?', a: 'Bulk pricing starts at 5 units. We also sell single units at the same transparent prices.' },
  { q: 'What documents do I get?', a: 'A GST invoice (eligible for input tax credit), a warranty card for each device, a test report and, for buyback, a data-wipe certificate.' },
  { q: 'What is the minimum rental period?', a: 'Standard rentals are for at least 1 month. Short-term rentals of 1–2 weeks are available for events and exams.' },
];

export default function Corporate() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Business IT: bulk supply, rental and AMC', provider: { '@id': `${site.url}/#business` }, areaServed: 'Delhi NCR', serviceType: 'Computer rental, bulk refurbished supply and AMC' }} />
      <PageHero title="IT solutions for businesses in Delhi NCR" intro="Bulk refurbished laptops and desktops, monthly rentals, CCTV, AMC and asset buyback, all with a GST invoice. One local partner for your office IT." crumbs={[{ name: 'Business', path: '/corporate' }]} image="office">
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={whatsappLink('Hi, I need a bulk / corporate quote.\nCompany: \nRequirement: \nQuantity: ')} target="_blank" rel="noopener noreferrer">Get a bulk quote</a>
          <a className="btn btn-outline-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> {site.phone}</a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we offer" title="Everything your office needs" />
          <div className="grid grid-3">
            {offers.map((o) => (
              <div key={o.t} className="card feature"><span className="icon-box"><Icon name={o.icon} size={22} /></span><h3>{o.t}</h3><p>{o.d}</p><div className="card-foot"><b>{o.p}</b></div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container split top">
          <div>
            <span className="eyebrow">Rental</span>
            <h2>Laptop and desktop rental plans</h2>
            <div className="table-wrap mt-3">
              <table>
                <thead><tr><th scope="col">Device</th><th scope="col">Typical configuration</th><th scope="col" className="num">From / month</th></tr></thead>
                <tbody>
                  <tr><td>Basic laptop</td><td>Core i3 · 8 GB · 256 GB SSD</td><td className="num">₹1,199</td></tr>
                  <tr><td>Business laptop</td><td>Core i5 · 8–16 GB · SSD</td><td className="num">₹1,699</td></tr>
                  <tr><td>Performance laptop</td><td>Core i7 · 16 GB · 512 GB SSD</td><td className="num">₹2,499</td></tr>
                  <tr><td>MacBook</td><td>MacBook Air M1</td><td className="num">₹3,999</td></tr>
                  <tr><td>Desktop + monitor</td><td>Core i5 · 8 GB · SSD + 22″</td><td className="num">₹1,299</td></tr>
                  <tr><td>Workstation</td><td>Xeon / i7 + Quadro</td><td className="num">₹4,999</td></tr>
                </tbody>
              </table>
            </div>
            <p className="muted small mt-2">A refundable security deposit applies. Lower rates for 10+ devices or 6+ months.</p>
          </div>
          <div className="media-frame"><Photo k="officeDesk" /></div>
        </div>
      </section>
      <Faq faqs={faqs} />
      <CtaBand title="Equip your team this week." text="Send us your requirement and get a quote within 30 minutes." msg="Hi, I need a bulk / corporate quote." />
    </>
  );
}
