// Insights page content. Blog posts and e-books are taken from meriity.com/blogs and meriity.com/e-books.
// Blog cards open their own page at /insights/<slug>/ (bodies in insightArticles.ts); the e-book still
// links to meriity.com because it has no article text there. Images are saved in /public/insights/
// (Pexels stock photos in the site's style; the original meriity.com images are no longer used). Newest first.

export type InsightKind = "Blog" | "E-book";

export type Insight = {
  title: string;
  excerpt: string;
  category: string;
  kind: InsightKind;
  date: string; // ISO date
  readTime?: string;
  image: string;
  imageAlt: string;
  href: string; // the original on meriity.com
  slug?: string; // set when the article has its own page on this site
};

export const insightsPage = {
  label: "News & insights",
  title: ["News &", "insights"],
  filters: ["All", "SEO", "Automation", "E-commerce", "E-books"],
  empty: "Nothing here yet. New articles are on the way.",
};

export const insights: Insight[] = [
  {
    title: "SEO KPIs That Actually Matter for Business Growth (Not Just Rankings)",
    // meriity.com has no summary for this e-book yet; this line was written to match its title.
    excerpt: "The SEO numbers that connect search to enquiries and revenue, and the vanity metrics you can stop reporting.",
    category: "E-books",
    kind: "E-book",
    date: "2025-09-02",
    // image: "/insights/seo-kpis.jpg", (original meriity.com image)
    image: "/insights/seo-kpis-report.jpg", // Pexels 8062289
    imageAlt: "Laptops, charts and printed reports laid out on a desk",
    href: "https://www.meriity.com/seo-kpis-that-actually-matter-for-business-growth-not-just-rankings/",
  },
  {
    title: "5 Ways Marketing Automation Can Save You Time and Double Results",
    excerpt: "Explore 5 proven ways marketing automation helps you work smarter, not harder. Learn to boost ROI, engage leads, and scale effortlessly with smart tools.",
    category: "Automation",
    kind: "Blog",
    date: "2025-07-04",
    readTime: "7 min read",
    // image: "/insights/marketing-automation.png", (original meriity.com image)
    image: "/insights/marketing-automation-desk.jpg", // Pexels 3784295
    imageAlt: "Woman concentrating on her laptop in a bright office",
    href: "https://www.meriity.com/5-ways-marketing-automation-can-save-you-time-and-double-results/",
    slug: "5-ways-marketing-automation-can-save-you-time-and-double-results",
  },
  {
    title: "Top E-Commerce Trends You Can’t Ignore This Year",
    excerpt: "Explore the latest e-commerce trends shaping online shopping in 2025. From AI personalisation to BNPL and sustainability, see how your business can stay ahead.",
    category: "E-commerce",
    kind: "Blog",
    date: "2025-06-21",
    readTime: "7 min read",
    // image: "/insights/ecommerce-trends.jpg", (original meriity.com image)
    image: "/insights/ecommerce-sale-bag.jpg", // Pexels 5869606
    imageAlt: "Shopper holding a red sale bag and a smartphone",
    href: "https://www.meriity.com/top-e-commerce-trends-you-cant-ignore-this-year/",
    slug: "top-e-commerce-trends-you-cant-ignore-this-year",
  },
  {
    title: "SEO Myths and Facts — Debunking Common Misconceptions in 2025",
    excerpt: "Confused by outdated SEO advice? We debunk common SEO myths about content, AI, social media & results. Learn the facts to improve your strategy & avoid wasting time.",
    category: "SEO",
    kind: "Blog",
    date: "2025-05-05",
    readTime: "7 min read",
    // image: "/insights/seo-myths.jpg", (original meriity.com image)
    image: "/insights/seo-myths-team.jpg", // Pexels 3860809
    imageAlt: "Colleagues discussing a project around a laptop in a bright office",
    href: "https://www.meriity.com/seo-myths-and-facts-debunking-common-misconceptions-in-2025/",
    slug: "seo-myths-and-facts-debunking-common-misconceptions-in-2025",
  },
];

/** Where a card should go: its own page when it has one, otherwise the original on meriity.com. */
export const insightLink = (p: Insight) => (p.slug ? `/insights/${p.slug}/` : p.href);

/** "2 Sep 2025". Formatted by hand so the server and the browser always print the same thing. */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
