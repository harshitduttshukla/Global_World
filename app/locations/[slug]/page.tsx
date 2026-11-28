import { notFound } from 'next/navigation';
import Link from 'next/link';
import { locations, getLocation } from '@/lib/locations';
import { services } from '@/lib/services';
import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import ServiceCard from '@/components/ServiceCard';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import Icon, { WhatsAppIcon } from '@/components/Icon';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props) {
  const l = getLocation((await params).slug);
  if (!l) return {};
  return pageMeta({
    title: `Laptop Repair in ${l.name}, Delhi: Pickup & Same Day`,
    description: `Laptop repair near ${l.name}: screen, battery, motherboard, data recovery and CCTV, with pickup from ${l.name} and ${l.nearby[0]}. Call ${site.phone}.`,
    path: `/locations/${l.slug}`,
    image: 'repairHands',
    keywords: [`laptop repair ${l.name.toLowerCase()}`, `laptop repair near ${l.name.toLowerCase()}`, `data recovery ${l.name.toLowerCase()}`],
  });
}

export default async function LocationPage({ params }: Props) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  return (
    <>
      <PageHero title={`Laptop repair in ${l.name}, Delhi`} intro={`${l.note} We serve ${l.nearby.join(', ')} and the surrounding areas from our store at ${site.address.street}.`} crumbs={[{ name: 'Areas we serve', path: '/contact' }, { name: l.name, path: `/locations/${l.slug}` }]} image="repairHands">
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> {site.phone}</a>
          <a className="btn btn-wa btn-lg" href={whatsappLink(`Hi, I need laptop repair in ${l.name}.`)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Book a pickup</a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHead title={`Services for customers in ${l.name}`} intro={<>We also offer <Link href="/data-recovery">data recovery</Link>, <Link href="/shop">refurbished laptops</Link>, <Link href="/gaming-pc">custom gaming PCs</Link> and <Link href="/sell-laptop">old laptop purchase</Link>.</>} />
          <div className="grid grid-3">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
        </div>
      </section>
      <Faq faqs={[
        { q: `Do you offer laptop pickup in ${l.name}?`, a: `Yes. Pickup and drop is available in ${l.name} and nearby areas such as ${l.nearby.join(', ')}. Call or WhatsApp us to schedule it.` },
        { q: `How fast is laptop repair for customers in ${l.name}?`, a: 'Most screen, battery and keyboard repairs are done the same day. Motherboard and data recovery jobs take 2–5 days.' },
      ]} />
      <CtaBand msg={`Hi, I need laptop repair in ${l.name}.`} />
    </>
  );
}
