import { pageMeta } from '@/lib/seo';
import { site, whatsappLink } from '@/lib/site';
import PageHero from '@/components/PageHero';
import BookingForm from '@/components/BookingForm';
import Icon from '@/components/Icon';

export const metadata = pageMeta({
  title: 'Contact Global World, Nehru Place: Book a Repair',
  description: `Visit Global World at ${site.address.street}, New Delhi 110019. Call or WhatsApp ${site.phone} to book a laptop repair, data recovery or CCTV job.`,
  path: '/contact',
  image: 'repairHands',
});

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us and book a repair" intro="Walk in, call, WhatsApp or send the form below. We usually reply within minutes during shop hours." crumbs={[{ name: 'Contact', path: '/contact' }]} image="laptopDark" />
      <section className="section">
        <div className="container split top">
          <div className="panel">
            <h2 style={{ fontSize: '1.5rem' }}>Book a repair or pickup</h2>
            <p className="muted mt-2" style={{ marginBottom: 20 }}>Tell us about your device and we’ll get back to you with a time and an estimate.</p>
            <BookingForm />
          </div>
          <div>
            <div className="panel panel-alt">
              <h2 style={{ fontSize: '1.5rem' }}>Visit the store</h2>
              <div className="kv mt-3">
                <div><Icon name="pin" size={20} /><address style={{ fontStyle: 'normal' }}><b>{site.name}</b>{site.address.street},<br />{site.address.locality}, {site.address.region} – {site.address.postalCode}</address></div>
                <div><Icon name="phone" size={20} /><span><b>Phone</b><a href={site.phoneHref}>{site.phone}</a></span></div>
                <div><Icon name="mail" size={20} /><span><b>Email</b><a href={`mailto:${site.email}`}>{site.email}</a></span></div>
                <div><Icon name="clock" size={20} /><span><b>Hours</b>{site.hours}</span></div>
              </div>
              <a className="btn btn-wa btn-block mt-3" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
            <iframe className="map mt-3" src={site.mapEmbed} loading="lazy" title={`Map showing ${site.name}, ${site.address.street}`} referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
