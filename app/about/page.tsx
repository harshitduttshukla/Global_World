import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';

export const metadata = pageMeta({
  title: 'About Global World, Laptop Experts in Nehru Place',
  description: 'Global World is a laptop repair, sale and purchase store at G-5 Sahyog Building, Nehru Place, New Delhi. Meet the chip-level technicians behind the counter.',
  path: '/about',
  image: 'repairHands',
});

export default function About() {
  return (
    <>
      <PageHero title="About Global World" intro="Laptop repairing, sale, purchase and CCTV, run from G-5 Sahyog Building in the heart of Nehru Place." crumbs={[{ name: 'About', path: '/about' }]} image="repairHands" />
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>A Nehru Place shop built on straight answers</h2>
            <p className="mt-2">Global World started with a simple idea: tell customers the truth about what’s wrong with their laptop, and charge a fair price to fix it.</p>
            <p>Today our technicians handle everything from screen and battery replacements to chip-level motherboard repair and data recovery. We also give good business laptops a second life through our refurbished program, build brand-new gaming PCs, buy old laptops and install CCTV systems for shops and offices.</p>
          </div>
          <div className="media-frame"><Photo k="motherboard" /></div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            {([
              ['checkCircle', 'Free diagnosis', 'No fix, no fee, on every device.'],
              ['receipt', 'Written quotes', 'You approve the price before we start.'],
              ['recycle', 'Old parts returned', 'You see exactly what we replaced.'],
              ['award', 'Genuine parts', 'Genuine or OEM-grade parts only.'],
              ['shield', 'Real warranty', 'Up to 6 months on repairs, and a published policy.'],
              ['lock', 'Privacy first', 'Your data is never copied or shared.'],
            ] as const).map(([ic, t, d]) => (
              <div key={t} className="card feature"><span className="icon-box"><Icon name={ic} size={22} /></span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <div className="facts">
            <div><small>Business</small><b>{site.business.nature}</b></div>
            <div><small>Established</small><b>{site.founded}</b></div>
            <div><small>Legal status</small><b>{site.business.legal}</b></div>
            <div><small>Team</small><b>{site.business.team}</b></div>
            <div><small>GSTIN</small><b>{site.business.gst}</b></div>
            <div><small>Address</small><b>G-5, Sahyog Building</b></div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
