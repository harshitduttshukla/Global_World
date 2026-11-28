import Link from 'next/link';
import { site, brands, whatsappLink } from '@/lib/site';
import { services } from '@/lib/services';
import { products } from '@/lib/products';
import { pcBuilds } from '@/lib/pcs';
import { posts, fmtDate } from '@/lib/blog';
import { locations } from '@/lib/locations';
import { inr } from '@/lib/products';
import { pageMeta } from '@/lib/seo';
import ServiceCard from '@/components/ServiceCard';
import ProductCard from '@/components/ProductCard';
import CategoryTiles from '@/components/CategoryTiles';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import Icon, { WhatsAppIcon } from '@/components/Icon';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';

const base = pageMeta({
  title: 'Laptop Repair in Nehru Place, Delhi',
  description:
    'Laptop repair, data recovery, refurbished laptop sale & purchase, gaming PCs and CCTV at G-5 Sahyog Building, Nehru Place. Free diagnosis: +91 63937 69830.',
  path: '/',
  image: 'repairHands',
});
export const metadata = { ...base, title: { absolute: 'Laptop Repair in Nehru Place, Delhi | Global World' } };

const homeFaqs = [
  { q: 'Where is Global World located?', a: `We are at ${site.address.street}, New Delhi – ${site.address.postalCode}, in the heart of Nehru Place market. Walk in any day, or call ${site.phone} before visiting.` },
  { q: 'Is laptop diagnosis free?', a: 'Yes. Diagnosis is free for every device. You only pay if you approve the written repair quote.' },
  { q: 'Do you sell new laptops?', a: 'No. We sell certified refurbished (used) laptops, desktops and workstations with warranty. For brand-new machines, we build new desktop PCs and custom gaming PCs.' },
  { q: 'Do you buy old laptops?', a: 'Yes. We purchase working, broken and dead laptops for instant cash or UPI. WhatsApp us the model and photos for a quote.' },
  { q: 'Do you install CCTV cameras?', a: 'Yes. We sell and install HD and IP CCTV systems for shops, offices and homes across Delhi NCR, including mobile viewing setup.' },
  { q: 'What warranty do I get?', a: 'Repairs carry 3–6 months warranty on replaced parts. Refurbished products include 3 months to 1 year warranty plus a 7-day replacement guarantee.' },
];

