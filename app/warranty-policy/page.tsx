import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = pageMeta({
  title: 'Warranty, Returns & Condition Grading Policy',
  description: 'Warranty, 7-day replacement and condition grading policy for refurbished laptops, desktops, new PCs, CCTV and repairs at Global World, Nehru Place, Delhi.',
  path: '/warranty-policy',
  image: 'laptopDell',
});

export default function Warranty() {
  return (
    <>
      <header className="article-hero">
        <div className="narrow">
          <Breadcrumbs items={[{ name: 'Warranty Policy', path: '/warranty-policy' }]} />
          <h1>Warranty, returns and grading policy</h1>
          <p className="lead">One clear policy, applied the same way to every customer. The warranty period for each product is printed on its listing and on your invoice.</p>
        </div>
      </header>
      <article className="prose">
        <div className="narrow">
          <h2>Warranty periods</h2>
          <div className="table-wrap"><table>
            <thead><tr><th scope="col">Product or service</th><th scope="col">Warranty</th></tr></thead>
            <tbody>
              <tr><td>Refurbished laptops</td><td>3–6 months (shown on each product)</td></tr>
              <tr><td>Refurbished desktops and workstations</td><td>6 months to 1 year</td></tr>
              <tr><td>Refurbished monitors</td><td>6 months</td></tr>
              <tr><td>New desktop and gaming PCs</td><td>Manufacturer warranty on each part (usually 3 years) plus 1 year of assembly support</td></tr>
              <tr><td>CCTV installation</td><td>Brand warranty on equipment plus 1 year on installation</td></tr>
              <tr><td>Repairs (parts and labour)</td><td>3–6 months on the replaced part</td></tr>
            </tbody>
          </table></div>
          <h2>7-day replacement guarantee</h2>
          <p>If a refurbished product develops a hardware fault within 7 days of purchase, we replace it with the same model or a better one. If no replacement is available, we refund the amount.</p>
          <h2>Condition grades</h2>
          <ul>
            <li><b>Grade A+:</b> like new, with no visible marks and battery health of 90% or more.</li>
            <li><b>Grade A:</b> minor signs of use, visible only up close, and battery health of 80% or more.</li>
            <li><b>Grade B:</b> visible cosmetic marks but works 100%. The best value.</li>
          </ul>
          <h2>What the warranty does not cover</h2>
          <ul>
            <li>Physical damage, liquid damage or a broken screen after delivery</li>
            <li>Software, virus or OS issues (we fix these at a discounted rate)</li>
            <li>Batteries and adapters after 3 months, unless stated otherwise</li>
            <li>Tampered seals, or repairs done elsewhere</li>
          </ul>
          <h2>How to claim</h2>
          <p>Bring the device and your invoice to {site.address.street}, New Delhi – {site.address.postalCode}, or WhatsApp us on {site.phone}. Most claims are resolved within 48 hours.</p>
        </div>
      </article>
    </>
  );
}
