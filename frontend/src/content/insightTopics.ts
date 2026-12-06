// Insight topic hubs (/insights/<topic>) and their article landing pages (/insights/<topic>/<article>), 28 Nov.
// Content: the client's five HTML files (meriity-insights-growth-strategy / ai-search-seo / brand-positioning /
// crm-automation / industry.html). Article bodies aren't written yet, so each article link opens a short landing
// page (title, summary, read time, "coming soon", newsletter); the one article that already exists on this site
// (5 Ways Marketing Automation…) links to its real page. Feature photos reuse images already in /public.

export type TopicArticle = {
  slug: string;
  theme: string;
  title: string;
  desc: string;
  read: string;
  /** Set when the article already has a full page on this site. */
  live?: string;
};

export type InsightTopic = {
  slug: string;
  name: string;
  blurb: string;
  meta: { title: string; description: string };
  eyebrow: string;
  title: string[];
  lead: string;
  stats: string[];
  image: string;
  imageAlt: string;
  featured: TopicArticle;
  pov: { eyebrow: string; title: string[]; lead: string; items: { n: string; title: string; body: string }[] };
  latest: { eyebrow: string; title: string[]; lead: string; filters: string[]; empty: string; items: TopicArticle[] };
  practice: { k: string; title: string; body: string; primary: { label: string; href: string }; secondary: { label: string; href: string } };
};

const POV_LEAD = "Three ideas that run through everything we write and do on this topic.";

export const growthStrategy: InsightTopic = {
  "slug": "growth-strategy",
  "name": "Growth Strategy",
  "blurb": "Plans, frameworks and fractional CMO thinking.",
  "meta": {
    "title": "Growth Strategy Insights | Meriity",
    "description": "Marketing plans, budgets, measurement and fractional CMO thinking for growing businesses. Practical growth strategy insights from Meriity."
  },
  "eyebrow": "Insights · Growth Strategy",
  "title": [
    "Growth strategy,",
    "without the guesswork."
  ],
  "lead": "Plans, frameworks and fractional CMO thinking for owners and leadership teams who want growth that is planned, measured and repeatable.",
  "stats": [
    "7 articles",
    "New articles every month",
    "Written by Meriity's strategy team"
  ],
  "image": "/fractional-cmo/strategy-session.jpg",
  "imageAlt": "A strategy session around a table",
  "featured": {
    "slug": "why-marketing-plans-stall",
    "theme": "Planning",
    "title": "Why most marketing plans stall in the first 90 days, and how to fix yours",
    "desc": "The pattern we see most often: a plan built around tactics, not outcomes. Here's the simple structure we use to keep a plan alive past the first quarter.",
    "read": "8 min read"
  },
  "pov": {
    "eyebrow": "Our point of view",
    "title": [
      "How we think about",
      "growth strategy."
    ],
    "lead": POV_LEAD,
    "items": [
      {
        "n": "01",
        "title": "Strategy before spend",
        "body": "Most growth problems aren't channel problems. Get positioning, offer and plan right first, then scale the budget."
      },
      {
        "n": "02",
        "title": "Measure what the board cares about",
        "body": "Leads, revenue and cost of acquisition. Not impressions, likes or activity reports."
      },
      {
        "n": "03",
        "title": "One plan, one owner",
        "body": "Growth stalls when marketing is split across vendors and nobody is accountable for the result."
      }
    ]
  },
  "latest": {
    "eyebrow": "Latest articles",
    "title": [
      "Latest in",
      "Growth Strategy."
    ],
    "lead": "Practical, plain-English articles for owners and leadership teams. Filter by theme.",
    "filters": [
      "All",
      "Planning",
      "Fractional CMO",
      "Budgeting",
      "Measurement"
    ],
    "empty": "No articles in this theme yet. New articles are added every month.",
    "items": [
      {
        "slug": "fractional-cmo-vs-agency",
        "theme": "Fractional CMO",
        "title": "Fractional CMO or marketing agency: which does your business need?",
        "desc": "What each one does, what it costs, and how to tell which gap you actually have.",
        "read": "7 min read"
      },
      {
        "slug": "marketing-budget-tied-to-revenue",
        "theme": "Budgeting",
        "title": "How to set a marketing budget that's tied to revenue",
        "desc": "A practical way to size your budget from your revenue goals, not last year’s spend.",
        "read": "6 min read"
      },
      {
        "slug": "five-numbers-every-owner-should-see",
        "theme": "Measurement",
        "title": "The five numbers every business owner should see each month",
        "desc": "A one-page view that tells you whether marketing is working, without a 40-slide report.",
        "read": "5 min read"
      },
      {
        "slug": "first-marketing-leader",
        "theme": "Fractional CMO",
        "title": "When to bring in your first marketing leader",
        "desc": "The signs your business has outgrown ad-hoc marketing, and the options before a full-time hire.",
        "read": "6 min read"
      },
      {
        "slug": "one-page-growth-plan",
        "theme": "Planning",
        "title": "A one-page growth plan: the format we use with clients",
        "desc": "Goals, priorities, owners and measures on a single page your whole team can follow.",
        "read": "5 min read"
      },
      {
        "slug": "cac-ltv-payback-guide",
        "theme": "Measurement",
        "title": "CAC, lifetime value and payback: a plain-English guide",
        "desc": "The three numbers that decide how much you can afford to spend to win a client.",
        "read": "7 min read"
      }
    ]
  },
  "practice": {
    "k": "Put it into practice",
    "title": "Fractional CMO",
    "body": "Senior marketing leadership, part-time. Strategy, plan and accountability for less than the cost of a senior hire.",
    "primary": {
      "label": "Explore Fractional CMO",
      "href": "/fractional-cmo"
    },
    "secondary": {
      "label": "The Meriity Growth Framework →",
      "href": "/growth-framework"
    }
  }
};

