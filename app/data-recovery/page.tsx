import { pageMeta, imageUrl } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';
import Icon, { type IconName, WhatsAppIcon } from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Data Recovery in Nehru Place, Delhi: HDD, SSD & Laptop',
  description: 'Data recovery in Nehru Place, Delhi from dead hard disks, SSDs, laptops, MacBooks, pen drives and RAID. Free evaluation, no data no charge, fully confidential.',
  path: '/data-recovery',
  image: 'hddOpen',
  keywords: ['data recovery delhi', 'data recovery nehru place', 'hard disk data recovery', 'ssd data recovery delhi', 'pen drive data recovery'],
});

const media: { icon: IconName; t: string; d: string; p: string }[] = [
  { icon: 'drive', t: 'Hard disk (HDD)', d: 'Clicking, beeping, not spinning, bad sectors or a head crash.', p: '₹3,000' },
  { icon: 'zap', t: 'SSD & NVMe', d: 'Not detected, controller failure, firmware lock or a dead SSD.', p: '₹5,000' },
  { icon: 'laptop', t: 'Laptop & MacBook', d: 'Dead laptop, soldered SSD, liquid damage, T2 and Apple-silicon Macs.', p: '₹4,000' },
  { icon: 'disc', t: 'Pen drive & SD card', d: 'Corrupted, a “please format” error, or physically broken.', p: '₹1,500' },
  { icon: 'building', t: 'RAID, NAS & server', d: 'RAID 0/1/5/10, NAS boxes, failed rebuilds and business servers.', p: '₹15,000' },
  { icon: 'lock', t: 'Deleted & ransomware', d: 'Accidental deletion, formatted drives and encrypted files.', p: '₹2,000' },
];

const faqs = [
  { q: 'How much does data recovery cost in Delhi?', a: 'Logical recovery starts at ₹1,500–₹3,000. Physical recovery (clean-bench work, head replacement) ranges from ₹6,000 to ₹25,000 depending on capacity and damage. Evaluation is free.' },
  { q: 'What does “no data, no charge” mean?', a: 'If we cannot recover the files you need, you pay nothing for the recovery attempt.' },
  { q: 'How long does data recovery take?', a: 'Simple cases take 1–2 days. Physical failures typically take 3–7 working days. Emergency service is available.' },
  { q: 'Is my data kept private?', a: 'Yes. Only authorised engineers handle your data. It is returned on a new drive and deleted from our systems after delivery, and we sign NDAs for businesses.' },
];

export default function DataRecovery() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Data Recovery', serviceType: 'Data recovery', image: imageUrl('hddOpen'), provider: { '@id': `${site.url}/#business` }, areaServed: 'Delhi NCR' }} />
      <PageHero title="Data recovery in Nehru Place, Delhi" intro="Recover photos, documents, business files and databases from dead or damaged drives. Free evaluation and a “no data, no charge” guarantee." crumbs={[{ name: 'Data Recovery', path: '/data-recovery' }]} image="hddOpen">
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> Emergency recovery</a>
          <a className="btn btn-wa btn-lg" href={whatsappLink('Hi, I need data recovery.')} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp us</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="notice warn" role="note"><Icon name="zap" size={18} /><span><b>Is your drive clicking or not detected?</b> Switch it off now. Powering it on again and again can make the data unrecoverable.</span></div>
          <div className="mt-4"><SectionHead eyebrow="Supported media" title="What we recover data from" /></div>
          <div className="grid grid-3">
            {media.map((m) => (
              <div key={m.t} className="card feature">
                <span className="icon-box"><Icon name={m.icon} size={22} /></span>
                <h3>{m.t}</h3><p>{m.d}</p>
                <div className="card-foot"><span className="price-from">From <b>{m.p}</b></span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="eyebrow">The process</span>
            <h2>How data recovery works</h2>
            <ol className="steps mt-3">
              <li><b>Free evaluation</b><span>We diagnose the drive and tell you what can be recovered.</span></li>
              <li><b>Fixed quote</b><span>No hidden charges. Go ahead only if you’re happy.</span></li>
              <li><b>Recovery</b><span>Logical or clean-bench physical recovery, done on a cloned image.</span></li>
              <li><b>Verify and deliver</b><span>Check your files before paying. We deliver them on a new drive.</span></li>
            </ol>
          </div>
          <div className="media-frame"><Photo k="hddPlatter" /></div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="media-frame"><Photo k="dataLock" /></div>
          <div>
            <span className="eyebrow">Confidential</span>
            <h2>Your data stays private</h2>
            <ul className="check-list mt-3">
              <li><Icon name="check" size={18} /><span>Only authorised engineers handle your drive</span></li>
              <li><Icon name="check" size={18} /><span>NDA available for corporate clients</span></li>
              <li><Icon name="check" size={18} /><span>All brands: Seagate, WD, Toshiba, Samsung, Crucial, Kingston, SanDisk</span></li>
              <li><Icon name="check" size={18} /><span>NTFS, APFS, HFS+, exFAT, FAT32 and EXT4 file systems</span></li>
            </ul>
          </div>
        </div>
      </section>
      <Faq faqs={faqs} />
      <CtaBand title="Don’t lose your files. Get a free evaluation today." msg="Hi, I need data recovery." />
    </>
  );
}
