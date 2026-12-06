// All home page copy, sourced from the client PDF "Meriity home page (desktop)".
// Items marked `placeholder: true` are awaiting real client material — never invent them.

export const nav = {
  services: [
    { title: "Fractional CMO", desc: "Senior marketing leadership, without the full-time hire.", href: "/fractional-cmo" },
    { title: "Brand Strategy", desc: "A sharper position, so you're chosen on value.", href: "/brand-strategy" },
    // { title: "Growth Marketing", desc: "Search, AI visibility, content and media as one.", href: "/growth-marketing" },
    { title: "Growth Marketing", desc: "SEO, AI search, performance marketing and e-commerce.", href: "/growth-marketing" },
    { title: "CRM & AI Automation", desc: "Systems that turn interest into revenue.", href: "/crm-ai-automation" },
    { title: "Growth Foundations", desc: "Data, tracking and ownership, set up properly.", href: "/growth-foundations", badge: "Start here" },
    // { title: "The Meriity Growth Framework", desc: "How every engagement works.", href: "#framework" },
    { title: "The Meriity Growth Framework", desc: "How every engagement works.", href: "/growth-framework" },
  ],
  industries: [
    { title: "Law Firms", desc: "Become the firm clients trust before the first consultation.", href: "/industries/law-firms" },
    { title: "Healthcare & Clinics", desc: "Earn patient confidence before the first appointment.", href: "/industries/healthcare" },
    { title: "Accounting & Tax Firms", desc: "Stand apart in a referral-led market.", href: "/industries/accounting" },
    { title: "Finance & Wealth Management", desc: "Build the credibility big decisions demand.", href: "/industries/financial-services" },
    { title: "Professional Services", desc: "Turn expertise into a recognised brand.", href: "/industries/professional-services" },
    { title: "E-commerce Brands", desc: "Scale revenue with a brand customers return to.", href: "/industries/ecommerce" },
    { title: "All industries →", desc: "See every industry we work with.", href: "/industries" },
  ],
  // Plain links before the client's menu update; Case Studies, Insights and About Us are now dropdowns (below).
  links: [
    // was: { label: "Case Studies", href: "#results" },  (old site, before /case-studies existed)
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "About Us", href: "/about" },
  ],
};

// Header dropdowns added in the client's updated meriity-homepage.html (menu update).
// Where the page the client links to isn't built yet, the link points at the nearest page we have;
// the client's intended address is noted beside it.
export const navCases = {
  heading: "Featured results",
  featured: [
    // was: { sector: "Legal", name: "VK Lawyers", image: "/results/vk-lawyers.jpg", stat: "5×", label: "organic traffic", href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/" },  (old site, before /case-studies existed)
    { sector: "Legal", name: "VK Lawyers", image: "/results/vk-lawyers.jpg", stat: "5×", label: "organic traffic", href: "/case-studies/vk-lawyers" },
    // was: { sector: "Finance", name: "Probiz Finance", image: "/results/probiz-finance.jpg", stat: "300+", label: "daily website visits", href: "https://www.probizfinance.com.au" },  (old site, before /case-studies existed)
    // was: { sector: "Finance", name: "Probiz Finance", image: "/results/probiz-finance.jpg", stat: "300+", label: "daily website visits", href: "/case-studies/probiz-finance" },  (renamed 28 Nov so browsers and the CDN load the correct Probiz screenshot, not an old cached one)
    { sector: "Finance", name: "Probiz Finance", image: "/results/probiz-finance-site.jpg", stat: "300+", label: "daily website visits", href: "/case-studies/probiz-finance" },
    // was: { sector: "Property", name: "Hills & Shores", image: "/results/hills-and-shores.jpg", stat: "400+", label: "monthly website visits", href: "https://www.meriity.com/case-study/property-buyers-agents/" },  (old site, before /case-studies existed)
    { sector: "Property", name: "Hills & Shores", image: "/results/hills-and-shores.jpg", stat: "400+", label: "monthly website visits", href: "/case-studies/hills-and-shores" },
    // was: { sector: "Events", name: "Magic Frames", image: "/results/magic-frames.jpg", stat: "250+", label: "leads from one campaign", href: "https://www.meriity.com/case-study/professional-photography-videography/" },  (old site, before /case-studies existed)
    { sector: "Events", name: "Magic Frames", image: "/results/magic-frames.jpg", stat: "250+", label: "leads from one campaign", href: "/case-studies/magic-frames" },
  ],
  // latest: { ..., href: "/industries/ecommerce#case" },  (before MiBike had its own page, 28 Nov)
  latest: { badge: "New", name: "MiBike Australia", desc: "Premium e-bikes: Shopify, Google and Meta Ads", href: "/case-studies/mibike-australia" },
  // was: all: { label: "All case studies →", href: "#results" }, // client: /case-studies  (old site, before /case-studies existed)
  all: { label: "All case studies →", href: "/case-studies" },
  byIndustry: [
    { label: "Legal", href: "/industries/law-firms" },
    { label: "Finance", href: "/industries/financial-services" },
    { label: "Professional", href: "/industries/professional-services" },
    { label: "E-commerce", href: "/industries/ecommerce" },
  ],
};

export const navInsights = {
  topics: [
    { title: "Growth Strategy", desc: "Plans, frameworks and fractional CMO thinking.", href: "/insights/growth-strategy" }, // was "/insights" until the topic hub existed (28 Nov)
    { title: "AI Search & SEO", desc: "Being found on Google and in AI answers.", href: "/insights/ai-search-seo" }, // was "/insights" until the topic hub existed (28 Nov)
    { title: "Brand & Positioning", desc: "How to be chosen on value, not price.", href: "/insights/brand-positioning" }, // was "/insights" until the topic hub existed (28 Nov)
    { title: "CRM & AI Automation", desc: "Systems, AI and productivity.", href: "/insights/crm-automation" }, // was "/insights" until the topic hub existed (28 Nov)
    { title: "Industry Insights", desc: "Legal, health, finance and more.", href: "/insights/industry" }, // was "/insights" until the topic hub existed (28 Nov)
  ],
  resources: [
    { title: "Growth Score", desc: "A free two-minute growth check.", href: "#trust-check" }, // client: /#score
    // { title: "Guides & Playbooks", desc: "Practical downloads for growing businesses.", href: "/insights" }, // client: /insights/guides
    // { title: "Growth Notes", desc: "Our monthly newsletter. No fluff.", href: "/insights" }, // client: /insights#newsletter
    { title: "Guides & Playbooks", desc: "Practical downloads for growing businesses.", href: "/insights/guides" }, // page added 28 Nov
    { title: "Growth Notes", desc: "Our monthly newsletter. No fluff.", href: "/insights/growth-notes" }, // page added 28 Nov
  ],
  featuredLabel: "Latest insight", // the card shows the newest article from content/insights.ts
  all: { label: "All insights →", href: "/insights" },
  note: "New articles every month",
};