export const aiSearchSeo: InsightTopic = {
  "slug": "ai-search-seo",
  "name": "AI Search & SEO",
  "blurb": "Being found on Google and in AI answers.",
  "meta": {
    "title": "AI Search & SEO Insights | Meriity",
    "description": "How to be found on Google and recommended in AI answers: local SEO, content, technical SEO and AI search insights for growing businesses."
  },
  "eyebrow": "Insights · AI Search & SEO",
  "title": [
    "Be found on Google",
    "and in AI answers."
  ],
  "lead": "How search is changing, and what it takes to show up when clients search Google, read AI Overviews or ask ChatGPT for a recommendation.",
  "stats": [
    "7 articles",
    "New articles every month",
    "Written by Meriity's strategy team"
  ],
  "image": "/insights/seo-myths-and-facts-debunking-common-misconceptions-in-2025/ai-chat-on-phone.jpg",
  "imageAlt": "Asking an AI assistant on a phone",
  "featured": {
    "slug": "get-recommended-in-ai-search",
    "theme": "AI search",
    "title": "AI search for business: how to get recommended by ChatGPT, Gemini and Google AI Overviews",
    "desc": "What AI assistants look for when they recommend a business, and the practical steps to become one of the names they mention.",
    "read": "9 min read"
  },
  "pov": {
    "eyebrow": "Our point of view",
    "title": [
      "How we think about",
      "search."
    ],
    "lead": POV_LEAD,
    "items": [
      {
        "n": "01",
        "title": "Search is now an answer, not a list",
        "body": "AI tools summarise the web for your clients. The goal is to be the source they quote and recommend."
      },
      {
        "n": "02",
        "title": "Trust signals rank",
        "body": "Reviews, real expertise and consistent details across the web now matter as much as keywords."
      },
      {
        "n": "03",
        "title": "Content compounds",
        "body": "A genuinely useful page keeps working for years. Ads stop the day the budget stops."
      }
    ]
  },
  "latest": {
    "eyebrow": "Latest articles",
    "title": [
      "Latest in",
      "AI Search & SEO."
    ],
    "lead": "Practical, plain-English articles for owners and leadership teams. Filter by theme.",
    "filters": [
      "All",
      "AI search",
      "Local SEO",
      "Content",
      "Technical SEO"
    ],
    "empty": "No articles in this theme yet. New articles are added every month.",
    "items": [
      {
        "slug": "google-business-profile-checklist",
        "theme": "Local SEO",
        "title": "Local SEO for professional firms: the Google Business Profile checklist",
        "desc": "Twelve settings and habits that decide whether you appear in the local map results.",
        "read": "6 min read"
      },
      {
        "slug": "eeat-for-professional-firms",
        "theme": "Content",
        "title": "What E-E-A-T means for law firms, clinics and advisers",
        "desc": "How Google judges experience, expertise and trust, and how to show it on your site.",
        "read": "7 min read"
      },
      {
        "slug": "service-pages-that-rank",
        "theme": "Content",
        "title": "How to write service pages that rank and convert",
        "desc": "The structure we use for pages that both search engines and buyers understand.",
        "read": "6 min read"
      },
      {
        "slug": "technical-seo-basics",
        "theme": "Technical SEO",
        "title": "Technical SEO basics every website owner should check",
        "desc": "Speed, indexing and structure: the checks you can run yourself in an afternoon.",
        "read": "5 min read"
      },
      {
        "slug": "is-seo-still-worth-it",
        "theme": "AI search",
        "title": "Is SEO still worth it when AI answers the question?",
        "desc": "Why the fundamentals matter more, not less, as search moves to AI answers.",
        "read": "6 min read"
      },
      {
        "slug": "measure-seo-in-enquiries",
        "theme": "Local SEO",
        "title": "How to measure SEO in enquiries, not rankings",
        "desc": "Connecting search performance to leads and revenue, so you know what it is worth.",
        "read": "5 min read"
      }
    ]
  },
  "practice": {
    "k": "Put it into practice",
    "title": "Growth Marketing",
    "body": "SEO, AI search, content and paid media run as one plan, measured in leads and revenue.",
    "primary": {
      "label": "Explore Growth Marketing",
      "href": "/growth-marketing"
    },
    "secondary": {
      "label": "Growth Foundations: Search Visibility →",
      "href": "/growth-foundations"
    }
  }
};

