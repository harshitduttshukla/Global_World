import Link from 'next/link';
import Icon from './Icon';

export default function SectionHead({ eyebrow, title, intro, link, center, as: H = 'h2' }: { eyebrow?: string; title: string; intro?: React.ReactNode; link?: { href: string; label: string }; center?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className={`sec-head${center ? ' center' : ''}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <H>{title}</H>
        {intro && <p>{intro}</p>}
      </div>
      {link && <Link href={link.href} className="link-arrow">{link.label} <Icon name="arrow" size={16} /></Link>}
    </div>
  );
}
