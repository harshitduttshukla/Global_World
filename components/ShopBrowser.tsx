'use client';
import { useMemo, useState } from 'react';
import type { Product, ProductType } from '@/lib/products';
import ProductCard from './ProductCard';
import Icon from './Icon';

const types: { v: ProductType | 'all'; l: string }[] = [
  { v: 'all', l: 'All types' }, { v: 'laptop', l: 'Laptops' }, { v: 'desktop', l: 'Desktops' }, { v: 'workstation', l: 'Workstations' }, { v: 'monitor', l: 'Monitors' },
];

export default function ShopBrowser({ products, showTypeFilter = true }: { products: Product[]; showTypeFilter?: boolean }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState<ProductType | 'all'>('all');
  const [brand, setBrand] = useState('all');
  const [sort, setSort] = useState('featured');
  const [stockOnly, setStockOnly] = useState(false);
  const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort(), [products]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const r = products.filter((p) =>
      (type === 'all' || p.type === type) && (brand === 'all' || p.brand === brand) && (!stockOnly || p.inStock) &&
      (!term || `${p.name} ${p.brand} ${p.specs.join(' ')}`.toLowerCase().includes(term)));
    if (sort === 'low') r.sort((a, b) => a.price - b.price);
    if (sort === 'high') r.sort((a, b) => b.price - a.price);
    return r;
  }, [products, q, type, brand, sort, stockOnly]);

  return (
    <>
      <div className="filters" role="search">
        <div className="search-field">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Search by model, processor or RAM, e.g. i7, ThinkPad, M1" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" />
        </div>
        {showTypeFilter && (
          <select value={type} onChange={(e) => setType(e.target.value as ProductType | 'all')} aria-label="Filter by type">
            {types.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
          </select>
        )}
        {brands.length > 1 && (
          <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Filter by brand">
            <option value="all">All brands</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
        )}
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
        <label className="chk"><input type="checkbox" checked={stockOnly} onChange={(e) => setStockOnly(e.target.checked)} /> In stock only</label>
      </div>
      <p className="result-count" aria-live="polite">Showing {list.length} product{list.length !== 1 ? 's' : ''}</p>
      {list.length ? (
        <div className="grid grid-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="notice"><Icon name="search" size={18} /><span>No matching products right now. Message us on WhatsApp; new stock arrives every week.</span></div>
      )}
    </>
  );
}