export const brandPositioning: InsightTopic = {
  "slug": "brand-positioning",
  "name": "Brand & Positioning",
  "blurb": "How to be chosen on value, not price.",
  "meta": {
    "title": "Brand & Positioning Insights | Meriity",
    "description": "Positioning, messaging, brand identity and reputation insights for service businesses that want to be chosen on value, not price."
  },
  "eyebrow": "Insights · Brand & Positioning",
  "title": [
    "Be chosen on value,",
    "not price."
  ],
  "lead": "Positioning, messaging and brand thinking for businesses that want to stand apart, earn trust faster and charge what they are worth.",
  "stats": [
    "7 articles",
    "New articles every month",
    "Written by Meriity's strategy team"
  ],
  "image": "/brand-strategy/brand-workshop.jpg",
  "imageAlt": "A brand workshop",
  "featured": {
    "slug": "stop-competing-on-price",
    "theme": "Positioning",
    "title": "Positioning for service businesses: how to stop competing on price",
    "desc": "Why most firms sound the same, and a simple process for finding the position only you can own.",
    "read": "8 min read"
  },
  "pov": {
    "eyebrow": "Our point of view",
    "title": [
      "How we think about",
      "brand."
    ],
    "lead": POV_LEAD,
    "items": [
      {
        "n": "01",
        "title": "Clarity beats cleverness",
        "body": "If a prospect can’t say what you do and why you’re different in one sentence, the brand isn’t finished."
      },
      {
        "n": "02",
        "title": "Trust is designed",
        "body": "Proof, credentials, reviews and consistency are choices you make, not things that happen by accident."
      },
      {
        "n": "03",
        "title": "Brand is a commercial asset",
        "body": "It shows up in conversion rates, referral rates and the prices clients accept."
      }
    ]
  },
  "latest": {
    "eyebrow": "Latest articles",
    "title": [
      "Latest in",
      "Brand & Positioning."
    ],
    "lead": "Practical, plain-English articles for owners and leadership teams. Filter by theme.",
    "filters": [
      "All",
      "Positioning",
      "Messaging",
      "Brand identity",
      "Reputation"
    ],
    "empty": "No articles in this theme yet. New articles are added every month.",
    "items": [
      {
        "slug": "value-proposition-five-seconds",
        "theme": "Messaging",
        "title": "How to write a value proposition clients understand in five seconds",
        "desc": "A plain-language test for your headline, and a formula that passes it.",
        "read": "5 min read"
      },
      {
        "slug": "rebrand-or-refresh",
        "theme": "Brand identity",
        "title": "Rebrand or refresh? How to decide",
        "desc": "The questions that tell you whether you need a new brand or a sharper version of the one you have.",
        "read": "6 min read"
      },
      {
        "slug": "proof-points-that-win-clients",
        "theme": "Reputation",
        "title": "Building trust online: the proof points that win clients",
        "desc": "Case studies, credentials and reviews: which ones matter most, and where to put them.",
        "read": "6 min read"
      },
      {
        "slug": "niche-or-broad",
        "theme": "Positioning",
        "title": "Niche or broad? Choosing who you serve",
        "desc": "How narrowing your focus can grow your business, and when it doesn’t.",
        "read": "7 min read"
      },
      {
        "slug": "brand-consistency",
        "theme": "Brand identity",
        "title": "Brand consistency: why it matters and how to keep it",
        "desc": "A light-touch system for keeping every touchpoint on brand as your team grows.",
        "read": "5 min read"
      },
      {
        "slug": "ask-for-client-reviews",
        "theme": "Reputation",
        "title": "How to ask for, and use, client reviews",
        "desc": "Simple scripts and timing that lift review volume without feeling pushy.",
        "read": "5 min read"
      }
    ]
  },
  "practice": {
    "k": "Put it into practice",
    "title": "Brand Strategy",
    "body": "Positioning, messaging and identity built on business-school thinking, then rolled out across every channel.",
    "primary": {
      "label": "Explore Brand Strategy",
      "href": "/brand-strategy"
    },
    "secondary": {
      "label": "Growth Foundations: Brand & Credibility →",
      "href": "/growth-foundations"
    }
  }
};