// Header label: the updated HTML shortens "About Us" to "About".
export const navAboutLabel = "About";

// Products dropdown (updated meriity-homepage.html).
export const navProducts = {
  heading: "Partner products",
  items: [
    {
      title: "OpsNav",
      mark: "ON",
      // OpsNav's own logo (client-supplied /brand/opsnav-logo.png): the icon for the dropdown, the full logo for the menu.
      logo: "/brand/opsnav-mark.png",
      wordmark: "/brand/opsnav-logo-sm.png",
      kind: "Partner product · CRM & Workflow Automation",
      short: "Run the work behind the sale: tasks, approvals, handovers and delivery.",
      desc: "CRM & Workflow Automation. Run the work behind the sale: tasks, approvals, handovers and delivery.",
      href: "https://www.opsnav.com",
    },
  ],
  note: "Purpose-built platforms, implemented and supported by Meriity. More coming soon.",
};

// My Marketing Circle: Meriity's community (Community dropdown, the #community section and the footer).
export const mmc = {
  name: "My Marketing Circle",
  href: "https://www.mymarketingcircle.com/",
  youtube: "https://www.youtube.com/@MyMarketingCircle",
  logo: "/community/mmc-logo.jpg", // from the client's HTML
};

// Community dropdown.
export const navCommunity = {
  items: [
    { title: "My Marketing Circle", desc: "A community for smarter marketing. Connect. Learn. Collaborate. Grow.", href: mmc.href, logo: true },
    { title: "The MMC Podcast", desc: "Conversations on brand, strategy and growth.", href: "#community" },
    { title: "Events & workshops", desc: "Fireside chats, masterclasses and marketing clinics.", href: mmc.href },
  ],
  note: "A social impact initiative from Meriity.",
};

// Before the client's 28 Nov menu update (Our Culture added, new descriptions):
// export const navAbout = [
//   { title: "About Meriity", desc: "Our story, vision and how we work.", href: "/about" },
//   // { title: "Our Approach", desc: "The Meriity Growth Framework.", href: "#framework" }, // client: /growth-framework
//   { title: "Our Approach", desc: "The Meriity Growth Framework.", href: "/growth-framework" },
//   { title: "Partner Products", desc: "Purpose-built platforms, starting with OpsNav.", href: "/crm-ai-automation#ops-title" },
//   { title: "Careers", desc: "Join a team built on process and craft.", href: "/careers" },
//   { title: "Contact →", desc: "Carlton, Melbourne · 03 9111 5776", href: "#contact", rule: true }, // client: /contact
// ];
export const navAbout = [
  { title: "About Meriity", desc: "Who we are, what we stand for and why trust matters.", href: "/about" },
  { title: "Our Culture", desc: "The Meriity Way. Great people, great work.", href: "/culture" },
  { title: "Our Approach", desc: "Our Growth Framework, from discovery to scale.", href: "/growth-framework" },
  { title: "Partner Products", desc: "Innovative platforms that solve real business problems.", href: "/crm-ai-automation#ops-title" },
  { title: "Careers", desc: "Do the best work of your career. See open roles.", href: "/careers" },
  { title: "Contact →", desc: "Melbourne · 03 9111 5776 · info@meriity.com", href: "#contact", rule: true }, // client: /contact
];

// Full-screen menu: one word per link, matching meriity-homepage.html
export const menu = [
  // { label: "Services", href: "#services" },  (home Services section is switched off)
  { label: "Services", href: "/growth-framework" },
  { label: "Industries", href: "#industries" },
  // { label: "Growth Framework", href: "#framework" },
  { label: "Growth Framework", href: "/growth-framework" },
  // was: { label: "Case Studies", href: "#results" },  (old site, before /case-studies existed)
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "#contact" },
];

// Hamburger menu, "Explore" column and sign-off (Services and Industries come from nav above).
// Before the client's menu update:
// export const menuExplore = [
//   { label: "Growth Framework", href: "#framework" },
//   { label: "Growth Score", href: "#trust-check" },
//   { label: "Case Studies", href: "#results" },
//   { label: "Insights", href: "/insights" },
//   { label: "About Us", href: "/about" },
//   { label: "Careers", href: "/careers" },
// ];
// Updated HTML: Growth Score leaves this column (it stays under "Get in touch") and Contact is added.
export const menuExplore = [
  // { label: "Growth Framework", href: "#framework" },
  { label: "Growth Framework", href: "/growth-framework" },
  // was: { label: "Case Studies", href: "#results" },  (old site, before /case-studies existed)
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  // Added in the updated HTML:
  // Moved out of this list into the menu's own "Products & community" band (with their logos):
  // { label: "OpsNav ↗", href: "https://www.opsnav.com" },
  // { label: "My Marketing Circle ↗", href: "https://www.mymarketingcircle.com/" },
  { label: "Contact", href: "#contact" },
];
export const menuSignoff = { lead: "Trust,", accent: "at scale.", role: "Fractional CMO & Growth Partner" };
export const growthScore = { label: "Check Your Growth Score", href: "#trust-check" };

/** On pages other than home, in-page links ("#services") must point back to the home page. */
export const withBase = (base: string, href: string) => (base && href.startsWith("#") ? `${base}${href}` : href);

export const CTA = {
  trustCheck: { label: "Get my free Trust Check", href: "#contact" },
  growthCall: { label: "Book a Growth Call", href: "#contact" },
};

