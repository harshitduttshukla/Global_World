import type { PcBuild } from '@/lib/pcs';
import { inr } from '@/lib/products';
import { whatsappLink } from '@/lib/site';
import Icon from './Icon';
import Photo from './Photo';

export default function PcCard({ pc }: { pc: PcBuild }) {
  return (
    <article className="card product" id={pc.id}>
      <div className="card-media">
        <Photo k={pc.image} sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw" alt={`${pc.name}, a new ${pc.category.toLowerCase()} PC built in Delhi`} />
        <div className="media-badges"><span className="badge badge-grade">{pc.category}</span><span className="badge badge-stock">Brand new</span></div>
      </div>
      <div className="card-body">
        <p className="brand-label">{pc.tagline}</p>
        <h3>{pc.name}</h3>
        <dl className="specs-dl">
          <dt>CPU</dt><dd>{pc.cpu}</dd>
          <dt>GPU</dt><dd>{pc.gpu}</dd>
          <dt>RAM</dt><dd>{pc.ram}</dd>
          <dt>Storage</dt><dd>{pc.storage}</dd>
          <dt>PSU</dt><dd>{pc.psu}</dd>
        </dl>
        {pc.fps && <p className="perf"><Icon name="gamepad" size={16} /> {pc.fps}</p>}
        <div className="tags">{pc.bestFor.map((b) => <span key={b}>{b}</span>)}</div>
        <p className="price"><b>{inr(pc.price)}</b> <span className="muted small">incl. GST</span></p>
        <a className="btn btn-block" href={whatsappLink(`Hi, I'm interested in the ${pc.name} (${inr(pc.price)}).`)} target="_blank" rel="noopener noreferrer">Get this build</a>
      </div>
    </article>
  );
}