export const crmAutomation: InsightTopic = {
  "slug": "crm-automation",
  "name": "CRM & AI Automation",
  "blurb": "Systems, AI and productivity.",
  "meta": {
    "title": "CRM & AI Automation Insights | Meriity",
    "description": "CRM, marketing automation, AI agents and reporting insights for growing businesses: follow up every lead, cut admin and see your numbers in one place."
  },
  "eyebrow": "Insights · CRM & AI Automation",
  "title": [
    "Systems that follow up,",
    "so your team doesn’t have to."
  ],
  "lead": "CRM, workflow automation and practical AI for growing businesses: fewer missed leads, less admin and data you can actually use.",
  "stats": [
    "7 articles",
    "New articles every month",
    "Written by Meriity's strategy team"
  ],
  "image": "/insights/marketing-automation-desk.jpg",
  "imageAlt": "Woman concentrating on her laptop in a bright office",
  "featured": {
    "slug": "marketing-automation-save-time",
    "theme": "Automation",
    "title": "5 Ways Marketing Automation Can Save You Time and Double Results",
    "desc": "Five practical automations that win back hours every week and make sure no lead slips through the cracks.",
    "read": "6 min read"
    // "live": "/insights/5-ways-marketing-automation-can-save-you-time-and-double-results" // 28 Nov: the client's article HTML now has its own page at /insights/crm-automation/marketing-automation-save-time
  },
  "pov": {
    "eyebrow": "Our point of view",
    "title": [
      "How we think about",
      "systems."
    ],
    "lead": POV_LEAD,
    "items": [
      {
        "n": "01",
        "title": "Speed to lead wins",
        "body": "How fast you respond to an enquiry is one of the most underrated growth levers in any business."
      },
      {
        "n": "02",
        "title": "Automate the process, not the relationship",
        "body": "Let systems handle reminders, routing and admin, so people can spend their time with clients."
      },
      {
        "n": "03",
        "title": "One source of truth",
        "body": "Leads, clients and reporting in one place. If the data lives in five tools, nobody trusts it."
      }
    ]
  },
  "latest": {
    "eyebrow": "Latest articles",
    "title": [
      "Latest in",
      "CRM & AI Automation."
    ],
    "lead": "Practical, plain-English articles for owners and leadership teams. Filter by theme.",
    "filters": [
      "All",
      "Automation",
      "CRM",
      "AI agents",
      "Data & reporting"
    ],
    "empty": "No articles in this theme yet. New articles are added every month.",
    "items": [
      {
        "slug": "choosing-a-crm",
        "theme": "CRM",
        "title": "Choosing a CRM: HubSpot, Salesforce or Zoho for a growing business",
        "desc": "How the three compare on cost, ease of use and fit for service businesses.",
        "read": "8 min read"
      },
      {
        "slug": "speed-to-lead",
        "theme": "Automation",
        "title": "Speed to lead: why the first five minutes matter",
        "desc": "What happens to conversion when you respond fast, and how to make it automatic.",
        "read": "5 min read"
      },
      {
        "slug": "ai-agents-where-to-start",
        "theme": "AI agents",
        "title": "Practical AI agents for small business: where to start",
        "desc": "Three low-risk places to put AI to work this quarter, and what to avoid.",
        "read": "7 min read"
      },
      {
        "slug": "lead-follow-up-workflow",
        "theme": "Automation",
        "title": "Building a lead follow-up workflow that runs itself",
        "desc": "A step-by-step workflow from first enquiry to booked meeting.",
        "read": "6 min read"
      },
      {
        "slug": "clean-crm-data-checklist",
        "theme": "Data & reporting",
        "title": "Clean CRM data: a quarterly checklist",
        "desc": "Duplicates, stale records and missing fields: a 30-minute routine that keeps your data useful.",
        "read": "5 min read"
      },
      {
        "slug": "spreadsheets-to-dashboards",
        "theme": "Data & reporting",
        "title": "From spreadsheets to dashboards: reporting your team will use",
        "desc": "How to build a simple dashboard that answers the questions you ask every week.",
        "read": "6 min read"
      }
    ]
  },
  "practice": {
    "k": "Put it into practice",
    "title": "CRM & AI Automation",
    "body": "AI agents, workflow automation and connected CRM systems that follow up every lead and cut admin.",
    "primary": {
      "label": "Explore CRM & AI Automation",
      "href": "/crm-ai-automation"
    },
    "secondary": {
      "label": "OpsNav: CRM & Workflow Automation ↗",
      "href": "https://www.opsnav.com"
    }
  }
};

