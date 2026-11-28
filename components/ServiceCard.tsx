import Link from 'next/link';
import type { Service } from '@/lib/services';
import Icon from './Icon';
import Photo from './Photo';

export default function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="card svc">
      <div className="card-media">
        <div className="clip"><Photo k={s.image} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 33vw, 25vw" alt={`${s.title} service in Nehru Place, Delhi`} /></div>
        <span className="svc-icon"><Icon name={s.icon} size={22} /></span>
      </div>
      <div className="card-body">
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <div className="card-foot">
          <span className="price-from">From <b>{s.price}</b></span>
          <span className="link-arrow">Details <Icon name="arrow" size={16} /></span>
        </div>
      </div>
    </Link>
  );
}
