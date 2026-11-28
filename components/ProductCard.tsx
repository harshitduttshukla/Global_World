import { type Product, inr } from '@/lib/products';
import { site, whatsappLink } from '@/lib/site';
import Icon from './Icon';
import Photo from './Photo';

export default function ProductCard({ p }: { p: Product }) {
  const off = Math.round((1 - p.price / p.mrp) * 100);
  return (
    <article className="card product">
      <div className="card-media">
        <Photo k={p.image} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 33vw, 25vw" alt={`Refurbished ${p.name} for sale in Nehru Place, Delhi`} />
        <div className="media-badges">
          <span className={`badge badge-grade ${p.grade.replace('+', 'p')}`}>Grade {p.grade}</span>
          <span className={`badge badge-stock${p.inStock ? '' : ' out'}`}>{p.inStock ? 'In stock' : 'Sold out'}</span>
        </div>
      </div>
      <div className="card-body">
        <p className="brand-label">{p.brand} · Refurbished</p>
        <h3>{p.name}</h3>
        <ul className="specs">{p.specs.map((s) => <li key={s}>{s}</li>)}</ul>
        <div className="meta-row">
          <span><Icon name="shield" size={14} /> {p.warranty} warranty</span>
          {p.battery && <span><Icon name="battery" size={14} /> Battery {p.battery}</span>}
        </div>
        <p className="price"><b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s> <span className="off">{off}% off</span></p>
        {p.inStock ? (
          <div className="card-actions">
            <a className="btn" href={whatsappLink(`Hi, is the refurbished ${p.name} (${inr(p.price)}) available?`)} target="_blank" rel="noopener noreferrer">Check availability</a>
            <a className="btn btn-ghost" href={site.phoneHref} aria-label={`Call about ${p.name}`}><Icon name="phone" size={18} /></a>
          </div>
        ) : (
          <a className="btn btn-ghost btn-block" href={whatsappLink(`Hi, please notify me when ${p.name} is back in stock.`)} target="_blank" rel="noopener noreferrer">Notify me</a>
        )}
      </div>
    </article>
  );
}
