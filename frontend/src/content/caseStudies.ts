// Case studies (/case-studies and /case-studies/<slug>), 27 Nov.
// Facts and figures come from the four case studies on the old site (meriity.com/case-studies, read 27 Nov):
// Probiz Finance, VK Lawyers, Magic Frames and Hills & Shores. The copy is rewritten for the new site; no figure here
// is new. Client quotes are the ones already used on the home page (content/home.ts → proof.testimonials).
// Screenshots: /public/results/. Hero photos: Pexels 106399 (Hills & Shores) and 4170572 (Magic Frames).

export type Metric = { k: string; before?: string; after: string; note?: string };
export type Step = { title: string; body: string; tag?: string };
export type CaseQuote = { before: string; highlight: string; after: string; name: string; role: string; photo: string };

export type CaseStudy = {
  slug: string;
  client: string;
  /** Card / index title (the old site's case-study name). */
  title: string;
  sector: string;
  location: string;
  year: string;
  services: string[];
  /** Services as grouped for the filter on /case-studies (one shared list, so the chips stay short). */
  filters: string[];
  problem: string;
  meta: { title: string; description: string };
  hero: {
    title: string[];
    lead: string;
    image: string;
    imageAlt: string;
    /** "site": a screenshot of the client's website (shown in a browser frame). "photo": a photo. */
    imageKind: "site" | "photo";
    chips: { v: string; k: string }[];
  };
  /** The one figure that sums the case up (index cards, "next case" panel). */
  headline: { v: string; k: string };
  dossier: { k: string; v: string }[];
  about: string;
  challenge: { eyebrow: string; title: string[]; lead: string; items: { title: string; body: string }[] };
  objectives: string[];
  approach: { eyebrow: string; title: string[]; lead: string; steps: Step[] };
  results: { eyebrow: string; title: string[]; lead: string; metrics: Metric[]; outcomes: string[] };
  quote: CaseQuote;
  site?: { label: string; href: string };
  industry: { label: string; href: string };
};

