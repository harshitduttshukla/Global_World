import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="section">
      <div className="narrow center">
        <span className="eyebrow">Error 404</span>
        <h1>We couldn’t find that page</h1>
        <p className="muted mt-2">The link may be broken, or the page may have moved. Try one of these instead.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}><Link className="btn" href="/">Home</Link><Link className="btn btn-ghost" href="/services">Repair services</Link><Link className="btn btn-ghost" href="/shop">Shop</Link></div>
      </div>
    </section>
  );
}