const homeServices = services.filter((s) => s.slug !== 'software-os-installation');

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill"><span className="dot" aria-hidden="true" /> Open today · G-5, Sahyog Building, Nehru Place</span>
            <h1>Laptop Repair, Sale &amp; Purchase in Nehru Place, Delhi</h1>
            <p className="lead">
              Chip-level laptop repairs, data recovery, certified refurbished laptops, custom gaming PCs and CCTV installation. Honest quotes, genuine parts and warranty on every job.
            </p>
            <div className="btn-row">
              <Link className="btn btn-lg" href="/contact">Book a free diagnosis <Icon name="arrow" size={18} /></Link>
              <a className="btn btn-ghost btn-lg" href={whatsappLink('Hi Global World, I need help with my laptop.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp a photo</a>
            </div>
            <div className="hero-trust">
              <div><Icon name="checkCircle" size={22} /><span><b>Free diagnosis</b>No fix, no fee</span></div>
              <div><Icon name="shield" size={22} /><span><b>Up to 6 months</b>Repair warranty</span></div>
              <div><Icon name="clock" size={22} /><span><b>Same-day</b>Most repairs</span></div>
            </div>
          </div>
          <div className="hero-media">
            <div className="frame"><Photo k="repairHands" priority sizes="(max-width: 860px) 100vw, 46vw" /></div>
            <div className="hero-float">
              <span className="icon-box mt-0" style={{ marginBottom: 0 }}><Icon name="wrench" size={20} /></span>
              <div><span className="big">Chip-level</span><br /><small className="muted">Motherboard repair in-house</small></div>
            </div>
            <div className="hero-float hero-float-2">
              <div><b style={{ color: 'var(--ink)' }}>Sale · Purchase · Repairs · CCTV</b><br /><small className="muted">All under one roof</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise band */}
      <section aria-label="Our service promise">
        <div className="container">
          <div className="stats">
            <div><b>₹0</b><span>Diagnosis charge on any device</span></div>
            <div><b>1–3 hrs</b><span>Typical screen &amp; battery repair</span></div>
            <div><b>6 months</b><span>Warranty on replaced parts</span></div>
            <div><b>7 days</b><span>Replacement on refurbished stock</span></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Repair services" title="Laptop repair for every brand and every fault" intro="HP, Dell, Lenovo, Asus, Acer, MSI and Apple MacBook. Written quote before work starts, and your old parts are always returned." link={{ href: '/services', label: 'All services and prices' }} />
          <div className="grid grid-4">{homeServices.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>

      {/* Data recovery */}
      <section className="section section-alt">
        <div className="container split">
          <div className="media-frame"><Photo k="hddOpen" /></div>
          <div>
            <span className="eyebrow">Data recovery lab</span>
            <h2>Recover files from dead hard disks, SSDs and pen drives</h2>
            <p className="muted mt-2">Accidental deletion, a clicking hard disk, a crashed SSD or a laptop that won’t start. We evaluate for free and you pay only if we recover your data.</p>
            <ul className="check-list mt-3">
              <li><Icon name="check" size={18} /><span>HDD, SSD, NVMe, pen drive, SD card and RAID</span></li>
              <li><Icon name="check" size={18} /><span>MacBooks with soldered storage</span></li>
              <li><Icon name="check" size={18} /><span>Strictly confidential, with an NDA available for businesses</span></li>
            </ul>
            <div className="btn-row"><Link className="btn" href="/data-recovery">Data recovery services</Link><a className="btn btn-ghost" href={site.phoneHref}><Icon name="phone" size={18} /> Emergency call</a></div>
          </div>
        </div>
      </section>

      {/* Shop by category */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Sale" title="Shop refurbished laptops and computers" intro="Business-grade machines at a fraction of the original price, tested on a 40-point checklist and graded honestly. We sell refurbished laptops only; we don’t sell new laptops." link={{ href: '/shop', label: 'Browse all stock' }} />
          <CategoryTiles />
        </div>
      </section>

      {/* Products */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead eyebrow="In stock now" title="This week’s refurbished deals" link={{ href: '/shop', label: 'View all products' }} />
          <div className="grid grid-4">{products.filter((p) => p.inStock).slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      {/* Gaming PCs */}
      <section className="section section-dark">
        <div className="container split">
          <div>
            <span className="eyebrow">Brand-new PCs</span>
            <h2>Custom gaming PCs, built by hand in Nehru Place</h2>
            <p className="mt-2">Brand-new sealed parts with full manufacturer warranty, clean cable management and a 24-hour stress test before delivery.</p>
            <div className="table-wrap mt-3" style={{ background: 'transparent', borderColor: '#24304a' }}>
              <table>
                <tbody>
                  {pcBuilds.filter((p) => p.category === 'Gaming').map((p) => (
                    <tr key={p.id}>
                      <td style={{ borderColor: '#24304a' }}><Link href={`/gaming-pc#${p.id}`} style={{ color: '#fff', fontWeight: 600 }}>{p.name}</Link><br /><small>{p.gpu}</small></td>
                      <td className="num" style={{ borderColor: '#24304a', color: '#fff', fontWeight: 600 }}>{inr(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="btn-row"><Link className="btn btn-white" href="/gaming-pc">See all PC builds</Link><a className="btn btn-outline-white" href={whatsappLink('Hi, I want a custom gaming PC. My budget is ')} target="_blank" rel="noopener noreferrer">Plan my build</a></div>
          </div>
          <div className="media-frame tall"><Photo k="gamingRgb" /></div>
        </div>
      </section>

      {/* Purchase */}
      <section className="section">
        <div className="container split">
          <div className="media-frame"><Photo k="laptopWhite" alt="Used laptop being valued for purchase at Global World, Nehru Place" /></div>
          <div>
            <span className="eyebrow">Purchase</span>
            <h2>Sell your old laptop for instant cash</h2>
            <p className="muted mt-2">Working, broken or dead, we buy laptops of every brand. Get a quote on WhatsApp in minutes and get paid on the spot by UPI or cash.</p>
            <ol className="steps mt-3">
              <li><b>Send model and photos</b><span>On WhatsApp, with the processor, RAM and condition</span></li>
              <li><b>Get a fair quote</b><span>Usually within 10 minutes during shop hours</span></li>
              <li><b>Get paid instantly</b><span>With a free, certified data wipe</span></li>
            </ol>
            <div className="btn-row"><Link className="btn" href="/sell-laptop">Sell your laptop</Link></div>
          </div>
        </div>
      </section>

      {/* CCTV */}
      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="eyebrow">CCTV</span>
            <h2>CCTV cameras for shops, offices and homes</h2>
            <p className="muted mt-2">HD and IP camera systems from trusted brands, professionally installed and set up for live viewing on your phone.</p>
            <ul className="check-list mt-3">
              <li><Icon name="check" size={18} /><span>Free site survey and camera planning</span></li>
              <li><Icon name="check" size={18} /><span>DVR/NVR, hard disk, cabling and mobile app setup</span></li>
              <li><Icon name="check" size={18} /><span>Repair, service and annual maintenance for existing systems</span></li>
            </ul>
            <div className="btn-row"><Link className="btn" href="/services/cctv-camera-installation">CCTV installation</Link><a className="btn btn-ghost" href={whatsappLink('Hi, I need a CCTV installation quote.')} target="_blank" rel="noopener noreferrer">Get a quote</a></div>
          </div>
          <div className="media-frame"><Photo k="cctv" /></div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How it works" title="A repair process with no surprises" />
          <div className="process">
            <div><h3>Free diagnosis</h3><p>Walk in, or book a pickup. We find the exact fault, usually while you wait.</p></div>
            <div><h3>Written quote</h3><p>You see the price and parts before any work starts. No hidden charges.</p></div>
            <div><h3>Expert repair</h3><p>Genuine or OEM-grade parts, chip-level work and a full test.</p></div>
            <div><h3>Warranty and handover</h3><p>Old parts returned, GST invoice and up to 6 months warranty.</p></div>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="section section-alt">
        <div className="container narrow">
          <SectionHead eyebrow="Why Global World" title="What you get with us" center />
          <div className="table-wrap">
            <table className="compare">
              <thead><tr><th scope="col"><span className="sr-only">Feature</span></th><th scope="col">{site.name}</th><th scope="col">Typical market seller</th></tr></thead>
              <tbody>
                {[
                  ['Prices', 'Shown on every product', '“Call for best price”'],
                  ['Condition', 'A+ / A / B grade with battery health', 'Just “second hand”'],
                  ['Minimum order', 'Buy 1 or 500', 'Often 5–10 pieces'],
                  ['Warranty', 'Published policy and 7-day replacement', 'Varies by listing'],
                  ['After-sales', 'In-house repair and data recovery lab', 'Sales only'],
                  ['Support', 'Walk-in, phone and WhatsApp', 'Enquiry form'],
                ].map(([k, a, b]) => (
                  <tr key={k}><th scope="row">{k}</th><td><span className="yes"><Icon name="check" size={16} />{a}</span></td><td><span className="no"><Icon name="x" size={16} />{b}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="section" aria-labelledby="brands-h">
        <div className="container center">
          <h2 id="brands-h" className="eyebrow" style={{ fontSize: '0.78rem', letterSpacing: '0.12em' }}>Brands we repair and sell</h2>
          <div className="brands mt-3">{brands.map((b) => <span key={b}>{b}</span>)}</div>
        </div>
      </section>

      {/* Visit + facts */}
      <section className="section section-alt">
        <div className="container split top">
          <div>
            <span className="eyebrow">Visit the store</span>
            <h2>Find us in Nehru Place</h2>
            <div className="kv mt-3">
              <div><Icon name="pin" size={20} /><span><b>{site.name}</b>{site.address.street}, New Delhi – {site.address.postalCode}</span></div>
              <div><Icon name="phone" size={20} /><span><b>Call or WhatsApp</b><a href={site.phoneHref}>{site.phone}</a></span></div>
              <div><Icon name="clock" size={20} /><span><b>Opening hours</b>{site.hours}</span></div>
            </div>
            <h3 className="mt-4">Areas we serve</h3>
            <div className="areas mt-2">{locations.map((l) => <Link key={l.slug} href={`/locations/${l.slug}`}><Icon name="pin" size={14} />{l.name}</Link>)}</div>
          </div>
          <div>
            <iframe className="map" src={site.mapEmbed} loading="lazy" title={`Map showing ${site.name}, ${site.address.street}`} referrerPolicy="no-referrer-when-downgrade" />
            <div className="facts mt-3">
              <div><small>Business</small><b>{site.business.nature}</b></div>
              <div><small>Established</small><b>{site.founded}</b></div>
              <div><small>Legal status</small><b>{site.business.legal}</b></div>
              <div><small>Team</small><b>{site.business.team}</b></div>
              <div><small>GSTIN</small><b>{site.business.gst}</b></div>
              <div><small>Market</small><b>Nehru Place</b></div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Guides" title="From the Global World blog" link={{ href: '/blog', label: 'All articles' }} />
          <div className="grid grid-3">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card post-card">
                <div className="card-media"><Photo k={p.image} sizes="(max-width: 860px) 100vw, 33vw" alt={p.title} /></div>
                <div className="card-body">
                  <p className="post-meta"><span className="cat">{p.category}</span><span>·</span><time dateTime={p.date}>{fmtDate(p.date)}</time></p>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={homeFaqs} />
      <CtaBand />
    </>
  );
}
