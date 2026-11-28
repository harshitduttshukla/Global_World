import Breadcrumbs from './Breadcrumbs';
import Photo from './Photo';
import type { ImageKey } from '@/lib/images';

export default function PageHero({ title, intro, crumbs, image, children }: { title: string; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; image?: ImageKey; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      {image && <div className="bg"><Photo k={image} sizes="100vw" priority alt="" /></div>}
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
