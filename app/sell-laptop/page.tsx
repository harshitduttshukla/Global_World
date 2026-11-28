import { pageMeta } from '@/lib/seo';
import { whatsappLink, site } from '@/lib/site';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import Icon, { WhatsAppIcon } from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Sell Old Laptop in Nehru Place, Delhi for Instant Cash',
  description: 'Sell your old, used or dead laptop at Global World, Nehru Place. Fair prices for Dell, HP, Lenovo and MacBook, instant UPI or cash, free data wipe.',
  path: '/sell-laptop',
  image: 'laptopWhite',
  keywords: ['sell old laptop delhi', 'sell laptop nehru place', 'sell dead laptop', 'laptop buyback delhi', 'old laptop purchase'],
});

const faqs = [
  { q: 'Do you buy dead or broken laptops?', a: 'Yes. We buy working, broken, water-damaged and dead laptops. Laptops that don’t work are valued for their usable parts.' },
  { q: 'How do I get paid?', a: 'Instantly, by UPI, bank transfer or cash.' },
  { q: 'What documents are needed?', a: 'A valid photo ID. The original bill helps you get a better price, but it isn’t required for most models.' },
  { q: 'Do you also buy desktops and CCTV equipment?', a: 'Yes. We buy desktops, monitors, graphics cards and working DVR/NVR units as well.' },
];

export default function SellLaptop() {
  return (
    <>
      <PageHero title="Sell your old laptop for instant cash" intro="Working, broken or dead. Get a fair quote in minutes and get paid on the spot at our Nehru Place store." crumbs={[{ name: 'Sell Laptop', path: '/sell-laptop' }]} image="laptopWhite">
        <div className="btn-row">
          <a className="btn btn-wa btn-lg" href={whatsappLink('Hi, I want to sell my laptop.\nBrand & model: \nProcessor: \nRAM / Storage: \nCondition: \nCharger available: Yes/No')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Get a quote on WhatsApp</a>
          <a className="btn btn-outline-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> {site.phone}</a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">How it works</span>
            <h2>Four simple steps</h2>
            <ol className="steps mt-3">
              <li><b>Send the details</b><span>Brand, model, processor, RAM, condition and a few photos, on WhatsApp.</span></li>
              <li><b>Get a quote</b><span>Usually within 10 minutes during shop hours.</span></li>
              <li><b>Visit or get a pickup</b><span>We inspect the laptop in front of you.</span></li>
              <li><b>Get paid instantly</b><span>By UPI, bank transfer or cash, with a free, certified data wipe.</span></li>
            </ol>
          </div>
          <div className="media-frame"><Photo k="laptopGrey" /></div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {([['laptop', 'All brands', 'Dell, HP, Lenovo, Asus, Acer, MSI and Apple MacBook.'], ['gamepad', 'Gaming laptops', 'Higher value for RTX laptops in good condition.'], ['recycle', 'Dead and damaged', 'Broken screen, liquid damage or no power: still worth cash.']] as const).map(([ic, t, d]) => (
              <div key={t} className="card feature"><span className="icon-box"><Icon name={ic} size={22} /></span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Faq faqs={faqs} />
      <CtaBand title="Turn your old laptop into cash today." msg="Hi, I want to sell my laptop." />
    </>
  );
}
