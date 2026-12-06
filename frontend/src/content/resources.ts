// Insights resources (28 Nov), from the client's HTML files, copy verbatim:
//  · meriity-insights-guides.html        → /insights/guides
//  · meriity-insights-growth-notes.html  → /insights/growth-notes (+ an issue page for each "Recent issues" link)
//  · meriity-insights-article-marketing-automation.html → /insights/crm-automation/marketing-automation-save-time
// The HTML's "/#score" links point at the home page's Growth Score section, which on this site is #trust-check.

export type ResourceIcon = "template" | "checklist" | "guide" | "playbook";

/** The insights tab row on these pages: the five topics plus the two resources. */
export const resourceTabs = [
  { label: "Guides & Playbooks", href: "/insights/guides" },
  { label: "Growth Notes", href: "/insights/growth-notes" },
];

/** "Where do you stand?" card that sits beside Growth Notes on the guides and article pages. */
export const scoreCard = {
  k: "Where do you stand?",
  title: "Take the free Growth Score.",
  body: "Six questions, two minutes. See how your business rates across six of the ten Growth Foundations, and where to start.",
  primary: { label: "Check your Growth Score", href: "/#trust-check" }, // HTML: /#score
  secondary: { label: "The 10 Growth Foundations →", href: "/growth-foundations" },
};
/** Growth Notes card footer on these pages (instead of the topic pages' Growth Score note). */
export const notesLink = { label: "See recent issues →", href: "/insights/growth-notes" };

export const guides = {
  meta: {
    title: "Free Marketing Guides, Playbooks & Templates | Meriity",
    description:
      "Free playbooks, templates and checklists for growing businesses: growth plans, budgets, AI search, positioning, CRM and industry playbooks from Meriity.",
  },
  hero: {
    here: "Guides & Playbooks",
    eyebrow: "Resources · Guides & Playbooks",
    title: ["Practical tools", "for growing businesses."],
    lead: "The playbooks, templates and checklists we use with clients, free to download. Built to be used this week, not filed away.",
    card: {
      title: "The library at a glance",
      body: "Every resource is free. Pick one, tell us where to send it, and start using it today.",
      stats: [
        { n: "10", l: "Free resources" },
        { n: "4", l: "Formats" },
        { n: "5", l: "Topics covered" },
      ],
    },
  },
  featured: {
    coverK: "Meriity Playbook",
    coverSite: "meriity.com",
    pills: ["Featured playbook", "Most popular"],
    title: "The Growth Foundations Playbook",
    body: "Our complete guide to the ten foundations every business needs before it scales, with a self-assessment and a 90-day action plan.",
    list: ["All 10 Growth Foundations, explained", "A scored self-assessment", "What good looks like for each", "A 90-day action plan template"],
    meta: ["PDF · 32 pages", "20-minute read"],
    cta: "Download free",
  },
  library: {
    eyebrow: "The library",
    title: ["Browse every resource."],
    lead: "Playbooks for the big moves, guides to think it through, templates to fill in and checklists to tick off. Filter by format.",
    filters: [
      { label: "All", f: "all" },
      { label: "Playbooks", f: "playbook" },
      { label: "Guides", f: "guide" },
      { label: "Templates", f: "template" },
      { label: "Checklists", f: "checklist" },
    ],
    empty: "Nothing in this format yet. New resources are added regularly.",
    cta: "Download free →",
    items: [
      { f: "template", kind: "Template", title: "One-Page Growth Plan", body: "Goals, priorities, owners and measures on a single page your whole team can follow.", topic: "Growth Strategy", format: "Google Sheets + PDF" },
      { f: "template", kind: "Template", title: "Marketing Budget Planner", body: "Size your budget from revenue goals and split it across channels with confidence.", topic: "Growth Strategy", format: "Excel + Google Sheets" },
      { f: "checklist", kind: "Checklist", title: "AI Search Visibility Checklist", body: "Twenty checks that help your business get found, and recommended, in AI answers.", topic: "AI Search & SEO", format: "PDF · 6 pages" },
      { f: "checklist", kind: "Checklist", title: "Google Business Profile Checklist", body: "The settings and habits that decide whether you appear in local map results.", topic: "AI Search & SEO", format: "PDF · 4 pages" },
      { f: "guide", kind: "Guide", title: "Positioning Workbook", body: "A guided process to define who you serve, what makes you different and how to say it.", topic: "Brand & Positioning", format: "PDF workbook · 18 pages" },
      { f: "template", kind: "Template", title: "Client Review Request Scripts", body: "Email and SMS scripts, with timing, that lift review volume without feeling pushy.", topic: "Brand & Positioning", format: "Word + Google Docs" },
      { f: "playbook", kind: "Playbook", title: "Speed-to-Lead Playbook", body: "Build a follow-up system that responds in minutes and never lets a lead go cold.", topic: "CRM & AI Automation", format: "PDF · 14 pages" },
      { f: "guide", kind: "Guide", title: "CRM Selection Guide", body: "Compare HubSpot, Salesforce and Zoho for a growing service business, with a scoring sheet.", topic: "CRM & AI Automation", format: "PDF + scoring sheet" },
      { f: "playbook", kind: "Playbook", title: "Law Firm Growth Playbook", body: "Search, reviews and referral systems for firms that want a steadier flow of the right clients.", topic: "Industry Insights", format: "PDF · 20 pages" },
    ] as { f: ResourceIcon; kind: string; title: string; body: string; topic: string; format: string }[],
  },
  use: {
    eyebrow: "Getting the most from them",
    title: ["Download it.", "Use it this week."],
    lead: "Each resource is built for action. Here's the simple routine we suggest.",
    items: [
      { n: "01", title: "Start with the score", body: "Take the free Growth Score to see which foundation needs attention first, then pick the matching resource." },
      { n: "02", title: "Block an hour", body: "Work through it with your leadership team. Most templates take under an hour to complete properly." },
      { n: "03", title: "Act on the top three", body: "Pick three actions, give each an owner and a date, and review them in 30 days. Want a second opinion? Book a call." },
    ],
  },
  modal: {
    k: "Free download",
    sub: "Tell us where to send it. We'll email you the download link straight away.",
    first: "First name",
    email: "Work email",
    business: "Business name",
    notes: "Also send me Growth Notes, one useful idea a month.",
    submit: "Send me the guide",
    ok: "Done. Check your inbox for the download link. It can take a minute or two to arrive.",
  },
};

