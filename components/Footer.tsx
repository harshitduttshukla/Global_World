import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { services } from '@/lib/services';
import { locations } from '@/lib/locations';
import { categories } from '@/lib/products';
import Icon from './Icon';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>Laptop repairing, sale and purchase of refurbished laptops, custom PCs and CCTV in Nehru Place, New Delhi.</p>
          <address>
            <div><Icon name="pin" size={16} /><span>{site.address.street},<br />{site.address.locality} – {site.address.postalCode}</span></div>
            <div><Icon name="phone" size={16} /><a href={site.phoneHref}>{site.phone}</a></div>
            <div><Icon name="mail" size={16} /><a href={`mailto:${site.email}`}>{site.email}</a></div>
            <div><Icon name="clock" size={16} /><span>{site.hours}</span></div>
          </address>
        </div>
        <div>
          <h3>Services</h3>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}<li><Link href="/data-recovery">Data Recovery</Link></li></ul>
        </div>
        <div>
          <h3>Shop</h3>
          <ul>
            {categories.map((c) => <li key={c.slug}><Link href={`/shop/${c.slug}`}>{c.name}</Link></li>)}
            <li><Link href="/gaming-pc">New Gaming & Office PCs</Link></li>
            <li><Link href="/sell-laptop">Sell Your Old Laptop</Link></li>
            <li><Link href="/corporate">Bulk Orders & Rental</Link></li>
          </ul>
        </div>
        <div>
          <h3>Areas we serve</h3>
          <ul>{locations.map((l) => <li key={l.slug}><Link href={`/locations/${l.slug}`}>Laptop repair in {l.name}</Link></li>)}</ul>
          <h3 className="mt-3">Company</h3>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/warranty-policy">Warranty & returns</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}, Nehru Place, New Delhi. All rights reserved.</span>
        <nav aria-label="Footer">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <Link href="/warranty-policy">Warranty</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </nav>
      </div>
    </footer>
  );
}