// Hero background video. Leave empty to use the live 3D chevron scene.
// Put files in frontend/public/video/ and set e.g. "/video/hero.mp4".
export const heroVideo = {
  mp4: "",
  webm: "",
  poster: "",
};

export const hero = {
  heading: "Fractional CMO & Growth Partner.",
  subheading: "Built for what's next.",
  support: "CMO-level strategy, brand, growth marketing and AI-powered systems, working as one, for less than the cost of a senior hire.",
  statement: "Melbourne growth partner. Strategy-first, senior-led.",
  lead: "If you sound like everyone else,",
  punch: ["you'll be priced like everyone", "else."],
  // Previous order, kept for reference:
  // { lead: "If you sound like everyone else,", ... }, { lead: "You're not losing on price.", ... }, ...
  // { lead: "Growth doesn't break businesses.", punch: ["Broken", "systems do."] },
  // Same order and wording as the HTML's rotating statements. punch = [plain, coral, optional plain suffix].
  statements: [
    { lead: "You're not losing on price.", punch: ["You're losing on", "trust."] },
    { lead: "You don't need another agency.", punch: ["You need a growth", "partner."] },
    { lead: "If you sound like everyone else,", punch: ["you'll be priced like everyone", "else."] },
    { lead: "More growth won't fix a weak foundation.", punch: ["It will", "expose it."] },
    { lead: "Growth doesn't break businesses.", punch: ["Broken", "systems", "do."] },
    { lead: "Your reputation is always selling.", punch: ["For you, or", "against you."] },
  ] as { lead: string; punch: string[] }[],
  body: "Every time someone searches for you, reads a review, scrolls your socials or lands on your website, they're deciding whether to trust you. Meriity makes sure every touchpoint tells the same consistent story, so your brand earns trust long before the first conversation.",
  assurances: [
    "Strategy-first, senior-led",
    "Google, Meta, Shopify & Salesforce certified",
    "Your contact is in Melbourne",
  ],
  ctas: [
    { label: "Book a Growth Call", href: "#contact", primary: true },
    { label: "Check Your Growth Score", href: "#framework", primary: false },
  ],
  services: [
    { label: "Fractional CMO", href: "/fractional-cmo" },
    // was "#services": that home section is switched off, so these go to their own pages.
    { label: "Brand Strategy", href: "/brand-strategy" },
    { label: "Growth Marketing", href: "/growth-marketing" },
    { label: "CRM & AI Automation", href: "/crm-ai-automation" },
  ],
};

export type Rating = 0 | 1 | 2; // needs work, patchy, strong

export const touchpoints = [
  { name: "Searched", check: "Google & AI search", question: "Can they find you on Google and in AI answers?", example: 0 as Rating },
  { name: "Reviewed", check: "Reviews", question: "Do your reviews reassure them?", example: 2 as Rating },
  { name: "Followed", check: "Social proof", question: "Do your socials look active and real?", example: 1 as Rating },
  { name: "Visited", check: "Website", question: "Does your website make enquiring easy?", example: 0 as Rating },
  { name: "Recognised", check: "Brand consistency", question: "Do you look and sound the same everywhere?", example: 1 as Rating },
];

// "Your Growth Score" section: six areas, rated Needs work / Patchy / Strong.
export const scoreSection = {
  kicker: "Your Growth Score",
  title: ["What's your growth", "score?"],
  // intro: "Rate the six things every growing business needs, from strategy to follow-up. Your score updates as you go.",
  intro: "Six questions, two minutes. Rate your business against six of the ten Growth Foundations, the essentials that decide whether your marketing compounds or leaks. Your score and your best place to start update as you go.",
  // Updated HTML: the six rows are now six of the ten Growth Foundations.
  areas: [
    { area: "Strategy", title: "Market Positioning", question: "Do you stand out, or compete on price?", example: 1 as Rating },
    { area: "Brand & Presence", title: "Search Visibility", question: "Can people find you on Google and in AI answers?", example: 0 as Rating },
    { area: "Brand & Presence", title: "Reputation Management", question: "Do your reviews and socials reassure people?", example: 2 as Rating },
    { area: "Data & Conversion", title: "Data & Analytics", question: "Do you know where your enquiries come from?", example: 1 as Rating },
    { area: "Data & Conversion", title: "Lead Management & CRM", question: "Is every lead followed up fast, every time?", example: 1 as Rating },
    { area: "Governance", title: "Marketing Governance", question: "Is there a clear plan, owner and budget tied to revenue?", example: 0 as Rating },
  ],
  /* Previous six areas:
  areas: [
    { area: "Strategy", title: "Marketing leadership", question: "Do you have a clear marketing plan tied to revenue?", example: 0 as Rating },
    { area: "Brand", title: "Positioning", question: "Do you stand out, or compete on price?", example: 1 as Rating },
    { area: "Visibility", title: "Google & AI search", question: "Can people find you on Google and in AI answers?", example: 0 as Rating },
    { area: "Reputation", title: "Reviews & social proof", question: "Do your reviews and socials reassure people?", example: 2 as Rating },
    { area: "Foundations", title: "Website & tracking", question: "Do you know where your enquiries come from?", example: 1 as Rating },
    { area: "Systems", title: "CRM & follow-up", question: "Is every lead followed up fast, every time?", example: 1 as Rating },
  ], */
  // The first band whose max is at or above the score wins.
  verdicts: [
    { max: 3, title: "Growth is leaking everywhere", body: "The foundations need work before more marketing will pay off." },
    { max: 6, title: "Losing clients before they call", body: "You're being found, but gaps are costing you enquiries." },
    { max: 8, title: "Strong, with gaps to close", body: "A few fixes and your marketing starts to compound." },
    { max: 10, title: "Ready to scale", body: "Your foundations are solid. Time to grow faster." },
  ],
  exampleNote: "Showing an example business. Rate your own on the left.",
  yourNote: "Your score, based on your answers.",
  cta: { label: "Get My Free Growth Assessment", href: "#contact" },
  // ctaNote: "We'll review all six areas properly and show you your top three fixes.",
  ctaNote: "We'll review all ten Growth Foundations properly and show you your top three fixes.",
  miniLabel: "Your score",
  more: { lead: "Want the full picture?", label: "Take the full 10-foundation check", href: "/growth-foundations#check" },
  startLabel: "Start with:",
  allStrong: { lead: "All six look strong. Next step:", bold: "scale what works." },
};

