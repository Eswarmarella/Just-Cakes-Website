/**
 * PHOTOS — hot-linked from Pexels and Unsplash (both free for commercial use; Pexels and
 * Unsplash ask that images are not sold as-is or used to imply endorsement).
 *
 * ⚠ These are stock photos chosen to match each item. Replace them with photos of YOUR cakes
 *    as soon as you can: drop files in /public/images and use { local: "images/your-file.jpg" }.
 *
 * Every photo sits on top of an illustration, so if an image ever fails to load,
 * the customer still sees a matching drawing instead of a broken image.
 */
export type Photo =
  | { pexels: number; alt: string }
  | { unsplash: string; alt: string }
  | { local: string; alt: string };

const WIDTHS = [320, 480, 640, 960, 1280, 1920];

// Preview builds (npm run build:preview) bundle the photos as local files, for hosts that block
// third-party images. Normal builds hot-link the CDNs.
declare const __LOCAL_PHOTOS__: boolean | undefined;
// Read lazily: at build time the flag is set by vite.config.ts after this module is imported.
const localPhotos = () =>
  (typeof __LOCAL_PHOTOS__ !== "undefined" && __LOCAL_PHOTOS__ === true) ||
  (globalThis as { __LOCAL_PHOTOS__?: boolean }).__LOCAL_PHOTOS__ === true;

export const localPhotoName = (p: Photo) => ("pexels" in p ? `photos/px-${p.pexels}.jpg` : "unsplash" in p ? `photos/us-${p.unsplash}.jpg` : p.local);

export function photoUrl(p: Photo, w: number): string {
  if (localPhotos()) return localPhotoName(p);
  if ("pexels" in p) return `https://images.pexels.com/photos/${p.pexels}/pexels-photo-${p.pexels}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  if ("unsplash" in p) return `https://images.unsplash.com/${p.unsplash}?auto=format&fit=crop&w=${w}&q=72`;
  return p.local;
}

/** <img> attributes with a responsive srcset. `sizes` follows the HTML spec. */
export function photoImg(p: Photo, sizes: string, opts: { eager?: boolean; cls?: string; max?: number } = {}): string {
  const max = opts.max ?? 1280;
  const ws = WIDTHS.filter((w) => w <= max);
  const srcset = "local" in p || localPhotos() ? "" : `srcset="${ws.map((w) => `${photoUrl(p, w)} ${w}w`).join(", ")}" sizes="${sizes}"`;
  return `<img src="${photoUrl(p, Math.min(640, max))}" ${srcset} alt="${p.alt.replace(/"/g, "&quot;")}" class="jc-photo ${opts.cls ?? ""}" ${opts.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" referrerpolicy="no-referrer">`;
}

/** Page photos */
export const PAGE_PHOTOS = {
  hero: { pexels: 19652500, alt: "Chocolate cakes and desserts displayed in a bakery window" },
  about: { pexels: 2536967, alt: "Shelves of freshly made cakes and pastries in a bakery" },
  kitchen: { pexels: 8477974, alt: "A baker piping icing onto a cake" },
  contact: { pexels: 28378968, alt: "A display case filled with cakes and pastries" },
  custom: { pexels: 32827377, alt: "Purple birthday cake decorated with butterflies" },
  party: { pexels: 34596959, alt: "Three-tier white wedding cake on a gold stand" },
  celebration: { unsplash: "photo-1654605218844-4b250fd445a7", alt: "Birthday cake with lit candles" },
} satisfies Record<string, Photo>;
