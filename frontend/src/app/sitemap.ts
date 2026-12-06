import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { insights } from "@/content/insights";
import { articles } from "@/content/insightArticles";
import { insightTopics, topicArticles } from "@/content/insightTopics";
import { caseRoutes } from "@/content/caseStudies";
import { growthNotes } from "@/content/resources";

// /sitemap.xml, written at build time (static export). Lists the same pages the routes build.
export const dynamic = "force-static";

const pages = [
  "",
  "about",
  "culture",
  "careers",
  "growth-framework",
  "growth-foundations",
  "fractional-cmo",
  "brand-strategy",
  "growth-marketing",
  "crm-ai-automation",
  "industries",
  "industries/accounting",
  "industries/ecommerce",
  "industries/financial-services",
  "industries/healthcare",
  "industries/law-firms",
  "industries/professional-services",
  "case-studies",
  "insights",
  "insights/guides",
  "insights/growth-notes",
  "terms",
  "privacy",
  "cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...caseRoutes.map((c) => `case-studies/${c.slug}`),
    ...insights.filter((p) => p.slug && articles[p.slug]).map((p) => `insights/${p.slug}`),
    ...insightTopics.map((t) => `insights/${t.slug}`),
    ...insightTopics.flatMap((t) => topicArticles(t).filter((a) => !a.live).map((a) => `insights/${t.slug}/${a.slug}`)),
    ...growthNotes.issues.items.map((i) => `insights/growth-notes/${i.slug}`),
  ];
  const now = new Date();
  return [...new Set(paths)].map((p) => ({
    url: `${SITE_URL}/${p ? `${p}/` : ""}`,
    lastModified: now,
    priority: p === "" ? 1 : p.split("/").length === 1 ? 0.8 : 0.6,
  }));
}
