import Image from 'next/image';
import previews from '@/content/previews.json';
import type { Still } from '@/content/media';

/** Converts a focal point into an object-position that keeps the face inside the crop. */
export function framing([x, y]: Still['focus']) {
  return Math.round(x * 100) + '% ' + Math.round(Math.max(0, (y - 0.12) * 1.3) * 100) + '%';
}

export function Picture({ still, sizes, fit = 'cover', decorative = false, preload = false, eager = false, className, draggable }: {
  still: Still; sizes: string; fit?: 'cover' | 'contain'; decorative?: boolean; preload?: boolean; eager?: boolean;
  className?: string; draggable?: boolean;
}) {
  return <Image src={still.src} alt={decorative ? '' : still.alt} fill sizes={sizes} preload={preload} className={className} draggable={draggable}
    placeholder="blur" blurDataURL={previews[still.src as keyof typeof previews]}
    loading={preload ? undefined : eager ? 'eager' : 'lazy'}
    style={{ objectFit: fit, objectPosition: fit === 'contain' ? 'center' : framing(still.focus) }} />;
}