export const ratingLabels = ["Needs work", "Patchy", "Strong"] as const;

// "Trusted by" card, straight after the hero.
export const trustedBy = {
  title: "Trusted by",
  blurb: "Ambitious businesses across legal, finance, property and e-commerce.",
  partnersLabel: "Certified partner",
  partners: ["Google", "Meta", "Shopify", "Salesforce"],
  // Partner logos (official brand logos, from Wikimedia Commons), saved in /public/partners/.
  // h = display height in px, so the wordmarks look the same size (Salesforce's cloud is taller).
  // Swap these for the official partner badges from each partner portal if the client has them.
  partnerLogos: [
    { name: "Google", src: "/partners/google.svg", h: 26 },
    { name: "Meta", src: "/partners/meta.svg", h: 20 },
    { name: "Shopify", src: "/partners/shopify.svg", h: 28 },
    { name: "Salesforce", src: "/partners/salesforce.svg", h: 44 },
  ],
};
// "Our clients" section (updated HTML): its own section after Why, with a clients wall, one quote and the partners.
export const clientsSection = {
  kicker: "Our clients",
  title: ["Trusted by businesses", "where reputation matters."],
  lead: "Law firms, financial advisers, buyer's agents and e-commerce brands across Australia, growing with Meriity.",
  marks: ["VK", "HS", "PF", "WS", "MB", "SL", "IF", "MF"], // monograms, same order as clients below
  quote: {
    text: "Their strategic SEO approach improved our search rankings, engagement, and leads. Highly recommend Meriity for their expertise and transparency.",
    name: "Vinu Kumar",
    role: "Principal Solicitor, VK Lawyers",
    photo: "/clients/vinu-kumar.jpg",
    stat: "5×",
    statLabel: "organic traffic",
    // was: link: { label: "Read the case study", href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/" },  (old site, before /case-studies existed)
    link: { label: "Read the case study", href: "/case-studies/vk-lawyers" },
  },
};
// logo: the client's own mark for the navy clients wall, in full colour on a white tile (white/reversed versions
// sit beside them in public/clients/logos/ as <name>-white.png). Clients without one keep their monogram from clientsSection.marks.
export const clients: { name: string; sector: string; logo?: string }[] = [
  // { name: "VK Lawyers", sector: "Legal" },
  // { name: "Hills & Shores", sector: "Buyer's agency" },
  { name: "VK Lawyers", sector: "Legal", logo: "/clients/logos/vk-lawyers.png" },
  { name: "Hills & Shores", sector: "Buyer's agency", logo: "/clients/logos/hills-and-shores.png" },
  // { name: "Probiz Finance", sector: "Finance" },
  // { name: "WealthStreet Advisers", sector: "Financial advice" },
  // { name: "MiBike Australia", sector: "E-commerce" },
  // { name: "Shan Lawyers", sector: "Legal" },
  // 1 Dec: logos from the client's files (WealthStreet's symbol stacked over its name to fit the square tile;
  // Magic Frames redrawn as clean shapes from its 150px original, source in magic-frames.svg).
  { name: "Probiz Finance", sector: "Finance", logo: "/clients/logos/probiz-finance.png" },
  { name: "WealthStreet Advisers", sector: "Financial advice", logo: "/clients/logos/wealthstreet-advisers.png" },
  { name: "MiBike Australia", sector: "E-commerce", logo: "/clients/logos/mibike-australia.png" },
  { name: "Shan Lawyers", sector: "Legal", logo: "/clients/logos/shan-lawyers.png" },
  // { name: "Indi Finance", sector: "Finance" },
  { name: "Indi Finance", sector: "Finance", logo: "/clients/logos/indi-finance.png" },
  // { name: "Magic Frames", sector: "Photography & events" },
  { name: "Magic Frames", sector: "Photography & events", logo: "/clients/logos/magic-frames.png" },
];

export const shift = {
  title: ["Trust is decided", "before", "the first conversation."],
  body: [
    "People no longer start with a phone call. They search, they ask AI, they read your reviews, they scroll your socials and they judge your website in seconds. If one touchpoint feels thin, dated or says something different, they quietly choose someone else. You never even know they looked.",
    "That's the gap Meriity closes. We build your brand and foundations first, then grow your visibility on top of them, so every touchpoint looks, sounds and feels like the same trusted business.",
  ],
};

export const framework = {
  kicker: "The Meriity Growth Framework",
  title: ["Four stages.", "One direction."],
  intro: "Most agencies start with tactics. We start with the business: where growth will come from, what's holding it back, and what needs to be true before you invest.",
  stages: [
    // { name: "Diagnose", body: "We assess how your business is found, trusted and chosen, and where growth is leaking today." },
    { name: "Discover", body: "Your market, customers and goals, and how you're found, trusted and chosen. New or established, we start with the facts." },
    { name: "Design", body: "A growth strategy tied to revenue: positioning, priorities, investment and the numbers that matter." },
    { name: "Build", body: "The foundations that make growth repeatable: brand, website, data, CRM and automation." },
    { name: "Scale", body: "We execute, measure and refine every month, compounding what works and cutting what doesn't." },
  ],
};

// "Perspectives" films (updated HTML, #watch). The client hasn't supplied the YouTube IDs yet:
// set yt to a video ID (the part after watch?v=) and the film plays in place. Until then the player
// shows a short "coming soon" note instead of a broken embed.
export const perspectives = {
  kicker: "Perspectives",
  title: ["The thinking", "behind the growth."],
  lead: "Short films on our point of view, our method and the results our clients have seen. Select a film to watch.",
  films: [
    { title: "Why trust decides the sale", type: "Point of view", yt: "" },
    { title: "Inside the Meriity Growth Framework", type: "Our approach", yt: "" },
    { title: "Building visibility that compounds", type: "Client perspective", yt: "" },
    { title: "What a growth partnership looks like", type: "Working with Meriity", yt: "" },
  ],
  poster: "", // optional poster image for the player (1920 × 1080)
};

