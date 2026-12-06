// Growth Foundations page: copy from the client's meriity-growth-foundations.html (26 Nov), built on the shared
// service-page design. No photos on this page: every visual is drawn (health check, towers, data trail, system map).

export const growthFoundations = {
  meta: {
    title: "Growth Foundations: Website, Tracking & CRM Set-up | Meriity",
    description:
      "Build it right, then build it bigger. A website that converts, tracking you can trust, a CRM that catches every lead and a presence that earns trust, all connected.",
  },
  hero: {
    // "Services" has no page yet, so it's plain text in the breadcrumb.
    crumbs: [{ label: "Home", href: "/" }, { label: "Services" }, { label: "Growth Foundations" }],
    eyebrow: "Growth Foundations",
    eyebrowTag: "Start here",
    title: ["Build it right.", "Then build it bigger."],
    lead: "Before you spend more on growth, make sure it has somewhere solid to land: a website that converts, tracking you can trust, a CRM that catches every lead, and a presence that earns trust on sight. All connected. All working together.",
    ctas: [
      { label: "Book a Foundations Check", href: "#contact" },
      // The HTML points at the home page's Growth Score section, which is #trust-check here.
      { label: "Check your Growth Score", href: "/#trust-check" },
    ],
    statement: ["You can't scale what", "you can't measure."],
    glanceTitle: "",
    glance: [] as { k: string; v: string }[],
  },
  check: {
    label: "Example foundations health check",
    title: "Foundations health check",
    tag: "Example",
    score: 9,
    // ok = the healthy state, bad = what it shows while "broken" at the start of each run.
    items: [
      { k: "Website speed & mobile", ok: "Fast", bad: "Slow on mobile" },
      { k: "Google Analytics 4", ok: "Connected", bad: "Missing" },
      { k: "Conversion tracking", ok: "Tracking", bad: "Not tracked" },
      { k: "Google Business Profile", ok: "Optimised", bad: "Incomplete" },
      { k: "Reviews & reputation", ok: "Growing", bad: "Only 4" },
      { k: "CRM & lead capture", ok: "Connected", bad: "Inbox only" },
      { k: "Search Console", ok: "Connected", bad: "Not set up" },
      { k: "Account ownership", ok: "In your name", bad: "Unclear" },
    ],
  },
  towers: {
    eyebrow: "Why foundations come first",
    title: ["Growth built on a shaky base", "doesn't last."],
    lead: "Ads, SEO and social all sit on top of your foundations. When the base is weak, more spend doesn't create more growth. It creates more waste.",
    top: [
      ["Google Ads", "Social media"],
      ["SEO", "Content", "Email"],
    ],
    shaky: {
      base: [
        { t: "Slow website", kind: "weak" },
        { t: "No tracking", kind: "miss" },
        { t: "No CRM", kind: "miss" },
        { t: "Few reviews", kind: "weak" },
      ],
      drips: [
        { t: "Lost leads", x: "18%", d: 0 },
        { t: "Wasted spend", x: "52%", d: 1.4 },
        { t: "No idea what works", x: "80%", d: 2.8 },
      ],
      title: "Shaky foundation",
      body: "More spend, more leaks. Leads go cold, budget is guessed, and nobody can say what's working.",
    },
    solid: {
      base: ["Fast website", "Tracking", "CRM", "Reviews"],
      title: "Solid foundation",
      body: "Every channel lands on a base that converts, captures and measures, so each dollar works harder and growth compounds.",
    },
  },
  layers: {
    eyebrow: "What a strong foundation includes",
    title: ["Six layers.", "Every one connected."],
    lead: "The essentials every growing business needs in place before scaling, checked, fixed and joined up by one team.",
    items: [
      { tag: "01 · Be found", title: "Search presence", items: ["Google Business Profile, fully optimised", "Local SEO and directory listings", "Search Console connected", "Visible in AI search answers"] },
      { tag: "02 · Be trusted", title: "Credibility", items: ["Consistent brand across every touchpoint", "Review generation and responses", "Social profiles that match", "Proof: case studies, credentials"] },
      { tag: "03 · Convert", title: "Website that works", items: ["Fast, mobile-first and secure", "Clear calls to action on every page", "Forms, booking and click-to-call", "Landing pages ready for campaigns"] },
      { tag: "04 · Measure", title: "Tracking you can trust", items: ["GA4 and Google Tag Manager", "Conversion and call tracking", "Ads and social pixels set up correctly", "Consent and privacy settings"] },
      { tag: "05 · Capture", title: "CRM & follow-up", items: ["Every enquiry into one CRM", "Lead source recorded automatically", "Instant replies and reminders", "A simple, clear pipeline"] },
      { tag: "06 · Own", title: "Access & reporting", items: ["Domain, accounts and data in your name", "An access register for every platform", "One live dashboard", "Documentation your team can use"] },
    ],
  },
  data: {
    eyebrow: "How your data should work together",
    title: ["One journey.", "One connected trail of data."],
    lead: "When the foundations are connected, every enquiry carries its story with it: where it came from, what it did, and what it became. That's what makes smart decisions possible.",
    nodes: [
      { title: "Found", tools: "Google · Maps · Ads · Social · AI search", data: "Source: Google Maps" },
      { title: "Website", tools: "Website · GA4 · Tag Manager", data: "Pages viewed: 4" },
      { title: "Enquiry", tools: "Form · Call · Chat · Booking", data: "Conversion recorded" },
      { title: "CRM", tools: "One record per contact", data: "New lead · source saved" },
      { title: "Follow-up", tools: "Email · SMS · AI reply", data: "Replied in 41 sec" },
      { title: "Dashboard", tools: "Looker Studio · CRM reports", data: "Revenue by source" },
    ],
    outcomes: [
      { k: "Know your real cost per lead", v: "By channel, campaign and even keyword." },
      { k: "See what actually becomes revenue", v: "Not just clicks, but clients." },
      { k: "Spend with confidence", v: "Budget goes where the data says it pays." },
    ],
  },
  holistic: {
    eyebrow: "The Meriity difference",
    title: ["We look at the whole system.", "Not one piece in isolation."],
    lead: "Most businesses get their foundations from separate suppliers: a web designer, an SEO freelancer, an ads agency, a CRM consultant. Each fixes their piece. Nobody connects them.",
    isolation: { k: "In isolation", caption: "Four suppliers. Gaps between every piece." },
    together: { k: "Holistically, with Meriity", caption: "One team. Every piece designed to work together." },
    nodes: [
      { t: "Website", x: 60, y: 62 },
      { t: "SEO", x: 166, y: 56 },
      { t: "Ads", x: 260, y: 58 },
      { t: "Analytics", x: 78, y: 172 },
      { t: "CRM", x: 242, y: 166 },
    ],
    points: [
      { title: "One team sees the whole system", body: "Website, tracking, CRM and presence planned together, not patched together." },
      { title: "Connected and tested end to end", body: "We test the full journey, from search to dashboard, before anything is called done." },
      { title: "Built for the next stage", body: "Foundations designed to carry the growth marketing and automation that come next." },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: ["Solid foundations in six weeks."],
    lead: "Growth Foundations is the first step of the Meriity Growth Framework. It covers the Diagnose stage and the essentials of Build, so you are ready to scale.",
    items: [
      { when: "Week 1", stage: "01 · Diagnose", title: "Foundations audit", body: "Every platform, account and connection checked, with gaps ranked by impact." },
      { when: "Weeks 2–4", stage: "02 · Fix", title: "Set up and fix", body: "Website, tracking, CRM, profiles and reviews brought up to standard." },
      { when: "Week 5", stage: "03 · Connect", title: "Connect and test", body: "Every system joined up and the full journey tested end to end." },
      { when: "Week 6", stage: "04 · Ready", title: "Handover, ready to scale", body: "Live dashboard, access register and documentation, plus your growth plan.", dark: true },
    ],
  },
  models: {
    eyebrow: "Engagement options",
    title: ["Three ways", "to start."],
    lead: "Most clients start here. It's the fastest way to stop the leaks and get ready to grow.",
    items: [
      { name: "Foundations Audit", type: "One-off · 1–2 weeks", desc: "A clear picture of what's in place, what's broken and what's missing.", list: ["Website, tracking and CRM review", "Search presence and reviews check", "Account ownership and access review", "Prioritised fix list"], cta: "Start with an audit" },
      { name: "Foundations Build", type: "Project · 4–6 weeks", desc: "Everything fixed, set up and connected, ready for growth.", list: ["Everything in the Audit", "Tracking, CRM and profiles set up", "Website fixes for speed and conversion", "Live dashboard and documentation"], cta: "Book a Foundations Check", featured: true, badge: "Recommended" },
      { name: "Foundations + Growth", type: "Project, then monthly", desc: "Build the foundations, then move straight into growth with the same team.", list: ["Everything in the Foundations Build", "Growth strategy and 90-day plan", "Growth Marketing or CRM & AI program", "Fractional CMO oversight"], cta: "Talk to us" },
    ],
  },
  fit: {
    eyebrow: "Who it's for",
    title: ["For businesses ready to", "grow properly."],
    yesTitle: "A strong fit if you…",
    yes: [
      "Are about to invest more in marketing",
      "Can't say which channel brings your best clients",
      "Have enquiries arriving in inboxes and spreadsheets",
      "Aren't sure who owns your website, ads or analytics accounts",
    ],
    noTitle: "Probably not yet if you…",
    no: [
      { text: "Already have tracking, CRM and reporting working well (see ", link: { label: "Growth Marketing", href: "/growth-marketing" }, after: ")" },
      { text: "Only need a quick website change" },
    ],
    industries: ["Law firms", "Healthcare & clinics", "Accounting & tax firms", "Finance & wealth management", "Professional services", "E-commerce brands"],
  },
  faq: {
    kicker: "FAQ",
    title: "Growth Foundations questions.",
    items: [
      { q: "What are growth foundations?", a: "Growth foundations are the essentials that every marketing dollar depends on: a website that converts, accurate tracking, a CRM that captures every enquiry, a trusted search presence and clear ownership of your accounts and data, all connected." },
      { q: "Why start with foundations instead of ads?", a: "Without foundations, ads and SEO send people to a site that may not convert, leads that may not be followed up, and results that can't be measured. Fixing the base first means every later dollar works harder." },
      { q: "We already have a website. Do we still need this?", a: "Usually, yes. Most websites look fine but leak: slow on mobile, unclear calls to action, broken or missing tracking, and enquiries that never reach a CRM. The audit shows exactly what's working and what isn't." },
      { q: "How long does it take?", a: "An audit takes one to two weeks. A full Foundations Build typically takes four to six weeks, depending on what's already in place." },
      { q: "Do we keep everything you set up?", a: "Yes. Accounts, tracking and data are set up in your business's name, with a register of every platform and who has access." },
      { q: "What happens after the foundations are in place?", a: "You're ready to scale. Most clients move into Growth Marketing, CRM & AI Automation or a Fractional CMO engagement, with the same team that built the foundations." },
    ],
  },
  related: {
    title: "Where to go next",
    items: [
      { tag: "The method", title: "Meriity Growth Framework", body: "How we approach every engagement. →", href: "/growth-framework" },
      { tag: "03 · Attract", title: "Growth Marketing", body: "Search, AI visibility, performance and e-commerce. →", href: "/growth-marketing" },
      { tag: "04 · Convert", title: "CRM & AI Automation", body: "Systems that turn interest into revenue. →", href: "/crm-ai-automation" },
    ],
  },
  contact: {
    kicker: "Start here",
    title: ["Make your foundations", "ready to scale."],
    body: "Book a Foundations Check. In 30 minutes we'll look at your website, tracking and lead capture, and show you the gaps worth fixing first.",
    formTitle: "Book a Foundations Check",
    submit: "Book a Foundations Check",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      website: { label: "Website", placeholder: "yourbusiness.com" },
      message: { label: "What's not working today?", placeholder: "Tracking, leads, website, reviews…" },
    },
    source: "Growth Foundations",
    showMarquee: false,
    showVisit: false,
  },
};
