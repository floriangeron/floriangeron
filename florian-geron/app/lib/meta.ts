import type { MetaArgs, MetaDescriptor } from "@remix-run/node";

/**
 * Social preview image for a page, as a 1200×630 JPEG under /og/.
 * `source` is a photo key ("travel/thailand/Thailand") or a file in public/
 * ("/_DSC2733.jpg"). scripts/make_og_images.py finds every ogImage call
 * in app/ and creates the JPEG, so run it after adding or changing one.
 */
export function ogImage(source: string): string {
  const slug = source.replace(/^\//, "").replace(/\.[a-z]+$/i, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return `/og/${slug}.jpg`;
}

type PageMeta = {
  title: string;
  description: string;
  /** Result of ogImage(...). */
  image: string;
};

/**
 * Title, description and the Open Graph / Twitter tags that WhatsApp,
 * LinkedIn and others read for link previews. Those apps need full URLs, so
 * the site's address comes from the root loader (the request's own origin).
 */
export function pageMeta({ matches, location }: MetaArgs, { title, description, image }: PageMeta): MetaDescriptor[] {
  const root = matches.find((m) => m.id === "root")?.data as { origin?: string } | undefined;
  const origin = root?.origin ?? "";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Florian Géron" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: origin + image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:url", content: origin + location.pathname },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