export const industry: InsightTopic = {
  "slug": "industry",
  "name": "Industry Insights",
  "blurb": "Legal, health, finance and more.",
  "meta": {
    "title": "Industry Marketing Insights | Meriity",
    "description": "Marketing insights for law firms, clinics, accounting firms, financial advisers, professional services and e-commerce brands."
  },
  "eyebrow": "Insights · Industry Insights",
  "title": [
    "Growth insights",
    "for your industry."
  ],
  "lead": "What is working in law, healthcare, accounting, finance, professional services and e-commerce: the channels, rules and buyer behaviour in each.",
  "stats": [
    "7 articles",
    "New articles every month",
    "Written by Meriity's strategy team"
  ],
  "image": "/industries/law-firms-hero.jpg",
  "imageAlt": "Lawyers meeting a client",
  "featured": {
    "slug": "law-firm-marketing-what-works",
    "theme": "Legal",
    "title": "Law firm marketing: what has changed, and what still works",
    "desc": "How clients now find and choose a lawyer, and where firms are getting the best return.",
    "read": "8 min read"
  },
  "pov": {
    "eyebrow": "Our point of view",
    "title": [
      "How we think about",
      "industries."
    ],
    "lead": POV_LEAD,
    "items": [
      {
        "n": "01",
        "title": "Every industry buys differently",
        "body": "A patient, a legal client and an online shopper research, compare and decide in very different ways."
      },
      {
        "n": "02",
        "title": "Rules are part of the strategy",
        "body": "Advertising rules for health practitioners, lawyers and financial advisers shape what you can say, and how."
      },
      {
        "n": "03",
        "title": "Proof travels within an industry",
        "body": "A result from a business like yours persuades far more than a generic success story."
      }
    ]
  },
  "latest": {
    "eyebrow": "Latest articles",
    "title": [
      "Latest in",
      "Industry Insights."
    ],
    "lead": "Practical, plain-English articles for owners and leadership teams. Filter by theme.",
    "filters": [
      "All",
      "Legal",
      "Healthcare",
      "Accounting",
      "Finance",
      "Professional services",
      "E-commerce"
    ],
    "empty": "No articles in this theme yet. New articles are added every month.",
    "items": [
      {
        "slug": "clinic-marketing-ahpra-guidelines",
        "theme": "Healthcare",
        "title": "Marketing a clinic within AHPRA advertising guidelines",
        "desc": "What health practitioners can and can’t say, and how to market well within the rules.",
        "read": "7 min read"
      },
      {
        "slug": "accounting-firms-beyond-referrals",
        "theme": "Accounting",
        "title": "How accounting firms can grow beyond referrals",
        "desc": "Building a steady flow of new clients when word of mouth isn’t enough.",
        "read": "6 min read"
      },
      {
        "slug": "trust-online-financial-advisers",
        "theme": "Finance",
        "title": "Building trust online as a financial adviser",
        "desc": "The credibility signals that matter most when clients are trusting you with their money.",
        "read": "6 min read"
      },
      {
        "slug": "thought-leadership-for-consultants",
        "theme": "Professional services",
        "title": "Thought leadership for consultants: turning expertise into enquiries",
        "desc": "How to share what you know in a way that brings in the right clients.",
        "read": "6 min read"
      },
      {
        "slug": "shopify-conversion-before-traffic",
        "theme": "E-commerce",
        "title": "Shopify growth: lift conversion before you buy more traffic",
        "desc": "The on-site fixes that usually beat a bigger ad budget.",
        "read": "7 min read"
      },
      {
        "slug": "google-reviews-law-firms",
        "theme": "Legal",
        "title": "Google reviews and the modern law firm",
        "desc": "Why reviews now shape which firm gets the call, and how to earn more of them.",
        "read": "5 min read"
      }
    ]
  },
  "practice": {
    "k": "Put it into practice",
    "title": "Industries we serve",
    "body": "Law firms, clinics, accounting firms, financial advisers, professional services and e-commerce brands.",
    "primary": {
      "label": "Explore Industries we serve",
      "href": "/industries"
    },
    "secondary": {
      "label": "Case studies →",
      "href": "/case-studies"
    }
  }
};