export const services = {
  title: ["Every part of your growth,", "under one roof."],
  items: [
    { name: "Search & AI Visibility", body: "SEO, Google Ads and AI search, so you're the answer when customers go looking." },
    { name: "Brand, Content & Social", body: "Positioning, messaging, content and social, so you look and sound the same everywhere." },
    { name: "Performance Marketing", body: "Meta and Google campaigns built to bring in enquiries and sales, not just clicks." },
    { name: "Websites & Digital Experience", body: "Fast, modern websites, plus ongoing Website Management with a Melbourne contact." },
    { name: "E-commerce Growth", body: "Shopify stores and marketplaces, with marketing measured in sales." },
    { name: "CRM, Automation & AI", body: "CRM, email and smart automation, so no enquiry ever goes cold." },
  ],
};

export const industries = {
  kicker: "Who we work with",
  // Only "trust" is in coral, as in the HTML.
  title: ["Built for businesses where", "trust", "decides the sale."],
  intro: "For businesses whose clients research, compare and verify before they commit.",
  allLink: { label: "See all industries", href: "/industries" },
  trustLabel: "Trust is won on",
  exploreLabel: "Explore",
  also: { lead: "Also working with", rest: "buyer's agents, property, photography & events and early-stage start-ups.", link: { label: "Talk to us about your industry", href: "#contact" } },
  // photo: free Pexels photos (Pexels licence: free for commercial use, no attribution needed), saved in
  // /public/industries/ at 400 × 400. Set photo: "" to bring back the placeholder. thumb is the image's alt text.
  // Sources: pexels.com/photo/7876191 (law), 6809656 (clinic), 8297220 (accounting), 8441861 (finance),
  // 4872027 (professional services), 7289732 (e-commerce).
  items: [
    { name: "Law Firms", body: "Become the firm clients trust before the first consultation.", href: "/industries/law-firms", wins: ["Search", "Reviews", "First consultation"], thumb: "Lawyer consulting a client", photo: "/industries/law-firms.jpg" },
    { name: "Healthcare & Clinics", body: "Earn patient confidence before the first appointment.", href: "/industries/healthcare", wins: ["Search", "Reviews", "Booking experience"], thumb: "Clinic reception desk", photo: "/industries/healthcare.jpg" },
    { name: "Accounting & Tax Firms", body: "Stand apart in a crowded, referral-led market.", href: "/industries/accounting", wins: ["Referrals", "Reputation", "Clear specialty"], thumb: "Accountant reviewing figures", photo: "/industries/accounting.jpg" },
    { name: "Finance & Wealth Management", body: "Build the credibility high-value decisions demand.", href: "/industries/financial-services", wins: ["Credibility", "Proof", "Compliance-safe content"], thumb: "Adviser meeting clients", photo: "/industries/financial-services.jpg" },
    { name: "Professional Services", body: "Turn expertise into a recognised, referable brand.", href: "/industries/professional-services", wins: ["Expertise", "Thought leadership", "Referrals"], thumb: "Consultant workshop", photo: "/industries/professional-services.jpg" },
    { name: "E-commerce Brands", body: "Scale revenue with a brand customers come back to.", href: "/industries/ecommerce", wins: ["Product pages", "Reviews", "Repeat purchase"], thumb: "Packing online orders", photo: "/industries/ecommerce.jpg" },
  ],
  more: { name: "More Industries", body: "See everyone we help", href: "/industries" },
};

