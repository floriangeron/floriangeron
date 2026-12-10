import type { ImgHTMLAttributes } from "react";
import manifest from "~/data/images.json";

/**
 * Photos are converted by scripts/optimize_images.py into
 * /img/<key>-800.webp and /img/<key>-1800.webp (the number is the longest
 * edge). app/data/images.json lists, per key, the real pixel width of each
 * version and the photo's width and height.
 *
 * A key is the photo's path without extension, e.g. "travel/thailand/pai/hike1".
 */
type Entry = { w: number; h: number; v: Record<string, number> };
const photos = manifest as Record<string, Entry>;

function entryFor(key: string): Entry | undefined {
  const entry = photos[key];
  if (!entry && typeof console !== "undefined") {
    console.warn(`Photo "${key}" is not in app/data/images.json. Run scripts/optimize_images.py.`);
  }
  return entry;
}

/** URL of one version of a photo: the largest by default (for the lightbox). */
export function photoUrl(key: string, size: "small" | "large" = "large"): string {
  const labels = Object.keys(entryFor(key)?.v ?? { 800: 0 }).map(Number).sort((a, b) => a - b);
  const label = size === "small" ? labels[0] : labels[labels.length - 1];
  return `/img/${key}-${label}.webp`;
}

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt"> & {
  /** Photo key: path under public/img without size or extension. */
  src: string;
  alt: string;
  /** The first big image on a page: load it straight away instead of lazily. */
  priority?: boolean;
};

/**
 * Responsive, lazy-loaded <img>. The browser picks the smallest version that
 * is still sharp for the space given in `sizes`, so set `sizes` to roughly how
 * wide the image is shown (e.g. "(min-width: 1024px) 40vw, 90vw").
 */
export default function Photo({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 768px) 60vw, 100vw",
  ...rest
}: PhotoProps) {
  const entry = entryFor(src);
  if (!entry) {
    return <img src={photoUrl(src)} alt={alt} loading={priority ? "eager" : "lazy"} {...rest} />;
  }
  const srcSet = Object.entries(entry.v)
    .map(([label, width]) => `/img/${src}-${label}.webp ${width}w`)
    .join(", ");
  // React 18 does not know fetchPriority yet; the lowercase attribute passes through.
  const priorityAttrs = priority ? ({ fetchpriority: "high" } as Record<string, string>) : {};

  // Order matters: React sets attributes in this order when it creates the
  // element, and the browser starts downloading as soon as `src` is set. So
  // `loading`, `sizes` and `srcSet` must come first, or every photo is fetched
  // immediately, at the largest size.
  return (
    <img
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "auto" : "async"}
      {...priorityAttrs}
      width={entry.w}
      height={entry.h}
      sizes={sizes}
      srcSet={srcSet}
      src={photoUrl(src)}
      alt={alt}
      {...rest}
    />
  );
}