/** Menu / "More insight topics" order (as in the HTML). */
export const insightTopics: InsightTopic[] = [growthStrategy, aiSearchSeo, brandPositioning, crmAutomation, industry];

export const topicBySlug = (slug: string) => insightTopics.find((t) => t.slug === slug);

/** Every article (featured first) of a topic. */
export const topicArticles = (t: InsightTopic) => [t.featured, ...t.latest.items];

export const articleHref = (t: InsightTopic, a: TopicArticle) => a.live ?? `/insights/${t.slug}/${a.slug}`;

/* ---------------------------------------------------------------- ARTICLE IMAGES (30 Nov) */
// One photo per article, chosen to match its title, replacing the generated cover art on the cards.
// Free photos from Pexels (pexels.com/license: free for commercial use, no attribution required).
// Before 30 Nov: served from the Pexels CDN at 1200px wide. To use your own photo, save it over
// public/insights/photos/<slug>.jpg (same name) and it is used instead.
// const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
// 30 Nov: served from the site itself. scripts/fetch-photos.mjs downloads each one (by its Pexels id below) into
// public/insights/photos/<slug>.jpg before dev and build; px() keeps the id so the list stays the single source.
const px = (id: number) => id;
const pexelsImages: Record<string, { src: number; alt: string }> = {
  // Growth Strategy
  "why-marketing-plans-stall": { src: px(7710049), alt: "Team planning a marketing strategy on a whiteboard covered in sticky notes" },
  "fractional-cmo-vs-agency": { src: px(12885860), alt: "Two business leaders discussing a report in an office" },
  "marketing-budget-tied-to-revenue": { src: px(7054399), alt: "Calculator and budget planning documents on a desk" },
  "five-numbers-every-owner-should-see": { src: px(12969403), alt: "Laptop showing a business analytics dashboard" },
  "first-marketing-leader": { src: px(5439368), alt: "Interview for a senior role in a bright modern office" },
  "one-page-growth-plan": { src: px(17724741), alt: "Two colleagues mapping out a plan on a whiteboard" },
  "cac-ltv-payback-guide": { src: px(7688365), alt: "Calculator beside a financial spreadsheet" },
  // AI Search & SEO
  "get-recommended-in-ai-search": { src: px(16094054), alt: "Hands typing a question into an AI assistant on a laptop" },
  "google-business-profile-checklist": { src: px(11877276), alt: "Hand holding a phone showing a local map search" },
  "eeat-for-professional-firms": { src: px(8112198), alt: "Framed professional certificate on a desk in a law office" },
  "service-pages-that-rank": { src: px(9040621), alt: "Person writing notes while drafting web copy on a laptop" },
  "technical-seo-basics": { src: px(270360), alt: "Website HTML code on a computer screen" },
  "is-seo-still-worth-it": { src: px(13628541), alt: "Google search page on a screen" },
  "measure-seo-in-enquiries": { src: px(7109291), alt: "Person reviewing website performance charts on a laptop" },
  // Brand & Positioning
  "stop-competing-on-price": { src: px(6114606), alt: "Rows of sale price tags on a wooden surface" },
  "value-proposition-five-seconds": { src: px(5899079), alt: "Hourglass on a desk beside a laptop" },
  "rebrand-or-refresh": { src: px(11229778), alt: "Colour guides for a brand identity" },
  "proof-points-that-win-clients": { src: px(38441988), alt: "Five stars in a row, a symbol of client trust" },
  "niche-or-broad": { src: px(1552617), alt: "Dart in the bullseye of a target" },
  "brand-consistency": { src: px(8546649), alt: "Design sketches and colour swatches in a notebook" },
  "ask-for-client-reviews": { src: px(11894045), alt: "Tablet with a five-star rating above it" },
  // CRM & AI Automation
  // "marketing-automation-save-time": { src: "/crm-ai-automation/team-crm-dashboard.jpg", ... }  (also used on the CRM & AI Automation page)
  "marketing-automation-save-time": { src: px(8284724), alt: "Woman working through messages on a laptop in a bright office" },
  "choosing-a-crm": { src: px(3182838), alt: "Team comparing software together on a laptop" },
  "speed-to-lead": { src: px(4114789), alt: "Stopwatch running on a smartphone" },
  "ai-agents-where-to-start": { src: px(16037283), alt: "Laptop open on an AI assistant in a home office" },
  "lead-follow-up-workflow": { src: px(1181311), alt: "Workflow diagram being drawn on a whiteboard" },
  "clean-crm-data-checklist": { src: px(7651554), alt: "Person working through a checklist on a clipboard" },
  "spreadsheets-to-dashboards": { src: px(577195), alt: "Laptop showing charts and data visualisations" },
  // Industry Insights
  "law-firm-marketing-what-works": { src: px(8112110), alt: "Lawyer working on a laptop in a modern law office" },
  "clinic-marketing-ahpra-guidelines": { src: px(6129444), alt: "Doctor talking with a patient in a clinic" },
  "accounting-firms-beyond-referrals": { src: px(6779571), alt: "Two professionals reviewing financial documents" },
  "trust-online-financial-advisers": { src: px(8292887), alt: "Couple meeting a financial adviser" },
  "thought-leadership-for-consultants": { src: px(1708912), alt: "Speaker presenting to an audience in an auditorium" },
  "shopify-conversion-before-traffic": { src: px(7191162), alt: "Laptop showing an online store checkout" },
  "google-reviews-law-firms": { src: px(8111868), alt: "Lawyer on the phone in her office" },
};
export const articleImages: Record<string, { src: string; alt: string }> = Object.fromEntries(
  Object.entries(pexelsImages).map(([slug, v]) => [slug, { src: `/insights/photos/${slug}.jpg`, alt: v.alt }]),
);
export const articleImage = (a: TopicArticle) => articleImages[a.slug];

