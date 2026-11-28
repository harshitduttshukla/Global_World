import Image from 'next/image';
import { images, type ImageKey } from '@/lib/images';

/** Fill-mode image from the central registry. Parent must be position:relative with a size/aspect-ratio. */
export default function Photo({ k, sizes = '(max-width: 860px) 100vw, 50vw', priority = false, alt }: { k: ImageKey; sizes?: string; priority?: boolean; alt?: string }) {
  const im = images[k];
  return <Image src={im.src} alt={alt ?? im.alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? 'high' : undefined} />;
}