export type NotesIssue = { slug: string; month: string; title: string; desc: string; body?: { idea: string; playbook: string; signal: string } };

export const growthNotes = {
  meta: {
    title: "Growth Notes: Monthly Growth Newsletter | Meriity",
    description:
      "Growth Notes is Meriity's free monthly newsletter for business owners: one growth idea, how to apply it, and one change in search, AI or marketing worth knowing.",
  },
  hero: {
    here: "Growth Notes",
    eyebrow: "Resources · Growth Notes",
    title: ["One useful idea,", "every month."],
    lead: "Growth Notes is our monthly newsletter for business owners and leadership teams. One idea that matters, how to apply it, and one change in search, AI or marketing worth knowing about.",
    card: {
      title: "Get the next issue",
      body: "Free, monthly, five minutes to read. Unsubscribe any time.",
      first: "First name",
      email: "you@business.com",
      submit: "Subscribe to Growth Notes",
      ok: "You're in. The next issue will land in your inbox early next month.",
      fine: ["We respect your inbox. Read our", "privacy policy", "/privacy"],
    },
  },
  inside: {
    eyebrow: "What's inside",
    title: ["Three parts.", "Five minutes."],
    lead: "Every issue follows the same simple format, so you know exactly what you're getting.",
    items: [
      { k: "01 · The idea", title: "One idea that matters", body: "A single growth idea, explained in plain English, with why it matters for a business like yours." },
      { k: "02 · The playbook", title: "How to apply it", body: "Practical steps you can take this month, often with a template or checklist you can use straight away." },
      { k: "03 · The signal", title: "One change worth knowing", body: "A shift in search, AI or marketing that will affect how clients find and choose you, and what to do about it." },
    ],
  },
  issues: {
    eyebrow: "Recent issues",
    title: ["Catch up on", "recent issues."],
    read: "Read →",
    items: [
      {
        slug: "automation-that-pays-for-itself",
        month: "November 2026",
        title: "Automation that pays for itself",
        desc: "Five automations that win back hours every week, and the one to set up first.",
        body: {
          idea: "Most growing businesses lose more hours to admin than they realise: chasing leads, sending reminders, updating spreadsheets. Automation isn't about replacing people. It's about giving them that time back.",
          playbook: "Start with the job your team does most often and likes least. For most service firms, that's following up new enquiries. Set up an instant reply, a reminder for the team and a follow-up on day two.",
          signal: "AI assistants increasingly answer \"who should I call?\" questions directly. Consistent reviews and business details across the web now help decide who gets recommended.",
        },
      },
      { slug: "is-your-business-visible-in-ai-answers", month: "October 2026", title: "Is your business visible in AI answers?", desc: "How to check whether ChatGPT and Google recommend you, and what to do if they don’t." },
      { slug: "the-90-day-plan-that-survives-the-quarter", month: "September 2026", title: "The 90-day plan that survives the quarter", desc: "Why most plans stall by week six, and a one-page format that keeps momentum." },
      { slug: "reviews-are-the-new-referral", month: "August 2026", title: "Reviews are the new referral", desc: "The review habits that separate busy firms from quiet ones." },
      { slug: "setting-a-budget-for-the-new-financial-year", month: "July 2026", title: "Setting a budget for the new financial year", desc: "A simple way to tie next year’s marketing spend to revenue goals." },
      { slug: "positioning-say-less-mean-more", month: "June 2026", title: "Positioning: say less, mean more", desc: "Why the clearest firms win more work, and a test for your own homepage." },
    ] as NotesIssue[],
    mail: { heads: ["The idea", "The playbook", "The signal"], sig: ["Until next month,", "The Meriity team"] },
  },
  qa: {
    eyebrow: "Questions",
    title: ["Before you subscribe."],
    cta: { label: "Subscribe now", href: "#subscribe" },
    items: [
      { q: "How often will I hear from you?", a: "Once a month. One email, one idea, around a five-minute read." },
      { q: "Who writes it?", a: "Meriity's strategy team: the same people who run growth programmes for our clients." },
      { q: "Is it a sales email?", a: "No. Each issue is useful on its own. We mention our services only when they are genuinely relevant." },
      { q: "Can I unsubscribe?", a: "Any time, with one click at the bottom of every issue. We never share your details." },
    ],
  },
  /** Issue pages: only November's issue is in the HTML in full; the others show their summary until they're added. */
  issuePage: {
    k: "Growth Notes",
    back: "All issues →",
    soonBadge: "Coming soon",
    soonBody: "We're adding the archive now. Subscribe to get the next issue in your inbox the day it's sent.",
  },
};