/** Shared copy on every topic page (same in all five HTML files). */
export const topicShared = {
  crumbsHome: "Home",
  crumbsInsights: "Insights",
  allInsights: { label: "All insights →", href: "/insights" },
  featuredPill: "Featured",
  newsletter: {
    k: "Growth Notes",
    title: "One useful idea a month.",
    body: "Our monthly newsletter for business owners: what's working in growth, search, brand and AI. No fluff, unsubscribe any time.",
    label: "Work email",
    placeholder: "you@business.com",
    submit: "Subscribe",
    ok: "Thanks, you're on the list. Look out for the next issue.",
    note: "Prefer to check where you stand first?",
    score: { label: "Take the free Growth Score →", href: "/#trust-check" },
  },
  more: { eyebrow: "Keep exploring", title: ["More insight", "topics."], cta: "Explore →" },
  contact: {
    kicker: "Next step",
    title: ["Want this applied to", "your business?"],
    body: "Book a Growth Call. In 30 minutes we'll understand where you are, where you want to be, and the moves that will matter most.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      phone: { label: "Phone (optional)", placeholder: "Best number to reach you" },
      message: { label: "What would you like to achieve in the next 12 months?", placeholder: "A few words on your goals" },
    },
    showMarquee: false,
    showVisit: false,
  },
  /** Article landing pages (the bodies are still being written). */
  soon: {
    badge: "Coming soon",
    body: "We're finishing this article now. Get it in your inbox the day it's published: Growth Notes sends one useful idea a month.",
    back: "Back to",
    more: "More in",
  },
};
