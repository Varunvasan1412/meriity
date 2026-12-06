// The site's public address, used for canonical links, the sitemap and share previews.
// Set NEXT_PUBLIC_SITE_URL when building for another host (e.g. https://demo.meriity.com). No trailing slash.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.meriity.com").replace(/\/+$/, "");

// Shared Open Graph defaults. Pages that set their own openGraph spread these first (`{ ...OG, title, ... }`):
// a page's openGraph replaces the layout's whole, so without this they'd lose the site name and share image.
// A page's own `images` (an article or case-study photo) still wins because it comes after.
export const OG = {
  type: "website" as const,
  siteName: "Meriity",
  locale: "en_AU",
  images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Meriity: Fractional CMO & Growth Partner, Melbourne" }],
};