/* ---------------------------------------------------------------- VK LAWYERS */
export const vkLawyers: CaseStudy & {
  climb: { t: string; v: number; label: string; note: string }[];
} = {
  slug: "vk-lawyers",
  client: "VK Lawyers",
  title: "Leading law firm in Melbourne",
  sector: "Legal",
  location: "South East Melbourne",
  year: "2024",
  services: ["SEO", "Content", "Authority building"],
  filters: ["SEO", "Content"],
  problem: "Search visibility",
  meta: {
    title: "VK Lawyers Case Study: 5× Organic Traffic for a Melbourne Law Firm | Meriity",
    description:
      "How Meriity grew VK Lawyers' organic traffic five-fold and took them from 10 to 224+ ranking keywords with SEO, content and authority building.",
  },
  hero: {
    title: ["A trusted local firm.", "Now found in search."],
    lead:
      "VK Lawyers had the reputation. Search didn't show it. From March 2024 we rebuilt their visibility with technical SEO, useful legal content and real authority, and organic traffic grew five-fold.",
    image: "/results/vk-lawyers.jpg",
    imageAlt: "VK Lawyers website home page",
    imageKind: "site",
    chips: [
      { v: "5×", k: "organic traffic" },
      { v: "224+", k: "ranking keywords" },
    ],
  },
  headline: { v: "5×", k: "organic traffic" },
  dossier: [
    { k: "Client", v: "VK Lawyers" },
    { k: "Industry", v: "Legal services" },
    { k: "Location", v: "South East Melbourne" },
    { k: "Started", v: "March 2024" },
    { k: "Services", v: "SEO · Content · Backlinks" },
  ],
  about:
    "VK Lawyers is a premium law firm in South East Melbourne offering personalised legal services, with a strong local presence and a growing client base.",
  challenge: {
    eyebrow: "The starting point",
    title: ["Known locally.", "Invisible online."],
    lead: "When we started in March 2024, the firm's reputation wasn't reaching the people searching for a lawyer.",
    items: [
      { title: "10 ranking keywords", body: "Almost nothing the firm did was visible for the legal searches its clients actually type." },
      { title: "About 232 visits a month", body: "And fewer than half of them came from organic search." },
      { title: "Little authority", body: "A domain authority of 2, with 7 backlinks from 4 referring domains." },
    ],
  },
  objectives: ["Grow organic traffic", "Rank for relevant legal keywords", "Build lasting online authority"],
  approach: {
    eyebrow: "How we did it",
    title: ["Five moves.", "One climb."],
    lead: "An SEO programme backed by content marketing and authority building, reviewed against KPIs every month.",
    steps: [
      { tag: "Research", title: "Keyword & competitor analysis", body: "Found the legal searches with real intent, and where competing firms were winning them." },
      { tag: "Foundations", title: "On-page & technical SEO", body: "Improved crawlability, structure and relevance so search engines understood every service." },
      { tag: "Content", title: "Useful legal content", body: "Published high-quality pages and articles that answer clients' questions and widen keyword coverage." },
      { tag: "Authority", title: "Backlink outreach", body: "Earned links from relevant, trustworthy sites to build the authority rankings depend on." },
      { tag: "Optimise", title: "Monitor & adjust", body: "Tracked rankings and traffic, reviewed KPIs regularly and refined the plan." },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["Every number moved.", "Keywords up more than 20×."],
    lead: "Before and after, from March 2024. Traffic peaked at 1,143 visits in November 2024 and has stayed consistent since.",
    metrics: [
      { k: "Organic traffic / month", before: "101", after: "524+", note: "5× growth" },
      { k: "Website traffic / month", before: "232", after: "692+" },
      { k: "Ranking keywords", before: "10", after: "224+", note: "243 at peak" },
      { k: "Backlinks", before: "7", after: "81" },
      { k: "Referring domains", before: "4", after: "31" },
      { k: "Domain authority", before: "2", after: "8" },
    ],
    outcomes: ["Ranking for the legal searches that bring enquiries", "A steady flow of organic visits, month after month", "Authority that keeps compounding"],
  },
  climb: [
    { t: "Mar 2024", v: 232, label: "232", note: "Start" },
    { t: "Nov 2024", v: 1143, label: "1,143", note: "Peak month" },
    { t: "Today", v: 692, label: "692+", note: "Consistent" },
  ],
  quote: {
    before: "We partnered with Meriity to boost our online visibility, and ",
    highlight: "the results have been outstanding!",
    after: " Their strategic SEO approach improved our search rankings, engagement, and leads. Highly recommend Meriity for their expertise and transparency!",
    name: "Vinu Kumar",
    role: "Principal Solicitor, VK Lawyers",
    photo: "/clients/vinu-kumar.jpg",
  },
  industry: { label: "Marketing for law firms", href: "/industries/law-firms" },
};

/* ---------------------------------------------------------------- PROBIZ FINANCE */
export const probizFinance: CaseStudy & {
  engines: { name: string; tag: string; lines: string[] }[];
  gauge: { from: number; to: number; max: number; label: string };
  keywords: { from: number; to: number };
} = {
  slug: "probiz-finance",
  client: "Probiz Finance",
  title: "Business finance solutions",
  sector: "Finance",
  location: "Melbourne",
  year: "2023",
  services: ["SEO", "Content", "Social"],
  filters: ["SEO", "Content", "Social"],
  problem: "Organic traffic",
  meta: {
    title: "Probiz Finance Case Study: 77 to 300+ Daily Visits | Meriity",
    description:
      "How Meriity took business-finance broker Probiz Finance from 77 to 300+ daily website visits and 20 to 200+ ranking keywords with SEO and social media.",
  },
  hero: {
    title: ["From 77 visits a day", "to 300+."],
    lead:
      "Probiz Finance knew lending inside out, but very few business owners could find them. Two years of SEO and social media working as one turned a minimal presence into a steady source of qualified enquiries.",
    // was: image: "/results/probiz-finance.jpg",  (renamed 28 Nov so browsers and the CDN load the correct Probiz screenshot, not an old cached one)
    image: "/results/probiz-finance-site.jpg",
    imageAlt: "Probiz Finance website home page",
    imageKind: "site",
    chips: [
      { v: "300+", k: "daily visits" },
      { v: "200+", k: "ranking keywords" },
    ],
  },
  headline: { v: "300+", k: "daily website visits" },
  dossier: [
    { k: "Client", v: "Probiz Finance" },
    { k: "Industry", v: "Business finance broking" },
    { k: "Location", v: "Melbourne" },
    { k: "Partnership", v: "Two years" },
    { k: "Services", v: "SEO · Social media" },
  ],
  about:
    "Probiz Finance helps Australian businesses secure fast, reliable, tailored finance, with deep knowledge of the lending criteria across the major financial institutions.",
  challenge: {
    eyebrow: "The starting point",
    title: ["Expert advice.", "Almost no audience."],
    lead: "When Probiz came to us, their digital presence didn't reflect the expertise behind it.",
    items: [
      { title: "Minimal presence", body: "A small digital footprint for a firm with this depth of lending knowledge." },
      { title: "77 visits a day", body: "Too little traffic to produce a reliable flow of enquiries." },
      { title: "Low keyword visibility", body: "Ranking for around 20 keywords in a competitive finance market." },
      { title: "Inconsistent social", body: "Engagement came and went, with little impact on the business." },
    ],
  },
  objectives: ["Grow the online footprint", "Attract qualified leads", "Position Probiz as an industry leader"],
  approach: {
    eyebrow: "How we did it",
    title: ["Two engines,", "one strategy."],
    lead: "Search builds demand capture. Social builds familiarity and trust. We ran both together and tuned them every month.",
    steps: [
      { tag: "SEO", title: "Audit & competitor analysis", body: "A detailed SEO audit and a look at who was winning the searches Probiz should own." },
      { tag: "SEO", title: "Content-led SEO plan", body: "On-page and off-page optimisation, driven by useful finance content." },
      { tag: "SEO", title: "Intent-matched keywords", body: "Researched and targeted the searches business owners make when they need finance." },
      { tag: "Social", title: "Brand-aligned social", body: "Created and managed consistent, engaging content to build visibility and trust." },
      { tag: "Both", title: "Track, report, adjust", body: "Ongoing performance tracking and reporting, with strategy adjusted as results came in." },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["Found more.", "Trusted more."],
    lead: "Over two years, organic search became a dependable channel and social became a consistent, professional presence.",
    metrics: [
      { k: "Daily website visits", before: "77", after: "300+" },
      { k: "Ranking keywords", before: "20", after: "200+" },
    ],
    outcomes: [
      "Domain authority and organic engagement improved significantly",
      "A consistent, professional brand presence on social",
      "Growing audience interaction",
      "More visibility, traffic and leads",
    ],
  },
  engines: [
    { name: "Search", tag: "SEO", lines: ["SEO audit & competitor analysis", "Content-driven SEO plan", "On-page & off-page optimisation", "Intent-matched keywords"] },
    { name: "Social", tag: "Social media", lines: ["Brand-aligned content", "A consistent, professional presence", "Growing audience interaction", "Visibility and trust"] },
  ],
  gauge: { from: 77, to: 300, max: 360, label: "Daily website visits" },
  keywords: { from: 20, to: 200 },
  quote: {
    before: "Their ",
    highlight: "tailored strategies and dedicated service",
    after: " make them an exceptional digital growth partner.",
    name: "Pooja Choudhary",
    role: "Director, Probiz Finance",
    photo: "/clients/pooja-choudhary.jpg",
  },
  site: { label: "probizfinance.com.au", href: "https://www.probizfinance.com.au" },
  industry: { label: "Marketing for finance & wealth", href: "/industries/financial-services" },
};

/* ---------------------------------------------------------------- HILLS & SHORES */
export const hillsAndShores: CaseStudy & {
  pillars: { key: string; title: string; body: string; room: string }[];
} = {
  slug: "hills-and-shores",
  client: "Hills & Shores",
  title: "Property buyers' agents",
  sector: "Property",
  location: "Sydney",
  year: "2023",
  services: ["Brand", "SEO", "Social", "Paid media", "Website"],
  filters: ["Brand", "SEO", "Content", "Social", "Paid media", "Website"],
  problem: "Digital authority",
  meta: {
    title: "Hills & Shores Case Study: Buyers' Agency Growth in Sydney | Meriity",
    description:
      "How Meriity grew Sydney buyers' agency Hills & Shores from 69 to 400+ monthly visits and fewer than 20 to 200+ ranking keywords with an integrated growth strategy.",
  },
  hero: {
    title: ["A premium buyers' agency.", "Built to be found."],
    lead:
      "Hills & Shores represents buyers, not sellers, in one of Australia's most crowded property markets. We built the digital presence to match their reputation, across search, content, social, paid media and the website itself.",
    image: "/case-studies/hills-and-shores-hero.jpg",
    imageAlt: "A family home at dusk",
    imageKind: "photo",
    chips: [
      { v: "400+", k: "monthly visits" },
      { v: "200+", k: "ranking keywords" },
    ],
  },
  headline: { v: "400+", k: "monthly website visits" },
  dossier: [
    { k: "Client", v: "Hills & Shores" },
    { k: "Industry", v: "Buyers' agency" },
    { k: "Location", v: "Sydney" },
    { k: "Founder", v: "Arnab Nandi" },
    { k: "Services", v: "SEO · Social · Paid · Website" },
  ],
  about:
    "Hills & Shores is an independent buyers' agency. Its experienced buyer's advocates act only for the buyer, with tailored property search, negotiation and purchase support for home buyers and investors.",
  challenge: {
    eyebrow: "The starting point",
    title: ["A strong offer.", "Limited digital authority."],
    lead: "The value proposition was clear. The online presence didn't carry it yet.",
    items: [
      { title: "A crowded market", body: "Buyers compare many agents online before they pick up the phone." },
      { title: "An uneven pipeline", body: "Enquiries needed to arrive consistently, not in bursts." },
      { title: "A presence below the brand", body: "The digital experience had to feel as premium and trustworthy as the service." },
      { title: "Authority to earn", body: "Expertise that existed offline needed to be visible online." },
    ],
  },
  objectives: ["Elevate the brand", "Boost search visibility", "Generate qualified leads"],
  approach: {
    eyebrow: "How we did it",
    title: ["Five parts.", "One growth system."],
    lead: "An integrated strategy: every channel built to support the others, all leading back to a website designed to convert.",
    steps: [
      { tag: "SEO", title: "SEO enhancements", body: "Better keyword targeting, technical fixes and content optimisation." },
      { tag: "Content", title: "Blogs & case studies", body: "Regular publishing that builds authority and relevance with buyers." },
      { tag: "Social", title: "Social & video", body: "Client wins, property tips and video that put the team's expertise on show." },
      { tag: "Paid", title: "Meta & Google ads", body: "Campaigns aimed at high-intent home buyers and investors." },
      { tag: "Website", title: "UX improvements", body: "A clearer flow and structure for a better experience and more conversions." },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["More visible.", "More trusted."],
    lead: "Paid and organic channels now work together to bring in quality leads, consistently.",
    metrics: [
      { k: "Monthly website visits", before: "69", after: "400+" },
      { k: "Ranking keywords", before: "<20", after: "200+" },
    ],
    outcomes: [
      "Higher domain authority and organic visibility",
      "Videos and thought leadership that grew reach and trust",
      "Consistent, quality leads from paid and organic channels",
      "A faster, clearer website that converts better",
    ],
  },
  pillars: [
    { key: "SEO", room: "Foundations", title: "SEO enhancements", body: "Keyword targeting, technical fixes and content optimisation, so buyers can find Hills & Shores when they search." },
    { key: "Content", room: "Library", title: "Blogs & case studies", body: "Regular articles and client stories that build authority and answer buyers' questions." },
    { key: "Social", room: "Living room", title: "Social & video", body: "Client wins, property tips and video: the team's expertise, where buyers spend their time." },
    { key: "Paid", room: "Front door", title: "Meta & Google ads", body: "Targeted campaigns that put the agency in front of high-intent buyers and investors." },
    { key: "Website", room: "Hallway", title: "UX improvements", body: "A clearer path from first visit to enquiry, with better structure and content." },
  ],
  quote: {
    before: "Meriity has expertly managed Hills & Shores – Property Buyers' social media, SEO, and website, ",
    highlight: "boosting our online presence and business growth.",
    after: " Their proactive, data-driven strategies and tailored solutions make them a highly recommended digital partner!",
    name: "Arnab Nandi",
    role: "Founder & Director, Hills & Shores",
    photo: "/clients/arnab-nandi.jpg",
  },
  industry: { label: "Marketing for professional services", href: "/industries/professional-services" },
};

/* ---------------------------------------------------------------- MAGIC FRAMES */
export const magicFrames: CaseStudy & {
  motto: string;
  sprint: { when: string; title: string; body: string }[];
  funnel: { v: string; k: string; w: number }[];
  targeting: { ring: string; items: string[] }[];
} = {
  slug: "magic-frames",
  client: "Magic Frames",
  title: "Professional photography & videography",
  sector: "Photography & events",
  location: "Chelsea, Melbourne",
  year: "2024–25",
  services: ["Brand positioning", "Meta Ads", "Google"],
  filters: ["Brand", "Paid media"],
  problem: "Lead generation",
  meta: {
    title: "Magic Frames Case Study: 250+ Leads from One Campaign | Meriity",
    description:
      "How Meriity helped start-up studio Magic Frames generate 250+ quality leads from one Christmas campaign, with 100+ in the first two weeks.",
  },
  hero: {
    title: ["A new studio.", "A full festive calendar."],
    lead:
      "Magic Frames came to us as a start-up, weeks before Christmas, needing bookings fast. A rapid positioning sprint and one sharply targeted campaign brought in 250+ quality leads.",
    image: "/case-studies/magic-frames-hero.jpg",
    imageAlt: "A videographer working in a studio",
    imageKind: "photo",
    chips: [
      { v: "250+", k: "Quality leads" },
      { v: "100+", k: "in the first 2 weeks" },
    ],
  },
  headline: { v: "250+", k: "leads from one campaign" },
  dossier: [
    { k: "Client", v: "Magic Frames Australia" },
    { k: "Industry", v: "Photography, video & events" },
    { k: "Location", v: "Chelsea, Melbourne" },
    { k: "Started", v: "November 2024" },
    { k: "Services", v: "Positioning · Meta & Google" },
  ],
  about:
    "Magic Frames is a premium photography and videography studio with its own function centre, covering weddings, portraits, branding and events. Its philosophy: Create. Capture. Celebrate.",
  challenge: {
    eyebrow: "The brief",
    title: ["A start-up.", "No time to warm up."],
    lead: "Engaged in November 2024, just before the festive season, Magic Frames needed results almost immediately.",
    items: [
      { title: "Build brand visibility", body: "Become known on social media, starting from scratch." },
      { title: "Fill bookings fast", body: "Generate high-quality leads quickly, before the season passed." },
      { title: "Find a growth partner", body: "Someone to guide marketing, not just run ads." },
      { title: "Little time to set up", body: "Strong results, with weeks rather than months to get there." },
    ],
  },
  objectives: ["Brand awareness on social media", "Fast, high-quality leads to fill bookings"],
  approach: {
    eyebrow: "How we did it",
    title: ["Position fast.", "Launch sharp."],
    lead: "A focused sprint: understand the brand, shape the creative together, then put one offer in front of exactly the right local audience.",
    steps: [
      { tag: "Within weeks", title: "Rapid positioning analysis", body: "What makes the studio different, and who it is for." },
      { tag: "Together", title: "Creative concepting", body: "Ideas developed with the Magic Frames team, true to the brand." },
      { tag: "Launch", title: "Christmas Mini Sessions on Meta", body: "One clear, seasonal offer with a targeted Meta Ads campaign." },
      { tag: "Targeting", title: "Hyper-local audiences", body: "Demographic, behavioural and interest targeting across Meta and Google." },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["One campaign.", "250+ Quality leads."],
    lead: "Results reported from the first month, with more than 100 leads arriving in the first two weeks.",
    metrics: [
      { k: "Quality leads", after: "250+", note: "Christmas campaign" },
      { k: "Leads in the first two weeks", after: "100+" },
      { k: "Impressions on Meta", after: "130,000+" },
      { k: "Unique accounts reached", after: "75,000+" },
    ],
    outcomes: ["High engagement, click-through and conversion rates", "A stronger brand presence in the local market"],
  },
  motto: "Create. Capture. Celebrate.",
  sprint: [
    { when: "November 2024", title: "Engaged", body: "Weeks before the festive season." },
    { when: "Within weeks", title: "Positioning & creative", body: "Brand analysis and concepts, with the studio's team." },
    { when: "Launch", title: "Christmas Mini Sessions", body: "Targeted Meta Ads campaign goes live." },
    { when: "First 2 weeks", title: "100+ leads", body: "Enquiries arrive almost immediately." },
    { when: "Campaign", title: "250+ Quality leads", body: "And a stronger local brand." },
  ],
  funnel: [
    { v: "130,000+", k: "Impressions on Meta", w: 100 },
    { v: "75,000+", k: "Unique accounts reached", w: 72 },
    { v: "250+", k: "Quality leads", w: 34 },
  ],
  targeting: [
    { ring: "Hyper-local", items: ["Around the studio"] },
    { ring: "Demographic", items: ["Who they are"] },
    { ring: "Behavioural", items: ["What they do"] },
    { ring: "Interest-based", items: ["What they love"] },
  ],
  quote: {
    before: "As a start-up, our goal was to boost brand awareness and generate leads. ",
    highlight: "Meriity's expertise helped us achieve remarkable results with high-quality leads.",
    after: " Their adaptability and support make them a true growth partner!",
    name: "Deepak Prasanth",
    role: "Director, Magic Frames Australia",
    photo: "/clients/deepak-prasanth.jpg",
  },
  industry: { label: "Marketing for professional services", href: "/industries/professional-services" },
};

/** Index order (newest work first). */
export const caseStudies: CaseStudy[] = [vkLawyers, magicFrames, hillsAndShores, probizFinance];

/* ---------------------------------------------------------------- MIBIKE AUSTRALIA (28 Nov) */
// Built from the MiBike case on the e-commerce industry page (content/industries/ecommerce.ts → caseStudy, approach,
// segments, results). The client's HTML marks the four results "to be confirmed", so the page shows them with a
// "Results being finalised" note: set `resultsFinal: true` once they're signed off. No testimonial yet (none in the HTML).
export type MiBikeCase = Omit<CaseStudy, "quote"> & {
  resultsFinal: boolean;
  segments: { eyebrow: string; title: string[]; lead: string; items: { icon: string; label: string; title: string; body: string; says: string; channels: string[] }[] };
  chart: { title: string; label: string; from: string; to: string; months: string[]; values: number[] };
};

export const mibikeAustralia: MiBikeCase = {
  slug: "mibike-australia",
  client: "MiBike Australia",
  title: "Premium folding e-bikes",
  sector: "E-commerce",
  location: "Melbourne",
  year: "2025",
  services: ["Market research", "Segmentation", "Shopify", "Google Ads", "Meta Ads"],
  filters: ["Paid media", "Websites"],
  problem: "Profitable online sales",
  meta: {
    title: "MiBike Australia Case Study: Premium E-bikes Sold to the Right Riders | Meriity",
    description:
      "How Meriity used market research and segment-led Shopify, Google Ads and Meta Ads to bring MiBike's cost per click down and conversion up.",
  },
  resultsFinal: false,
  hero: {
    title: ["Premium folding e-bikes.", "Sold to the right riders."],
    lead: "MiBike is a Melbourne-based online retailer of premium folding e-bikes and the Australian distributor of the ADO range, with models from around $3,000 to $4,000. Meriity manages their Shopify store, Google Ads and Meta Ads, built on market research into who really buys a premium folding e-bike.",
    image: "/industries/mibike-site.jpg",
    imageAlt: "MiBike Australia website home page",
    imageKind: "site",
    chips: [
      { v: "−44%", k: "cost per click" },
      { v: "4.8×", k: "return on ad spend" },
    ],
  },
  headline: { v: "4.8×", k: "return on ad spend" },
  dossier: [
    { k: "Client", v: "MiBike Australia" },
    { k: "Industry", v: "E-commerce · premium e-bikes" },
    { k: "Location", v: "Melbourne" },
    { k: "Channels", v: "Shopify · Google Ads · Meta Ads" },
    { k: "Status", v: "Results being finalised" },
  ],
  about:
    "MiBike is a Melbourne-based online retailer of premium folding e-bikes and the Australian distributor of the ADO range, with models from around $3,000 to $4,000.",
  challenge: {
    eyebrow: "The challenge",
    title: ["A premium product,", "advertised like a commodity."],
    lead: "At $3,000 or more, a folding e-bike is a considered purchase. The store, the ads and the tracking were not working as one.",
    items: [
      { title: "Broad ads", body: "Ads were reaching anyone interested in bikes, not the people likely to buy a premium folding e-bike." },
      { title: "Climbing costs", body: "Cost per click was climbing." },
      { title: "Visitors leaving", body: "Visitors were leaving without buying." },
    ],
  },
  objectives: ["Cheaper clicks", "Better buyers", "Store, ads and tracking working as one"],
  approach: {
    eyebrow: "How we did it",
    title: ["Research first.", "Then build and scale."],
    lead: "Market research decided who to target and what to say; the store, tracking and campaigns were built around it.",
    steps: [
      { tag: "01 · Diagnose", title: "Market research", body: "Customer reviews, search demand, competitor pricing and buyer motivations analysed to find who actually buys." },
      { tag: "02 · Design", title: "Segments and messages", body: "Three priority customer segments, each with its own message, product focus and channel." },
      { tag: "03 · Build", title: "Store, tracking and campaigns", body: "Shopify product pages and checkout improved, conversion tracking fixed, segment-led Google and Meta campaigns launched." },
      { tag: "04 · Scale", title: "Budget to the winners", body: "Spend moved to the best segments and products, with new creative tested every fortnight." },
    ],
  },
  segments: {
    eyebrow: "The insight",
    title: ["Three riders.", "Three different reasons to buy."],
    lead: "Research showed MiBike's best customers weren't \"cyclists\". They were people solving a specific problem, and each needed a different message.",
    items: [
      {
        icon: '<rect height="18" rx="2" width="16" x="4" y="3"></rect><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"></path>',
        label: "Segment 01",
        title: "Urban commuters",
        body: "Apartment living, train plus ride, nowhere to store a full-size bike.",
        says: "Folds in seconds. Fits under your desk.",
        channels: ["Google Search", "Meta"],
      },
      {
        icon: '<rect height="10" rx="2" width="15" x="2" y="7"></rect><path d="M17 11h3l2 3v3h-5M6 17v2M13 17v2"></path>',
        label: "Segment 02",
        title: "Caravan & motorhome travellers",
        body: "Want to explore beyond the campsite, with a bike that packs away easily.",
        says: "Explore further from camp.",
        channels: ["Meta", "YouTube"],
      },
      {
        icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"></path><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"></path>',
        label: "Segment 03",
        title: "Premium performance seekers",
        body: "Compare specs, value light weight and quality, ready to pay for carbon.",
        says: "Feather-light carbon. Serious range.",
        channels: ["Google Shopping", "Search"],
      },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["Cheaper clicks.", "Better buyers."],
    lead: "Targeting the right segments with the right message brought costs down and conversion up at the same time.",
    metrics: [
      { k: "Average cost per click", before: "$1.92", after: "$1.08", note: "44% lower" },
      { k: "Return on ad spend", before: "2.4×", after: "4.8×" },
      { k: "Store conversion rate", before: "0.9%", after: "1.9%" },
      { k: "Online revenue", after: "+72%", note: "in six months" },
    ],
    outcomes: ["Ads reaching the riders most likely to buy", "A store, ads and tracking working as one", "Budget moved to the best segments and products"],
  },
  chart: {
    title: "Average cost per click",
    label: "Cost per click falling from $1.92 to $1.08 over six months",
    from: "$1.92",
    to: "$1.08",
    months: ["Month 1", "2", "3", "4", "5", "6"],
    // From the e-commerce page's chart (points plotted between $2.00 and $1.00).
    values: [1.95, 1.77, 1.54, 1.36, 1.2, 1.11],
  },
  site: { label: "mibike.net", href: "https://mibike.net/" },
  industry: { label: "Marketing for e-commerce brands", href: "/industries/ecommerce" },
};

/** Every case study page, in "next case" order. MiBike has a page but isn't in the index grid yet (it shows as the
 *  "In progress" card there) until its results are final and it has a client quote. */
export const caseRoutes: (CaseStudy | MiBikeCase)[] = [...caseStudies, mibikeAustralia];

/** /case-studies page copy. */
export const caseIndex = {
  meta: {
    title: "Case Studies: Real Results from Meriity Clients | Meriity",
    description: "Proven growth for law firms, finance, property and creative businesses: search, social, paid media and websites, measured on real results.",
  },
  kicker: "Case studies",
  title: ["Real businesses.", "Measurable growth."],
  intro:
    "Every result below belongs to a business owner who trusted us with their growth. Here's what we found, what we did, and what changed.",
  filterLabel: "Filter by service",
  // latest: { ..., href: "/industries/ecommerce#case", ... }  (before MiBike had its own page, 28 Nov)
  latest: { badge: "In progress", name: "MiBike Australia", desc: "Premium e-bikes: Shopify, Google and Meta Ads, run as one system.", href: "/case-studies/mibike-australia", cta: "See the early results" },
  voices: { kicker: "In their words", title: ["The people behind", "the numbers."] },
  approach: {
    kicker: "What every case has in common",
    title: ["Different industries.", "The same discipline."],
    items: [
      { n: "01", title: "Research first", body: "We find who really buys, and why, before any money is spent." },
      { n: "02", title: "One connected system", body: "Search, social, paid and the website work together, not as separate jobs." },
      { n: "03", title: "Measured on business results", body: "Traffic, rankings and leads, reported honestly and reviewed every month." },
    ],
  },
};
