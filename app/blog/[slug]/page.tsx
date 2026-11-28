import { notFound } from 'next/navigation';
import Link from 'next/link';
import { posts, getPost, fmtDate } from '@/lib/blog';
import { pageMeta, imageUrl } from '@/lib/seo';
import { site } from '@/lib/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import SectionHead from '@/components/SectionHead';
import Photo from '@/components/Photo';
import CtaBand from '@/components/CtaBand';
import JsonLd from '@/components/JsonLd';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) return {};
  const meta = pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, keywords: p.keywords, image: p.image, type: 'article' });
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article', publishedTime: p.date, modifiedTime: p.date, section: p.category, tags: p.keywords } };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const related = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
        image: imageUrl(p.image), datePublished: p.date, dateModified: p.date, keywords: p.keywords.join(', '),
        articleSection: p.category, inLanguage: 'en-IN', mainEntityOfPage: `${site.url}/blog/${p.slug}`,
        author: { '@type': 'Organization', name: `${site.name} Technicians`, url: site.url },
        publisher: { '@id': `${site.url}/#business` },
      }} />
      <header className="article-hero">
        <div className="narrow">
          <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
          <p className="post-meta"><span className="cat">{p.category}</span><span>·</span><time dateTime={p.date}>{fmtDate(p.date)}</time><span>·</span><span>{p.readTime} read</span></p>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
        </div>
        <div className="container">
          <div className="article-cover"><Photo k={p.image} priority sizes="(max-width: 1240px) 100vw, 1240px" /></div>
        </div>
      </header>
      <article className="prose">
        <div className="narrow">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((t, i) => <p key={i}>{t}</p>)}
              {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </section>
          ))}
          <aside className="panel panel-alt mt-4">
            <h3>Need help with your laptop?</h3>
            <p className="muted mt-2">Visit {site.name} at {site.address.street} for a free diagnosis. See our <Link href="/services">repair services</Link> and <Link href="/data-recovery">data recovery</Link>, or <Link href="/contact">book a repair</Link>.</p>
          </aside>
        </div>
      </article>
      <section className="section section-alt">
        <div className="container">
          <SectionHead title="Related articles" link={{ href: '/blog', label: 'All articles' }} />
          <div className="grid grid-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="card post-card">
                <div className="card-media"><Photo k={r.image} sizes="(max-width: 860px) 100vw, 33vw" alt={r.title} /></div>
                <div className="card-body"><p className="post-meta"><span className="cat">{r.category}</span></p><h3>{r.title}</h3><p>{r.description}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
