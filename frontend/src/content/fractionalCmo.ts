// Fractional CMO service page: copy from the client's meriity-fractional-cmo.html (26 Nov), rebuilt on the shared
// service-page design (same system as Growth Marketing). The earlier version of this file is kept as fractionalCmoOld.ts.
// Photos: the hero image already in /public/fractional-cmo; two Pexels photos for the HTML's placeholders (ids noted).

export const fractionalCmo = {
  meta: {
    title: "Fractional CMO Services Melbourne | Senior Marketing Leadership | Meriity",
    description:
      "Senior marketing leadership without the full-time hire. A Meriity fractional CMO owns your growth strategy, budget and team, with monthly accountability.",
  },
  hero: {
    // "Services" has no page yet, so it's plain text in the breadcrumb.
    crumbs: [{ label: "Home", href: "/" }, { label: "Services" }, { label: "Fractional CMO" }],
    eyebrow: "Fractional CMO",
    title: ["Senior marketing leadership,", "without the full-time hire."],
    lead: "A fractional CMO from Meriity owns your growth strategy, sets the priorities and leads the people doing the work, for a fraction of the cost of an executive hire.",
    ctas: [
      { label: "Book a Growth Call", href: "#contact" },
      { label: "See engagement options", href: "#models" },
    ],
    image: "/fractional-cmo/fractional-cmo-hero.jpg",
    imageAlt: "A senior marketing leader in a strategy meeting with a leadership team in a city boardroom at dusk",
    imagePosition: "72% center",
    glanceTitle: "At a glance",
    glance: [
      { k: "Best for", v: "Growing businesses that need strategy and leadership, not another supplier" },
      { k: "What you get", v: "A senior marketing leader, a growth plan and monthly accountability" },
      { k: "Time to start", v: "Diagnosis begins within two weeks" },
      { k: "Works with", v: "Your team, your agencies, or Meriity's specialist team" },
      { k: "Led by", v: "Melbourne Business School alumni with enterprise leadership experience" },
    ],
    statement: ["You don't need another agency.", "You need a marketing leader."],
  },
  feature: {
    image: "/fractional-cmo/strategy-session.jpg", // Pexels 3862370: team planning on a wall of notes
    alt: "A leadership team mapping out a growth plan together on a wall of notes",
  },
  problem: {
    eyebrow: "Sound familiar?",
    title: ["Marketing is busy.", "Nobody owns the result."],
    lead: "Most growing businesses don't lack marketing activity. They lack someone senior to set direction, make the trade-offs and hold every part of it to a commercial outcome.",
    items: [
      { title: "You're the marketing department", body: "Every decision runs through you, on top of running the business." },
      { title: "Suppliers, but no strategy", body: "An agency here, a freelancer there. Everyone delivers tasks; no one steers." },
      { title: "Spend is up, growth isn't", body: "You can see the invoices. You can't see what they're returning." },
      { title: "A full-time CMO is a big leap", body: "You need the experience, not the salary, the search or the risk." },
    ],
  },
  hub: {
    eyebrow: "What changes",
    title: ["One leader.", "Every moving part."],
    lead: "Your fractional CMO connects everything that touches growth, and turns it into one plan with numbers everyone can see.",
    inTitle: "Brings together",
    inputs: ["Strategy", "Brand", "Website", "SEO & ads", "Content & social", "Sales team", "Agencies"],
    core: { tag: "CMO", title: "One accountable leader", body: "Strategy, team and results" },
    outTitle: "Delivers",
    outputs: [
      { k: "Marketing plan", v: "A 12-month roadmap tied to revenue" },
      { k: "Budget", v: "Spend moved to what returns the most" },
      { k: "KPIs", v: "Targets the whole team can see" },
      { k: "Board-ready reporting", v: "Results in commercial terms" },
    ],
  },
  included: {
    eyebrow: "What's included",
    title: ["Everything a CMO owns.", "Scoped to your stage."],
    lead: "Your fractional CMO works as part of your leadership team: in your meetings, across your numbers and accountable for the plan.",
    items: [
      { icon: "trend", title: "Growth strategy", body: "A clear plan tied to revenue: where growth comes from, what to prioritise and what to stop." },
      { icon: "budget", title: "Budget & investment", body: "Where every marketing dollar goes, and the return each channel needs to earn its place." },
      { icon: "team", title: "Team & agency leadership", body: "Briefing, managing and holding your people, agencies and freelancers to the plan." },
      { icon: "message", title: "Positioning & messaging", body: "A sharper story about why you, so every channel says the same thing." },
      { icon: "chart", title: "Measurement & systems", body: "The tracking, CRM and reporting needed to know what's working, set up properly." },
      { icon: "doc", title: "Monthly leadership review", body: "A plain-English review with you: results against plan, decisions needed and next moves." },
    ],
  },
  cred: {
    badge: "Melbourne Business School alumni",
    eyebrow: "Consulting-grade thinking",
    title: ["Business-school strategy.", "Agency-speed delivery."],
    lead: "Meriity's founder and senior consultants are Melbourne Business School alumni, combining business-school strategy with more than 20 years of enterprise leadership in aviation, insurance and banking. Your fractional CMO brings that discipline to your growth: the rigour of a consultancy, without the consultancy invoice.",
    image: "/fractional-cmo/senior-consultants.jpg", // Pexels 7433919: senior consultants working through a plan together
    imageAlt: "Senior consultants working through a plan together at a meeting table",
    points: [
      { title: "Commercial rigour", body: "Every marketing decision tied to revenue, margin and return, not activity." },
      { title: "Proven strategy frameworks", body: "Market, customer and competitor analysis, the way a strategy consultancy would approach it." },
      { title: "A senior bench, not a junior team", body: "Your strategy is led by business-school trained consultants, backed by a specialist team that delivers every month." },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: ["Your first 90 days."],
    lead: "Every engagement follows the Meriity Growth Framework, so you see value early and the plan compounds from there.",
    items: [
      { when: "Weeks 1–2", stage: "01 · Diagnose", title: "Understand the business", body: "Leadership interviews, numbers, customers, competitors and a full audit of your current marketing." },
      { when: "Weeks 3–4", stage: "02 · Design", title: "Set the plan", body: "A 12-month growth plan with priorities, budget, targets and the measures we'll report against." },
      { when: "Weeks 5–8", stage: "03 · Build", title: "Fix the foundations", body: "Tracking, CRM and positioning in place, and the right people briefed and accountable." },
      { when: "Weeks 9–12", stage: "04 · Scale", title: "Lead and compound", body: "Execution under way, monthly reviews running, and decisions made on evidence.", dark: true },
    ],
  },
  models: {
    eyebrow: "Engagement options",
    title: ["Three ways to work", "with us."],
    lead: "Start where it makes sense. Every engagement begins with a Growth Assessment, so the scope fits your stage.",
    items: [
      { name: "Strategy Sprint", type: "One-off · 4–6 weeks", desc: "A senior diagnosis and a 12-month growth plan you can run with your own team.", list: ["Full marketing and growth diagnosis", "12-month growth plan and budget", "Priorities, targets and measures", "Leadership handover session"], cta: "Start with a sprint" },
      { name: "Fractional CMO", type: "Ongoing · monthly", desc: "A senior marketing leader in your business every month, owning the plan and the result.", list: ["Everything in the Strategy Sprint", "Dedicated CMO time every month", "Leads your team and agencies", "Monthly leadership review"], cta: "Book a Growth Call", featured: true, badge: "Recommended" },
      { name: "CMO + Growth Team", type: "Ongoing · monthly", desc: "Leadership plus Meriity's specialist team to deliver the plan: one accountable partner.", list: ["Everything in Fractional CMO", "Brand, growth marketing and CRM delivery", "One team, one plan, one report", "Ad spend paid directly by you"], cta: "Talk to us" },
    ],
  },
  compare: {
    eyebrow: "Why fractional",
    title: ["The leadership,", "without the overhead."],
    lead: "How a Meriity fractional CMO compares with the usual alternatives.",
    cols: ["Full-time CMO", "Typical agency", "Meriity Fractional CMO"],
    rows: [
      ["Senior strategic leadership", "Yes", "Rarely", "Yes"],
      ["Cost", "Executive salary plus on-costs", "Retainer per channel", "A fraction of a full-time hire"],
      ["Time to start", "Months to recruit", "Weeks", "Within two weeks"],
      ["Owns the commercial result", "Yes", "Owns their channel", "Yes, across every channel"],
      ["Team to execute", "Needs one", "Their own, for their channel", "Yours, or Meriity's specialists"],
      ["Flexibility", "Fixed role", "Contract terms", "Scales with your stage"],
    ],
  },
  proof: {
    eyebrow: "Proof, not promises",
    title: ["Strategy that shows up", "in the numbers."],
    case: {
      tag: "Legal · Melbourne",
      name: "VK Lawyers",
      stat: "5×",
      body: "Organic traffic since March 2024, from 10 to 224+ ranking keywords.",
      href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/",
      image: "/results/vk-lawyers.jpg",
      imageAlt: "VK Lawyers website",
    },
    quote: {
      before: "As a start-up, our goal was to boost brand awareness and generate leads. Meriity's expertise helped us achieve remarkable results with high-quality leads. ",
      highlight: "Their adaptability and support make them a true growth partner!",
      after: "",
      name: "Deepak Prasanth",
      role: "Director, Magic Frames Australia",
      photo: "/clients/deepak-prasanth.jpg",
    },
  },
  fit: {
    eyebrow: "Who it's for",
    title: ["Built for businesses", "ready for their next stage."],
    yesTitle: "A strong fit if you…",
    yes: [
      "Have a proven business and want to grow it deliberately",
      "Spend on marketing but can't see the return clearly",
      "Manage several suppliers with no one leading them",
      "Want senior thinking before committing to a full-time hire",
    ],
    noTitle: "Probably not yet if you…",
    no: ["Need one channel fixed quickly, with no wider plan", "Are pre-launch and still testing the offer", "Want someone to take orders rather than lead"],
    industries: ["Law firms", "Healthcare & clinics", "Accounting & tax firms", "Finance & wealth management", "Professional services", "E-commerce brands"],
  },
  faq: {
    kicker: "FAQ",
    title: "Fractional CMO questions.",
    items: [
      { q: "What does a fractional CMO do?", a: "A fractional CMO is a senior marketing leader who works with you part-time. They set the growth strategy and budget, lead your team and suppliers, and are accountable for results, without the cost of a full-time executive." },
      { q: "How is this different from a marketing agency?", a: "An agency delivers the services you buy. A fractional CMO sits on your side of the table: deciding what should be done, by whom, and whether it's working, across every channel and supplier." },
      { q: "How much time will the CMO spend with us?", a: "It's scoped to your stage after the Growth Assessment, typically a set number of days each month plus a monthly leadership review. You'll know exactly what's included before you start." },
      { q: "Can you work with our existing team or agency?", a: "Yes. Many clients keep their people and suppliers. Your fractional CMO briefs them, sets their priorities and holds the work to the plan." },
      { q: "How long is the commitment?", a: "The Strategy Sprint is a one-off. Ongoing engagements run month to month after an initial period agreed up front, so you're never locked into something that isn't working." },
      { q: "How do you measure success?", a: "Against business outcomes agreed in the plan: qualified enquiries, conversion, revenue and return on marketing spend. You'll see them every month." },
    ],
  },
  related: {
    title: "Explore other services",
    items: [
      { tag: "02 · Stand out", title: "Brand Strategy", body: "A sharper position, so you're chosen on value. →", href: "/brand-strategy" },
      { tag: "03 · Attract", title: "Growth Marketing", body: "Search, AI visibility, content and media as one. →", href: "/growth-marketing" },
      { tag: "04 · Convert", title: "CRM & AI Automation", body: "Systems that turn interest into revenue. →", href: "/crm-ai-automation" },
    ],
  },
  contact: {
    kicker: "Next step",
    title: ["Ready for a", "marketing leader?"],
    body: "Book a Growth Call. In 30 minutes we'll understand where you are, where you want to be, and whether a fractional CMO is the right fit.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      phone: { label: "Phone (optional)", placeholder: "Best number to reach you" },
      message: { label: "What would you like to achieve in the next 12 months?", placeholder: "A few words on your goals" },
    },
    source: "Fractional CMO",
    showMarquee: false,
    showVisit: false,
  },
};
