import { whatsappLink } from '@/lib/site';
import { WhatsAppIcon } from './Icon';
export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Global World on WhatsApp">
      <WhatsAppIcon size={24} /><span>Chat with us</span>
    </a>
  );
}