// "Proof, not promises." (Results): stats, case studies and "In their words" testimonials,
// as in meriity-homepage.html.
export const proof = {
  kicker: "Results",
  title: ["Proof,", "not promises."],
  // was: allLink: { label: "All case studies", href: "https://www.meriity.com/case-study/" },  (old site, before /case-studies existed)
  allLink: { label: "All case studies", href: "/case-studies" },
  stats: [
    { value: 20, suffix: "+", body: "Years of enterprise leadership behind every growth plan." },
    { value: 10, suffix: "+", body: "Businesses in ongoing growth partnerships with Meriity." },
    { value: 6, suffix: "", body: "Specialist industries where trust decides the sale." },
    { value: 4, suffix: "", body: "Certified platform partnerships: Google, Meta, Shopify and Salesforce." },
  ],
  // shot: set an image path to replace the screenshot placeholder.
  // VK Lawyers, Probiz Finance and Hills & Shores: home-page screenshots of the live sites (1280×800 view, 16:10),
  // saved in /public/results/. Magic Frames: the case-study image from meriity.com. Client headshots in /public/clients/ are from meriity.com too.
  cases: [
    {
      tag: "Legal · Melbourne",
      name: "VK Lawyers",
      stat: "5×",
      statLabel: "Organic traffic since March 2024",
      metrics: ["10 → 224+ ranking keywords", "232 → 692+ monthly website visits"],
      services: ["SEO", "Content", "Authority building"],
      // was: href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/",  (old site, before /case-studies existed)
      href: "/case-studies/vk-lawyers",
      shotLabel: "VK Lawyers website home page",
      shot: "/results/vk-lawyers.jpg",
    },
    {
      tag: "Business finance · Melbourne",
      name: "Probiz Finance",
      stat: "300+",
      statLabel: "Daily website visits, up from 77",
      metrics: ["20 → 200+ ranking keywords", "Consistent, professional social presence"],
      services: ["SEO", "Content", "Social"],
      // was: href: "https://www.probizfinance.com.au",  (old site, before /case-studies existed)
      href: "/case-studies/probiz-finance",
      shotLabel: "Probiz Finance website home page", // screenshot of https://www.probizfinance.com.au
      // was: shot: "/results/probiz-finance.jpg",  (renamed 28 Nov so browsers and the CDN load the correct Probiz screenshot, not an old cached one)
      shot: "/results/probiz-finance-site.jpg",
    },
    {
      tag: "Buyer's agency · Sydney",
      name: "Hills & Shores",
      stat: "400+",
      statLabel: "Monthly website visits, up from 69",
      metrics: ["Fewer than 20 → 200+ ranking keywords", "Steady leads from paid and organic"],
      services: ["Brand", "SEO", "Social", "Paid media", "Website"],
      // was: href: "https://www.meriity.com/case-study/property-buyers-agents/",  (old site, before /case-studies existed)
      href: "/case-studies/hills-and-shores",
      shotLabel: "Hills & Shores website home page",
      shot: "/results/hills-and-shores.jpg",
    },
    {
      tag: "Photography & events · Melbourne",
      name: "Magic Frames",
      stat: "250+",
      statLabel: "Quality leads from one seasonal campaign",
      metrics: ["100+ leads in the first two weeks", "130,000+ impressions, 75,000+ people reached"],
      services: ["Brand positioning", "Meta & Google Ads"],
      // was: href: "https://www.meriity.com/case-study/professional-photography-videography/",  (old site, before /case-studies existed)
      href: "/case-studies/magic-frames",
      shotLabel: "Magic Frames: professional photography and videography",
      shot: "/results/magic-frames.jpg",
    },
  ],
  caseLinkLabel: "Read the case study",
  testimonials: {
    kicker: "In their words",
    // Intro column (updated HTML)
    title: ["What working with Meriity", "feels like."],
    intro: "Feedback from the founders and directors we work with, in their own words, and what we delivered for them.",
    cta: { label: "Become our next success story", href: "#contact" },
    caseLabel: "Read the case study",
    caseShort: "Case study",
    feature: {
      before: "Meriity has expertly managed Hills & Shores – Property Buyers' social media, SEO, and website, ",
      highlight: "boosting our online presence and business growth.",
      after: " Their proactive, data-driven strategies and tailored solutions make them a highly recommended digital partner!",
      name: "Arnab Nandi",
      role: "Founder & Director, Hills & Shores",
      photo: "/clients/arnab-nandi.jpg",
      photoLabel: "Arnab",
      // worked: ["Brand", "SEO", "Social", "Website"],
      worked: ["Brand", "SEO", "Social", "Paid media", "Website"],
      industry: "Buyer's agency · Sydney",
      // was: href: "https://www.meriity.com/case-study/property-buyers-agents/",  (old site, before /case-studies existed)
      href: "/case-studies/hills-and-shores",
    },
    minor: [
      {
        quote: "We partnered with Meriity to boost our online visibility, and the results have been outstanding! Their strategic SEO approach improved our search rankings, engagement, and leads. Highly recommend Meriity for their expertise and transparency!",
        name: "Vinu Kumar",
        role: "Principal Solicitor, VK Lawyers",
        photo: "/clients/vinu-kumar.jpg",
        industry: "Legal · Melbourne",
        services: ["SEO", "Content", "Authority building"],
        // was: href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/",  (old site, before /case-studies existed)
        href: "/case-studies/vk-lawyers",
      },
      {
        quote: "Their tailored strategies and dedicated service make them an exceptional digital growth partner.",
        name: "Pooja Choudhary",
        role: "Director, Probiz Finance",
        photo: "/clients/pooja-choudhary.jpg",
        industry: "Business finance · Melbourne",
        services: ["SEO", "Content", "Social"],
        // was: href: "https://www.probizfinance.com.au",  (old site, before /case-studies existed)
        href: "/case-studies/probiz-finance",
      },
      {
        quote: "As a start-up, our goal was to boost brand awareness and generate leads. Meriity's expertise helped us achieve remarkable results with high-quality leads. Their adaptability and support make them a true growth partner!",
        name: "Deepak Prasanth",
        role: "Director, Magic Frames Australia",
        photo: "/clients/deepak-prasanth.jpg",
        industry: "Photography & events · Melbourne",
        services: ["Brand positioning", "Meta & Google Ads"],
        // was: href: "https://www.meriity.com/case-study/professional-photography-videography/",  (old site, before /case-studies existed)
        href: "/case-studies/magic-frames",
      },
    ],
  },
};

// "A growth partner, not another vendor." (founder + differentiators), as in the HTML.
// Leadership section copy (updated HTML). The old founder paragraph below is kept for reference.
export const leadership = {
  kicker: "Our leadership",
  leadBold: "Boardroom experience, applied to growth.",
  lead: "Meriity is led by Melbourne Business School alumni with more than two decades of enterprise leadership across aviation, insurance and banking, in organisations where marketing is held to a commercial standard and answers to the board.",
  body: "We bring that same discipline to growing businesses: a clear commercial case before any spend, priorities set by return, and accountability for outcomes rather than activity. Senior counsel sets the direction. A specialist team delivers it, every month.",
  opsLabel: "How we operate",
};

export const partner = {
  title: ["A growth partner,", "not another vendor."],
  photoLabel: "Team or office, natural light",
  // Free Pexels photo 8133862 (Pexels licence, no credit needed): two professionals at a laptop by a big window,
  // natural light and warm wood, 4:5 crop. (Previously 12899193.)
  // Swap the file for the client's own team or office photo any time. Set photo: "" for the placeholder.
  photo: "/partner/team-office.jpg",
  founder: {
    before: "Meriity was founded by a ",
    bold: "Melbourne Business School alumnus",
    after: " with more than 20 years of enterprise leadership across aviation, insurance and banking. We bring that boardroom discipline to brand and marketing, backed by a specialist team that delivers every month.",
  },
  diffs: [
    // { title: "Strategy before spend", body: "Every engagement starts with diagnosis and a plan, not a media budget." },
    { title: "Strategy before spend", body: "Every engagement starts with discovery and a plan, not a media budget." },
    { title: "One accountable partner", body: "A senior point of contact who knows your business, not a ticket queue." },
    { title: "Certified expertise", body: "Certified partners of Google, Meta, Shopify and Salesforce." },
    { title: "Clarity, not jargon", body: "Reporting in plain English, measured against revenue, not vanity metrics." },
  ],
};

