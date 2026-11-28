import { site, whatsappLink } from '@/lib/site';
import Icon, { WhatsAppIcon } from './Icon';
import Photo from './Photo';

export default function CtaBand({ title = 'Laptop giving trouble? Get a free diagnosis today.', text = 'Walk in at Nehru Place, or send a photo of the problem on WhatsApp for a quick estimate.', msg }: { title?: string; text?: string; msg?: string }) {
  return (
    <section className="cta">
      <div className="bg" aria-hidden="true"><Photo k="repairHands" sizes="100vw" alt="" /></div>
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          <a className="btn btn-white btn-lg" href={site.phoneHref}><Icon name="phone" size={18} /> {site.phone}</a>
          <a className="btn btn-wa btn-lg" href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
