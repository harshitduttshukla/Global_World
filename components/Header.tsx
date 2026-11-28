import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import { categories } from '@/lib/products';
import { services } from '@/lib/services';
import Icon from './Icon';
import Logo from './Logo';

export default function Header() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="tb-left">
            <span className="tb-item"><Icon name="pin" size={14} /> {site.address.street}, New Delhi</span>
            <span className="tb-item"><Icon name="clock" size={14} /> Mon–Sat 10–8, Sun 11–5</span>
          </div>
          <div className="tb-right">
            <a className="tb-item" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="tb-item" href={site.phoneHref}><Icon name="phone" size={14} /> {site.phone}</a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container nav-inner">
          <Logo />
          <input type="checkbox" id="menu" className="menu-toggle" aria-label="Open menu" />
          <label htmlFor="menu" className="menu-btn" aria-hidden="true"><Icon name="menu" size={24} /></label>
          <nav className="nav" aria-label="Main">
            <div className="dd">
              <Link href="/services">Repairs <Icon name="chevron" size={14} /></Link>
              <div className="dd-menu">
                {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}><Icon name={s.icon} size={18} /> {s.title}</Link>)}
                <Link href="/services" className="dd-all">All services and prices</Link>
              </div>
            </div>
            <div className="dd">
              <Link href="/shop">Refurbished <Icon name="chevron" size={14} /></Link>
              <div className="dd-menu">
                {categories.map((c) => <Link key={c.slug} href={`/shop/${c.slug}`}><Icon name="laptop" size={18} /> {c.name}</Link>)}
                <Link href="/shop" className="dd-all">Browse all stock</Link>
              </div>
            </div>
            <Link href="/gaming-pc">Gaming PCs</Link>
            <Link href="/data-recovery">Data Recovery</Link>
            <Link href="/services/cctv-camera-installation">CCTV</Link>
            <Link href="/sell-laptop">Sell Laptop</Link>
            <Link href="/corporate">Business</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact" className="btn btn-sm">Book a Repair</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
