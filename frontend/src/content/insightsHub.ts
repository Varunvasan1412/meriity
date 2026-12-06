// Insights hub (/insights), 28 Nov, from the client's meriity-allinsights.html. Copy is verbatim from the HTML.
// The article list itself comes from content/insightTopics.ts (5 topics × 7 articles); the three posts carried over
// from the old meriity.com blog (content/insights.ts) are added to the end of "All articles" so they stay findable.

export const insightsHub = {
  meta: {
    title: "Insights: Growth, SEO, Brand & AI Thinking | Meriity",
    description:
      "Practical insights on growth strategy, AI search and SEO, brand and positioning, CRM and AI automation, and industry marketing, from Meriity's strategy team.",
  },
  hero: {
    eyebrow: "Meriity Insights",
    title: ["Ideas that move", "businesses forward."],
    lead: "Practical thinking on growth strategy, search, brand and AI from Meriity's strategy team. Written for owners and leadership teams, in plain English.",
    search: { label: "Search insights", placeholder: "Search articles, e.g. SEO, budget, CRM" },
    allTab: "All insights",
  },
  lead: {
    pill: "Latest insight",
    cta: "Read the article →",
    picksK: "Editor's picks",
    // [topic slug, article slug]
    picks: [
      ["ai-search-seo", "get-recommended-in-ai-search"],
      ["growth-strategy", "why-marketing-plans-stall"],
      ["brand-positioning", "stop-competing-on-price"],
    ] as [string, string][],
    notes: { title: "One useful idea a month.", body: "Get the best of Meriity Insights in Growth Notes, our monthly newsletter.", label: "Subscribe to Growth Notes →", href: "/insights/growth-notes" },
  },
  topics: {
    eyebrow: "Browse by topic",
    title: ["Five topics.", "One goal: growth."],
    lead: "Each topic maps to a part of how businesses grow, from strategy and brand to search, systems and industry know-how.",
    explore: "Explore →",
    count: "articles",
  },
  all: {
    eyebrow: "All articles",
    title: ["Everything we've", "written."],
    lead: "Filter by topic or search above. New articles are added every month.",
    allFilter: "All topics",
    count: "articles",
    empty: "No articles match that search. Try another word, or browse by topic.",
    more: "Show more articles",
    page: 9,
    read: "Read →",
  },
  resources: {
    coverK: "Meriity Playbook",
    coverTitle: "The Growth Foundations Playbook",
    coverSite: "meriity.com",
    eyebrow: "Guides & Playbooks",
    title: "Tools you can use this week.",
    body: "Free playbooks, templates and checklists we use with clients, from a one-page growth plan to an AI search checklist.",
    list: ["The Growth Foundations Playbook", "One-Page Growth Plan", "AI Search Visibility Checklist", "Speed-to-Lead Playbook"],
    primary: { label: "Browse the library", href: "/insights/guides" },
    secondary: { label: "Take the Growth Score →", href: "/#trust-check" }, // HTML: /#score
  },
  /** Topic filter for the old meriity.com posts (content/insights.ts categories). */
  legacyTopic: { SEO: "ai-search-seo", Automation: "crm-automation", "E-commerce": "industry", "E-books": "ai-search-seo" } as Record<string, string>,
};
