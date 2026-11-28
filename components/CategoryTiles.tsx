import Link from 'next/link';
import { categories, products } from '@/lib/products';
import Icon from './Icon';
import Photo from './Photo';

export default function CategoryTiles({ includeGaming = false }: { includeGaming?: boolean }) {
  return (
    <div className="tiles">
      {categories.map((c) => (
        <Link key={c.slug} href={`/shop/${c.slug}`} className="tile">
          <Photo k={c.image} sizes="(max-width: 560px) 50vw, 25vw" alt={`${c.name} in Nehru Place, Delhi`} />
          <div className="tile-body">
            <div><b>{c.name}</b><small>{products.filter((p) => c.match(p) && p.inStock).length} in stock</small></div>
            <span className="go"><Icon name="arrow" size={16} /></span>
          </div>
        </Link>
      ))}
      {includeGaming && (
        <Link href="/gaming-pc" className="tile">
          <Photo k="gamingRgb" sizes="(max-width: 560px) 50vw, 25vw" alt="New custom gaming PCs in Delhi" />
          <div className="tile-body"><div><b>New Gaming PCs</b><small>Custom builds</small></div><span className="go"><Icon name="arrow" size={16} /></span></div>
        </Link>
      )}
    </div>
  );
}
