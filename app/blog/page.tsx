import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { posts, fmtDate } from '@/lib/blog';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';

export const metadata = pageMeta({
  title: 'Laptop Repair, Data Recovery & PC Building Guides',
  description: 'Practical guides from Nehru Place technicians: laptop repair costs, data recovery, buying refurbished laptops, gaming PC builds and selling your old laptop.',
  path: '/blog',
  image: 'laptopCode',
});

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero title="Guides and tips from our technicians" intro="Repair prices, data recovery, buying refurbished and building gaming PCs, written by the people who fix them every day." crumbs={[{ name: 'Blog', path: '/blog' }]} image="laptopCode" />
      <section className="section">
        <div className="container grid grid-3">
          {sorted.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card post-card">
              <div className="card-media"><Photo k={p.image} sizes="(max-width: 860px) 100vw, 33vw" alt={p.title} /></div>
              <div className="card-body">
                <p className="post-meta"><span className="cat">{p.category}</span><span>·</span><time dateTime={p.date}>{fmtDate(p.date)}</time><span>·</span><span>{p.readTime} read</span></p>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