// "My Marketing Circle" community section (#community), from the updated HTML.
// Podcast video IDs aren't supplied yet: set yt to a YouTube video ID and it plays in place.
export const community = {
  tag: "Community · A social impact initiative from Meriity",
  title: ["My Marketing Circle.", "A community for smarter marketing."],
  lead: "A community where business owners, and people starting one, come together to learn smarter marketing, build stronger connections and create real growth opportunities. It covers the full picture: brand, positioning, strategy, content and trends, with original thinking over generic tips.",
  pillars: ["Connect.", "Learn.", "Collaborate.", "Grow."],
  formats: ["Podcast", "Networking events", "Fireside chats", "Workshops", "Masterclasses", "Business spotlights", "Marketing clinics", "The community"],
  join: { label: "Join the Circle", href: mmc.href },
  watch: { label: "Watch the podcast", href: mmc.youtube },
  // featured: { title: "My Marketing Circle Podcast", label: "Podcast", yt: "", poster: "" },
  // episodes: [ three "Episode title to come" placeholders, as in the HTML ],
  // The HTML only had placeholder video IDs, so these are the real episodes from the channel
  // (youtube.com/@MyMarketingCircle), in ascending order (Episode 1 first, as asked 1 Dec). The first one opens
  // in the big player; picking another episode plays it there. Thumbnails come from YouTube (i.ytimg.com).
  featured: { title: "My Marketing Circle Podcast", label: "Podcast" },
  // Before (newest first, Episode 4 in the big player):
  // episodes: [
  //   { label: "Episode 4", title: "SEO Isn't Dead, It's Evolved: AI & Organic Growth", guest: "Deepesh Edappara", yt: "Da5D0pCXU5E" },
  //   { label: "Episode 3", title: "How Networking Can Generate Leads", guest: "Rhys Bain, STM Window Cleaning", yt: "5XAGRcYY0W0" },
  //   { label: "Episode 2", title: "How Social Media Builds Trust Before a Client Meeting", guest: "Mina Baselyous", yt: "Teyv9fKhem0" },
  //   { label: "Episode 1", title: "What Networking Does to a Personal Brand", guest: "Vinu Kumar, VK Lawyers", yt: "nXjr0rWVALE" },
  // ],
  episodes: [
    { label: "Episode 1", title: "What Networking Does to a Personal Brand", guest: "Vinu Kumar, VK Lawyers", yt: "nXjr0rWVALE" },
    { label: "Episode 2", title: "How Social Media Builds Trust Before a Client Meeting", guest: "Mina Baselyous", yt: "Teyv9fKhem0" },
    { label: "Episode 3", title: "How Networking Can Generate Leads", guest: "Rhys Bain, STM Window Cleaning", yt: "5XAGRcYY0W0" },
    { label: "Episode 4", title: "SEO Isn't Dead, It's Evolved: AI & Organic Growth", guest: "Deepesh Edappara", yt: "Da5D0pCXU5E" },
  ],
  note: "My Marketing Circle Podcast, produced with Baker Films. New episodes on YouTube.",
};

export const faq = {
  kicker: "FAQ",
  title: "Questions we get asked.",
  intro: "Straight answers on how Meriity works, how we measure success and when to expect results.",
  cta: {
    kicker: "Still have a question?",
    text: "Talk it through with a senior consultant. No pitch, just a clear view of where to start.",
    button: { label: "Book a Growth Call", href: "#contact" },
    callLead: "or call",
  },
  items: [
    { q: "What does a growth partner do?", a: "A typical agency delivers the service you buy. A growth partner starts with your business goals, fixes what's holding growth back, and stays accountable for results across strategy, brand, marketing and systems." },
    { q: "What is a fractional CMO?", a: "A fractional CMO is a senior marketing leader who works with you part-time. You get strategy, priorities and leadership without the cost of a full-time executive." },
    // In the HTML's FAQ (third question):
    { q: "How is Meriity different from a digital marketing agency?", a: "A digital marketing agency usually runs channels. Meriity is a fractional CMO and growth partner: we set the marketing strategy first, then lead brand, growth marketing and CRM & AI automation as one plan, measured on revenue." },
    { q: "Do I need all four services?", a: "No. Every engagement starts with a Growth Assessment, and we recommend only what will move your business forward. Many clients start with one area and expand as they grow." },
    { q: "How do you measure success?", a: "Against business outcomes: qualified enquiries, conversion and revenue. We agree the measures up front and report on them every month." },
    { q: "What is AI search, or AEO?", a: "Answer engine optimisation makes sure tools like ChatGPT and Google's AI answers find, trust and recommend your business. It builds on SEO with clear answers, consistent business details and strong reviews." },
    { q: "How soon will I see results?", a: "Ads and automation can show results within weeks. SEO builds over months. We set expectations up front and report against them every month." },
  ],
};

export const results = {
  title: ["Proof,", "not promises."],
  items: [
    { sector: "Legal services", client: "VK Lawyers", result: "[Key result]", summary: "[One line on what we did, e.g. SEO, website and social]", placeholder: true },
    { sector: "Property buyers' agents", client: "Hills and Shores", result: "[Key result]", summary: "[One line on what we did]", placeholder: true },
    { sector: "Business finance", client: "Probiz Finance", result: "[Key result]", summary: "[One line on what we did]", placeholder: true },
    { sector: "Wealth advisory", client: "WealthStreet Advisers", result: "[Key result]", summary: "[One line on what we did]", placeholder: true },
  ],
};

