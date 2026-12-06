// The Law Firms content moved to content/industries/lawFirms.ts (27 Nov) when the other five industry pages were
// added on the same template; its first version is kept below, commented out. This re-export keeps old imports working.
export { lawFirms } from "./industries/lawFirms";
export type { IndustryPageData, Kpi } from "./industries/types";

/* First version (26–27 Nov), kept for reference:
// Law Firms industry page (/industries/law-firms): copy from the client's meriity-industry-law-firms.html (26 Nov),
// the first page built on the shared industry template (components/industries/IndustryPage.tsx).
//
// Figures the HTML marks "TBC" (placeholders awaiting confirmed numbers) carry `tbc: true`. They stay hidden on the
// site until confirmed: set the real number and remove `tbc`, or set SHOW_TBC = true in IndustryPage to preview them.
//
// Hero photo: free Pexels photo 6077861 (Pexels licence, no credit needed): scales of justice on a lawyer's desk.
// (First choice, Pexels 7876197, a lawyer with two clients, was replaced: the "Case in focus" card hid the third person.)
// The HTML only had a stand-in, so swap /industries/law-firms-hero.jpg for the client's own photo any time.
// Case study image: the VK Lawyers home-page screenshot already used on the home page (/results/vk-lawyers.jpg).

export type Kpi = { k: string; v: string; d?: string; tbc?: boolean };

export const lawFirms = {
  slug: "law-firms",
  name: "Law Firms",
  meta: {
    title: "Marketing for Law Firms: SEO, Reputation & Intake | Meriity",
    description:
      "Growth for law firms that want better matters, not just more calls. Search, reputation, AI visibility and intake systems, built to win trust before the first consultation.",
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: "Law Firms" }],
    eyebrow: "Industries · Law firms",
    title: ["Be the firm clients", "trust first."],
    lead: "Growth for law firms that want better matters, not just more calls. Search, reputation, AI visibility and intake systems, built to win trust before the first consultation.",
    ctas: [
      { label: "Book a Growth Call", href: "#contact" },
      { label: "See the case study", href: "#case" },
    ],
    bg: "/industries/law-firms-hero.jpg",
    statement: ["You're not losing on price.", "You're losing on trust."],
    snap: {
      title: "Case in focus · VK Lawyers",
      tag: "Legal · Melbourne",
      kpis: [
        { k: "Organic traffic", v: "5×", d: "since March 2024" },
        { k: "Ranking keywords", v: "224+", d: "▲ from 10" },
        { k: "Monthly visits", v: "692+", d: "▲ from 232" },
        { k: "Consult enquiries", v: "85%", d: "▲ from search", tbc: true },
      ] as Kpi[],
      link: { label: "Read how we did it ↓", href: "#case" },
    },
  },
  challenge: {
    eyebrow: "The challenge",
    title: ["Clients choose before they call.", "Most firms never see it."],
    lead: "People research a lawyer the way they research a surgeon: Google, reviews, AI answers and your website, long before they pick up the phone.",
    items: [
      { title: "Invisible in local search", body: "Competitors own Google Maps and \"lawyer near me\" in your suburbs." },
      { title: "Websites that all sound the same", body: "\"Experienced, client-focused, results-driven.\" So does every other firm." },
      { title: "Slow intake", body: "Enquiries wait hours for a reply, so clients call the next firm." },
      { title: "Growth stuck on referrals", body: "When referrals slow down, so does the practice." },
    ],
  },
  services: {
    eyebrow: "What we do for law firms",
    title: ["Every service,", "tuned for your industry."],
    lead: "The same Meriity Growth Framework, applied to how your clients actually search, compare and decide.",
    items: [
      { tag: "Start here", title: "Growth Foundations", body: "Fast, credible website, Google Business Profile, call tracking and intake forms that capture every matter.", href: "/growth-foundations" },
      { tag: "Position", title: "Brand Strategy", body: "A clear position by practice area, so you are known for the matters you want more of.", href: "/brand-strategy" },
      { tag: "Attract", title: "Growth Marketing", body: "Local SEO, practice-area content, Google Ads and AI search visibility.", href: "/growth-marketing" },
      { tag: "Convert", title: "CRM & AI Automation", body: "Intake automation, instant replies, consult booking and review requests.", href: "/crm-ai-automation" },
      { tag: "Lead", title: "Fractional CMO", body: "A growth plan by practice area, with partner-level reporting.", href: "/fractional-cmo", dark: true },
    ],
    more: "Explore",
  },
  journey: {
    eyebrow: "The client journey",
    title: ["From \"lawyer near me\"", "to retained client."],
    lead: "We manage the whole client journey as one system, so the firm is found, trusted, contacted and retained.",
    label: "Four stages of the client journey",
    stages: [
      { title: "Search", body: "Google, Maps, AI answers, legal directories", kpi: "Measured on: visibility, calls" },
      { title: "Trust check", body: "Reviews, website, lawyer profiles, credentials", kpi: "Measured on: reviews, engagement" },
      { title: "Enquire", body: "Phone, forms, chat, consult booking", kpi: "Measured on: enquiries, response time" },
      { title: "Retain & refer", body: "Consult, engagement, follow-up, reviews", kpi: "Measured on: conversion, referrals" },
    ],
  },
  caseStudy: {
    eyebrow: "Case study · VK Lawyers",
    title: ["A Melbourne law firm.", "Five times more visible."],
    lead: "VK Lawyers is a Melbourne law firm. Meriity rebuilt their search presence around the matters they want to win, with practice-area content, local SEO and authority building that made the firm easy to find and easy to trust.",
    facts: [
      { k: "Industry", v: "Legal · Melbourne" },
      { k: "Channels", v: "SEO, content, Google Business Profile" },
      { k: "Services", v: "Search strategy, content, authority building" },
    ],
    link: { label: "Read the full case study ↗", href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/" },
    image: "/results/vk-lawyers.jpg",
    imageAlt: "VK Lawyers website home page",
    kpis: [
      { v: "5×", k: "Organic traffic", d: "since March 2024" },
      { v: "224+", k: "Ranking keywords", d: "up from 10" },
      { v: "692+", k: "Monthly website visits", d: "up from 232" },
      { v: "+85%", k: "Consultation enquiries", d: "from search", tbc: true },
    ] as Kpi[],
  },
  approach: {
    eyebrow: "The challenge",
    title: "Good lawyers. Hard to find online.",
    lead: "A strong reputation offline, but only around ten keywords ranking and a website that did not reflect the firm's expertise. People searching for legal help were finding competitors first.",
    steps: [
      { stage: "01 · Diagnose", title: "Search and competitor audit", body: "Rankings, competitors, Google Business Profile and website reviewed against how clients actually search." },
      { stage: "02 · Design", title: "Practice-area keyword map", body: "The searches worth winning, mapped to pages and content by practice area." },
      { stage: "03 · Build", title: "Content and authority", body: "Practice-area pages, local SEO, profile optimisation and authority building." },
      { stage: "04 · Scale", title: "Monthly growth", body: "New content and links every month, with plain-English reporting." },
    ],
  },
  segments: {
    eyebrow: "The insight",
    title: ["Three searches.", "Three different clients."],
    lead: "Clients look for a lawyer in three very different moments, and each needs a different answer.",
    items: [
      { icon: "urgent", label: "Segment 01", title: "Urgent help", body: "Needs a lawyer today and will call the first credible firm.", says: "\"Speak to a lawyer today.\"", channels: ["Google Maps", "Google Ads"] },
      { icon: "research", label: "Segment 02", title: "Researching options", body: "Wants to understand the process before committing.", says: "\"Here's how it works.\"", channels: ["Guides", "AI answers"] },
      { icon: "compare", label: "Segment 03", title: "Comparing firms", body: "Short-listing two or three firms on reviews and expertise.", says: "\"Why clients choose us.\"", channels: ["Reviews", "Profiles"] },
    ],
  },
  results: {
    eyebrow: "The results",
    title: ["More visibility.", "More of the right enquiries."],
    lead: "Practice-area content and local authority compounded month after month.",
    chart: {
      title: "Monthly website visits",
      label: "Monthly website visits rising from 232 to 692 over six months",
      from: 232,
      to: 692,
      // First version marked only the confirmed first and last months:
      // months: ["Month 1", "Month 6"],
      // Now the HTML's month-by-month line (Month 1–6). Months 2–5 are read off the HTML's chart and the HTML notes
      // they're placeholders: replace them with the real monthly visits when the client confirms them.
      months: ["Month 1", "2", "3", "4", "5", "6"],
      values: [232, 309, 404, 499, 591, 692],
    },
    lifts: [
      { tag: "SEO", title: "Ranking keywords", before: "10", after: "224+", beforeW: 4 },
      { tag: "Intake", title: "Consultation enquiries / month", before: "12", after: "22", beforeW: 55, tbc: true },
    ],
    quote: {
      before: "We partnered with Meriity to boost our online visibility, and the results have been outstanding! ",
      highlight: "Their strategic SEO approach improved our search rankings, engagement, and leads.",
      after: " Highly recommend Meriity for their expertise and transparency!",
      name: "Vinu Kumar",
      role: "Principal Solicitor, VK Lawyers",
      photo: "/clients/vinu-kumar.jpg",
    },
  },
  why: {
    badge: "Melbourne Business School alumni",
    eyebrow: "Why Meriity for law firms",
    title: ["Built for professions", "where trust is regulated."],
    lead: "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership. We know legal marketing has rules, and we build credibility without overstepping them.",
    points: [
      { title: "Practice-area strategy", body: "Growth planned around the matters you want more of, not just more traffic." },
      { title: "Compliance-aware content", body: "Content written with legal profession advertising rules in mind: accurate, not misleading." },
      { title: "Intake that fits your firm", body: "Enquiry, conflict-check and booking flows designed around how your firm works." },
    ],
  },
  tools: {
    eyebrow: "Platforms",
    title: ["The tools", "we work in."],
    groups: [
      { title: "Website & intake", items: ["WordPress", "Intake forms", "Call tracking"] },
      { title: "Search", items: ["Google Business Profile", "Local SEO", "Legal directories"] },
      { title: "Advertising", items: ["Google Ads", "Meta", "LinkedIn"] },
      { title: "Reputation", items: ["Google reviews", "Review requests"] },
      { title: "CRM", items: ["HubSpot", "Zoho", "Practice management integration"] },
      { title: "Reporting", items: ["GA4", "Looker Studio"] },
    ],
  },
  models: {
    eyebrow: "Where to start",
    title: ["Three ways", "to begin."],
    lead: "Every engagement starts with a Growth Assessment, so the scope fits your stage.",
    items: [
      { name: "Law Firm Growth Audit", type: "One-off · 2–3 weeks", desc: "Search, website, reviews and intake reviewed, with a 90-day plan.", list: ["Local search and competitor audit", "Website and intake review", "Reputation check", "Practice-area priorities"], cta: "Start with an audit" },
      { name: "Legal Growth Program", type: "Ongoing · monthly", desc: "Search, content and ads managed and improved every month.", list: ["Practice-area SEO and content", "Google Business Profile management", "Google Ads for priority matters", "Monthly results review"], cta: "Book a Growth Call", featured: true, badge: "Recommended" },
      { name: "Firm-wide Growth Partnership", type: "Ongoing · monthly", desc: "Every practice area, intake systems and senior leadership.", list: ["Everything in the Growth Program", "Intake automation and CRM", "Review generation", "Fractional CMO oversight"], cta: "Talk to us" },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Law Firms questions.",
    items: [
      { q: "Can law firms advertise on Google?", a: "Yes. Law firms can use Google Ads and SEO, as long as advertising is accurate and not misleading and follows the legal profession rules in your state. We write and manage campaigns with those rules in mind." },
      { q: "How long does SEO take for a law firm?", a: "Early movement often shows within three months, with stronger results building over six to twelve. VK Lawyers grew from around 10 to 224+ ranking keywords." },
      { q: "Can you focus on specific practice areas?", a: "Yes. Most firms want more of certain matters. We plan content, keywords and ads by practice area so growth lands where you want it." },
      { q: "How do you handle legal advertising rules?", a: "We avoid misleading claims, unverifiable superlatives and inappropriate use of testimonials, and we recommend partners review content before it goes live." },
      { q: "Can you help with Google reviews?", a: "Yes. We set up simple, compliant review requests after matters close, and help you respond professionally to every review." },
      { q: "Can you improve how we handle enquiries?", a: "Yes. Through our CRM & AI Automation service we can add instant replies, consult booking and follow-up, so fewer enquiries go to competitors." },
    ],
  },
  others: {
    title: "Other industries we work with",
    links: [
      { label: "Healthcare & Clinics", href: "/industries/healthcare" },
      { label: "Accounting & Tax Firms", href: "/industries/accounting" },
      { label: "Finance & Wealth Management", href: "/industries/financial-services" },
      { label: "Professional Services", href: "/industries/professional-services" },
      { label: "E-commerce Brands", href: "/industries/ecommerce" },
      { label: "All industries", href: "/industries" },
    ],
  },
  contact: {
    kicker: "Next step",
    title: ["Ready to be the firm", "clients trust first?"],
    body: "Book a Growth Call. In 30 minutes we'll look at how your firm shows up in search, reviews and AI answers, and where the quickest wins are.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Firm name", placeholder: "Smith Legal" },
      extra: { name: "practiceareas", label: "Practice areas", placeholder: "Family, property, wills…", prefix: "Practice areas" },
      message: { label: "Which matters would you like more of?", placeholder: "A few words is fine" },
    },
    // The HTML's hidden "industry" field: it travels as the message's source tag.
    source: "Law Firms",
    showMarquee: false,
    showVisit: false,
  },
};

export type IndustryPageData = typeof lawFirms;
*/