export const notesIssue = (slug: string) => growthNotes.issues.items.find((i) => i.slug === slug);

/** Long-form article: 5 Ways Marketing Automation Can Save You Time and Double Results. */
export const automationArticle = {
  topic: "crm-automation",
  slug: "marketing-automation-save-time",
  meta: {
    title: "5 Ways Marketing Automation Can Save You Time and Double Results | Meriity",
    description:
      "Five practical marketing automations that win back hours every week and make sure no lead slips through: fast replies, follow-up, nurture, reviews and reporting.",
  },
  url: "https://www.meriity.com/insights/crm-automation/marketing-automation-save-time",
  pills: ["Latest insight", "Automation"],
  title: "5 Ways Marketing Automation Can Save You Time and Double Results",
  dek: "Five practical automations that win back hours every week, make sure no lead slips through the cracks, and give your team more time for the work that wins clients.",
  author: { initial: "M", name: "Meriity Strategy Team", role: "Fractional CMO & Growth Partner" },
  date: { iso: "2026-11-26", label: "26 November 2026" },
  read: "6 min read",
  share: { linkedin: "Share on LinkedIn ↗", copy: "Copy link", copied: "Link copied" },
  // image: "/crm-ai-automation/team-crm-dashboard.jpg",  (also the CRM & AI Automation page's photo; replaced 30 Nov)
  // imageAlt: "Team reviewing an automated workflow dashboard",
  // image: "https://images.pexels.com/photos/8284724/pexels-photo-8284724.jpeg?auto=compress&cs=tinysrgb&w=1600", // Pexels 8284724
  image: "/insights/photos/marketing-automation-save-time.jpg", // Pexels 8284724, downloaded by scripts/fetch-photos.mjs
  imageAlt: "Woman working through messages on a laptop in a bright office",
  tocK: "In this article",
  tocCta: { title: "Losing leads to slow follow-up?", body: "Our CRM & AI Automation team can set this up for you.", label: "See how we help →", href: "/crm-ai-automation" },
  intro: [
    "Most growing businesses don't have a lead problem. They have a follow-up problem. Enquiries arrive at all hours, the team is busy with client work, and the admin that keeps growth moving (replies, reminders, reports) gets done late or not at all.",
    "Marketing automation fixes that. Not by replacing people, but by handling the repetitive steps reliably, every time, so your team can focus on conversations that need a human. Here are the five automations we set up first for clients, and how to start each one.",
  ],
  tryK: "Try this",
  ways: [
    {
      id: "s1",
      no: "Way 01",
      title: "Respond to every enquiry in minutes, not hours",
      body: [
        "When someone fills in a form or books online, they are rarely talking to just you. They are often contacting two or three businesses at once, and the first one to reply has a real head start.",
        "An automated response can go out the moment an enquiry arrives: a confirmation, a short note on what happens next, and a link to book a time. At the same moment, the right person on your team gets an alert with the enquiry details.",
      ],
      tryThis: "Set up an instant reply and a team alert for every web form. Then check how long your team currently takes to respond. Most businesses are surprised.",
    },
    {
      id: "s2",
      no: "Way 02",
      title: "Follow up every lead until they say yes or no",
      body: [
        "Most leads aren’t lost to competitors. They’re lost to silence. Someone was interested, didn’t book on the first contact, and nobody followed up.",
        "A simple sequence fixes this: a reminder for your team on day two, a helpful email on day four, and a final check-in on day ten. It stops as soon as the person replies or books, so it never feels robotic.",
      ],
      tryThis: "Map what should happen after an enquiry for the first 14 days, then build that sequence in your CRM.",
      pull: "Most leads aren’t lost to competitors. They’re lost to silence.",
    },
    {
      id: "s3",
      no: "Way 03",
      title: "Nurture the people who aren’t ready yet",
      body: [
        "In most service businesses, a large share of enquiries come from people who are researching, not ready to buy. They will be ready in three, six or twelve months, and they will choose the business that stayed useful in the meantime.",
        "A light nurture sequence keeps you front of mind: a monthly newsletter, a useful guide, or a case study from a business like theirs. It’s set up once and runs for every new contact.",
      ],
      tryThis: "Tag every contact by stage (ready now, researching, past client) so each group gets the right messages.",
    },
    {
      id: "s4",
      no: "Way 04",
      title: "Ask for reviews and referrals at the right moment",
      body: [
        "Reviews are one of the strongest trust signals you have, on Google and in AI answers. But asking for them is easy to forget when the team is busy.",
        "Automation can ask at the right moment: when a matter closes, a project is delivered or a client gives positive feedback. A friendly message with a direct link makes it easy to say yes.",
      ],
      tryThis: "Pick the moment your clients are happiest, and trigger a review request automatically at that point.",
    },
    {
      id: "s5",
      no: "Way 05",
      title: "Report on what’s working, automatically",
      body: [
        "If producing a monthly report takes a day of spreadsheet work, it won’t happen every month. And without numbers, decisions fall back on gut feel.",
        "Connecting your website, CRM and ad accounts to one dashboard means the numbers update themselves: enquiries by source, conversion to clients, and cost per new client.",
      ],
      tryThis: "Choose five numbers that matter to your business and build one dashboard that shows them all, updated daily.",
    },
  ],
  start: {
    id: "start",
    title: "Where to start",
    body: [
      "You don't need to build all five at once. Start with the first two, responding fast and following up consistently, because they protect the leads you are already paying for. Once they're running, add nurture, reviews and reporting one at a time.",
      "Whatever you choose, keep it simple: one CRM as the single source of truth, clear owners for each workflow, and a monthly check that everything is still firing.",
    ],
  },
  takeaways: {
    title: "Key takeaways",
    items: [
      "Speed matters: reply to every enquiry within minutes, automatically.",
      "Most lost leads are lost to silence, so build a follow-up sequence that stops when they reply.",
      "Nurture the people who aren’t ready yet; they’ll buy from whoever stayed useful.",
      "Ask for reviews automatically at the moment clients are happiest.",
      "Let dashboards report for you, so decisions are based on numbers.",
    ],
  },
  cta: {
    title: "How well does your business follow up?",
    body: "Take the free Growth Score. Lead Management & CRM is one of the six foundations it checks.",
    label: "Check your Growth Score",
    href: "/#trust-check",
  },
  bio: "Meriity is a fractional CMO and growth partner led by Melbourne Business School alumni. We help businesses where trust decides the sale grow with strategy, brand, marketing and AI-powered systems.",
  related: {
    eyebrow: "Keep reading",
    title: "More on CRM & AI Automation.",
    all: { label: "All articles in this topic →", href: "/insights/crm-automation" },
    slugs: ["choosing-a-crm", "speed-to-lead", "ai-agents-where-to-start"],
  },
};