// Real testimonials, from meriity.com.
export const testimonials = {
  title: "What our clients are saying",
  items: [
    {
      quote:
        "We partnered with Meriity to boost our online visibility, and the results have been outstanding! Their strategic SEO approach improved our search rankings, engagement, and leads. Highly recommend Meriity for their expertise and transparency!",
      name: "Vinu Kumar",
      role: "Principal Solicitor / Director, VK Lawyers",
    },
    {
      quote:
        "Meriity has expertly managed Hills & Shores – Property Buyers' social media, SEO, and website, boosting our online presence and business growth. Their proactive, data-driven strategies and tailored solutions make them a highly recommended digital partner!",
      name: "Arnab Nandi",
      role: "Founder & Director, Hills and Shores",
    },
    {
      quote:
        "For two years, Meriity has expertly managed Probiz Finance's SEO and social media, boosting visibility, traffic, and lead generation. Their tailored strategies and dedicated service make them an exceptional digital growth partner. Highly recommend!",
      name: "Pooja Choudhary",
      role: "Director, Probiz Finance",
    },
    {
      quote:
        "As a start-up, our goal was to boost brand awareness and generate leads. Meriity's expertise helped us achieve remarkable results with high-quality leads. Their adaptability and support make them a true growth partner!",
      name: "Deepak Prasanth",
      role: "Director, MagicFrames Australia",
    },
    {
      quote:
        "We engaged them to create a short promotional video, and the results were amazing. The team went above and beyond, listened to our suggestions, and delivered an awesome marketing video that truly captured our brand and the services we provide. Thanks again, Meriity!",
      name: "Mario Boudewyn",
      role: "Founder & Director, WealthStreet Advisers",
    },
  ],
};

// Headline metrics, from meriity.com.
export const metrics = [
  { value: 100, suffix: "%", label: "Client satisfaction" },
  { value: 2, suffix: "X", label: "Faster growth" },
  { value: 100, suffix: "%", label: "Client retention" },
  { value: 3, suffix: "X", label: "Conversion rates" },
];

export const why = {
  kicker: "Why Meriity",
  title: ["Most businesses don't need more marketing.", "They need it to work as one."],
  body: "Strategy in one place, execution in another, data in a third. Nothing connects, so nothing compounds. Meriity brings leadership, brand, marketing and systems under one plan, owned by one accountable partner.",
  pillars: [
    { step: "01 · Lead", name: "Fractional CMO", body: "Senior leadership that sets direction, priorities and investment, measured against revenue." },
    { step: "02 · Stand out", name: "Brand Strategy", body: "A sharper position and story, so you're chosen on value, not price." },
    { step: "03 · Attract", name: "Growth Marketing", body: "Demand that compounds: search, AI visibility, content and media working as one." },
    { step: "04 · Convert", name: "CRM & AI Automation", body: "Systems that turn interest into revenue, and clients into repeat business." },
  ],
  note: "Every engagement starts with the foundations: data, tracking and ownership in place before a dollar is invested in growth.",
  strip: { lead: "Trust,", accent: "at scale.", line: "Let's map your next stage of growth." },
};

// Previous contact copy, kept for reference:
// export const closing = {
//   title: ["See your business", "the way your customers do."],
//   body: "Get a free Trust Check. In one short report, we'll show you what customers find at every touchpoint, where your message breaks down, and what to fix first.",
// };
// Contact section copy, as in meriity-homepage.html.
export const closing = {
  title: ["See your business", "the way your next client does."],
  // body: "Start with a Growth Assessment. We'll show you where growth is leaking across strategy, brand, visibility and systems, and the three moves that matter most.",
  body: "Start with a Growth Assessment. We'll show you where growth will come from across strategy, brand, visibility and systems, what's holding it back, and the three moves that matter most.",
  formTitle: "Get My Free Growth Assessment",
  submit: "Get My Free Growth Assessment",
  marquee: ["Fractional CMO", "Brand Strategy", "Growth Marketing", "CRM & AI Automation"],
  marqueeLead: { lead: "Trust,", accent: "at scale." },
  fields: {
    name: { label: "Your name", placeholder: "Jane Smith" },
    email: { label: "Work email", placeholder: "jane@business.com" },
    company: { label: "Business name", placeholder: "Smith & Co" },
    phone: { label: "Phone (optional)", placeholder: "Best number to reach you" },
    message: { label: "Your website, and what you'd like help with", placeholder: "www.yourbusiness.com and a few words on your goals" },
  },
  visitCountry: "Australia",
};

// Footer content as in meriity-homepage.html (address, phone, email and socials below are shared with Contact).
export const footerHtml = {
  tag: { bold: "Fractional CMO & Growth Partner.", line: "Trust, at scale." },
  services: nav.services.slice(0, 5).map((s) => ({ label: s.title, href: s.href })),
  industries: nav.industries.slice(0, 6).map((s) => ({ label: s.title, href: s.href })),
  explore: [
    // { label: "Growth Framework", href: "#framework" },
    { label: "Growth Framework", href: "/growth-framework" },
    { label: "Growth Score", href: "#trust-check" },
    // was: { label: "Case Studies", href: "https://www.meriity.com/case-study/", external: true },  (old site, before /case-studies existed)
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "#contact" },
    // Added in the updated HTML:
    { label: "OpsNav ↗", href: "https://www.opsnav.com", external: true },
    { label: "My Marketing Circle ↗", href: "https://www.mymarketingcircle.com/", external: true },
  ],
  company: "Meriity Pty Ltd",
  // abn: "ABN [XX XXX XXX XXX]",
  abn: "ABN 31 656 811 933",
  abnHref: "https://abr.business.gov.au/ABN/View?abn=31656811933",
  // My Marketing Circle's YouTube channel, shown with the footer socials. (Before 1 Dec; the footer now shows
  // Meriity's own channel from footer.socials. The podcast links still go to My Marketing Circle's channel, mmc.youtube.)
  youtube: { label: "YouTube", href: "https://www.youtube.com/@MyMarketingCircle" },
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};

export const footer = {
  tagline: "Make trust visible.",
  blurb: "More than a marketing agency. A true growth partner.",
  address: ["Suite 100, 135 Cardigan Street", "Carlton VIC 3053"],
  phone: { label: "03 9111 5776", href: "tel:+61391115776" },
  email: { label: "info@meriity.com", href: "mailto:info@meriity.com" },
  socials: [
    // { label: "LinkedIn", href: "#" },
    // { label: "Instagram", href: "#" },
    // { label: "Facebook", href: "#" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/meriity/" },
    { label: "Instagram", href: "https://www.instagram.com/meriity_pty/" },
    { label: "Facebook", href: "https://www.facebook.com/share/1CRu95VMfh/" },
    // 1 Dec: Meriity's own YouTube channel, with the other socials (footer, menu and contact section).
    { label: "YouTube", href: "https://www.youtube.com/@meriity" },
  ],
};
