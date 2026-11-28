import Link from 'next/link';
import { site } from '@/lib/site';

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name}, home`}>
      <span className="logo-mark" aria-hidden="true">G<b>W</b></span>
      <span className="logo-text">
        Global <span>World</span>
        <small className="logo-sub">Laptop Repairing · Nehru Place</small>
      </span>
    </Link>
  );
}
