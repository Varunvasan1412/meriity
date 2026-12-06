// CRM & AI Automation service page: copy from the client's meriity-crm-ai-automation.html (26 Nov), built on the
// shared service-page design (same system as Growth Marketing, Fractional CMO and Brand Strategy).
// Photos: Pexels, saved in /public/crm-ai-automation (ids noted next to each one).

export const crmAutomation = {
  meta: {
    title: "CRM & AI Automation Melbourne | AI Agents, Workflows & CRM | Meriity",
    description:
      "Automate the busywork. AI agents, automated workflows and a connected CRM that answer faster, follow up every lead and put all your data in one place.",
  },
  hero: {
    // "Services" has no page yet, so it's plain text in the breadcrumb.
    crumbs: [{ label: "Home", href: "/" }, { label: "Services" }, { label: "CRM & AI Automation" }],
    eyebrow: "CRM & AI Automation",
    title: ["Automate the busywork.", "Accelerate the business."],
    lead: "AI agents, automated workflows and a connected CRM that answer faster, follow up every lead and put all your data in one place, so your team spends its time on clients and decisions, not admin.",
    ctas: [
      { label: "Book a Growth Call", href: "#contact" },
      { label: "See how it works", href: "#workflow" },
    ],
    statement: ["Growth doesn't break businesses.", "Broken systems do."],
    // The HTML has no "At a glance" card on this page; the live automation feed takes the panel's place.
    glanceTitle: "",
    glance: [] as { k: string; v: string }[],
  },
  feed: {
    label: "Example of an automated enquiry",
    live: "Live automation",
    tag: "Example",
    items: [
      { icon: "mail", title: "New enquiry", note: "Family law consultation · Friday 7:40pm", time: "0:00" },
      { icon: "spark", kind: "ai", title: "AI qualified the lead", note: "Matter type, urgency and location captured", time: "0:18" },
      { icon: "person", title: "Added to CRM", note: "Lead score 86 · assigned to the right lawyer", time: "0:22" },
      { icon: "send", kind: "ai", title: "Personal reply sent", note: "With a booking link, in your tone", time: "0:41" },
      { icon: "booked", kind: "win", title: "Consultation booked", note: "Tuesday 10:00am · reminders scheduled", time: "25:10" },
    ],
    footLabel: "Time to first response",
    footValue: "41 sec",
  },
  feature: {
    image: "/crm-ai-automation/team-crm-dashboard.jpg", // Pexels 6476259: a team working through numbers on screen together
    alt: "A team reviewing a CRM dashboard together at a shared desk",
  },
  problem: {
    eyebrow: "Sound familiar?",
    title: ["Busy teams.", "Disconnected systems."],
    lead: "Marketing brings the leads in. Then they wait in an inbox, live in a spreadsheet and depend on someone remembering to follow up.",
    items: [
      { title: "Leads slip through the cracks", body: "Slow replies and missed follow-ups hand clients to faster competitors." },
      { title: "Data everywhere, insight nowhere", body: "Ads, website, inbox, accounts: nothing connects, so nobody sees the full picture." },
      { title: "Hours lost to admin", body: "Skilled people copying data, chasing approvals and writing the same emails." },
      { title: "AI curiosity, no plan", body: "Everyone's trying ChatGPT. Nobody has turned it into a system the business runs on." },
    ],
  },
  included: {
    eyebrow: "What's included",
    title: ["Data, automation and AI.", "Working as one."],
    lead: "Three layers, built in order: connect your data, automate the routine, then add AI where it saves the most time and wins the most business.",
    items: [
      { icon: "person", title: "CRM set-up & migration", body: "The right CRM chosen, configured around your sales process, and your existing data moved across cleanly." },
      { icon: "nodes", title: "Integrations", body: "Website, ads, email, phone, calendar, accounting and e-commerce connected, so data flows without copying." },
      { icon: "loop", title: "Sales & marketing automation", body: "Instant replies, lead nurturing, reminders, reviews and re-engagement, running on their own." },
      { icon: "spark", title: "AI agents & assistants", body: "AI that answers enquiries, qualifies leads, drafts emails and proposals, and updates the CRM for you." },
      { icon: "blocks", title: "Workflow automation with OpsNav", body: "Tasks, approvals and handovers across your team, managed and automated in one place." },
      { icon: "chart", title: "Dashboards & insights", body: "One live view of pipeline, performance and productivity, with AI summaries of what changed and why." },
    ],
  },
  workflow: {
    eyebrow: "How it works",
    title: ["From first enquiry to loyal client.", "Automatically."],
    lead: "An example of one connected workflow. Every step happens in seconds, and your team steps in only where a human adds value.",
    steps: [
      { icon: "mail", title: "Enquiry arrives", body: "Website form, call, chat, ad lead or email.", tag: "Captured" },
      { icon: "spark", ai: true, title: "AI qualifies", body: "Reads the enquiry, asks the right questions, scores the lead.", tag: "AI agent" },
      { icon: "person", title: "CRM updates", body: "Contact, source and notes recorded. No copying, no gaps.", tag: "Single source of truth" },
      { icon: "send", ai: true, title: "Instant follow-up", body: "Personalised reply and booking link within a minute, day or night.", tag: "AI + automation" },
      { icon: "target", title: "Team workflow", body: "The right person is assigned, with tasks and approvals tracked in OpsNav.", tag: "OpsNav" },
      { icon: "chart", ai: true, title: "Insight", body: "Dashboards and AI summaries show what's converting, and where to act.", tag: "AI insights" },
    ],
    note: "Steps where AI does the work",
  },
  ai: {
    eyebrow: "Custom AI automation",
    title: ["AI where it pays.", "Not AI for its own sake."],
    lead: "We find the tasks that cost your team the most time, then design AI agents and automations to take them on, built for your business, your data and your tools.",
    items: [
      { icon: "chat", tag: "Front office", title: "AI receptionist & chat", body: "Answers enquiries, books appointments and handles FAQs on your website, 24/7.", foot: "Fewer missed enquiries" },
      { icon: "target", tag: "Sales", title: "Lead qualification & follow-up", body: "Scores every lead, drafts personalised replies and keeps prospects warm until they're ready.", foot: "Faster response, higher conversion" },
      { icon: "doc", tag: "Productivity", title: "Emails, proposals & documents", body: "First drafts of proposals, quotes, letters and reports in your tone, ready for review.", foot: "Hours back every week" },
      { icon: "scan", tag: "Operations", title: "Document & data processing", body: "Intake forms, invoices and files read, sorted and entered into the right system.", foot: "Less manual data entry" },
      { icon: "book", tag: "Knowledge", title: "Internal AI assistant", body: "Your team asks questions and gets answers from your own policies, procedures and past work.", foot: "Faster onboarding and answers" },
      { icon: "chart", tag: "Leadership", title: "Meeting notes & insight summaries", body: "Calls summarised, actions logged to the CRM, and weekly AI briefings on performance.", foot: "Better, faster decisions" },
    ],
    responsible: {
      kicker: "Responsible by design",
      title: "AI you can trust with your clients.",
      points: [
        { k: "Human in the loop", v: "AI drafts and recommends. Your people approve what matters." },
        { k: "Privacy first", v: "Built on business-grade tools, configured to protect client data and align with the Australian Privacy Principles." },
        { k: "Clear governance", v: "Documented rules for what AI can and can't do, with training for your team." },
      ],
    },
  },
  opsnav: {
    badge: "Meriity partner product",
    title: ["Meet OpsNav.", "Workflow, under control."],
    lead: "OpsNav is a purpose-built workflow automation and management platform, and part of Meriity's partner product portfolio. It gives your team one place to run the work behind the sale: tasks, approvals, handovers and service delivery, with automation doing the chasing.",
    points: [
      { k: "Workflows & approvals", v: "Repeatable processes mapped once, then run the same way every time." },
      { k: "Automation rules", v: "Tasks assigned, reminders sent and steps triggered automatically." },
      { k: "Team visibility", v: "Who's doing what, what's overdue and where work is stuck, at a glance." },
      { k: "Connected to your CRM", v: "A won deal becomes delivery work without re-keying a thing." },
    ],
    ctas: [
      { label: "Ask about OpsNav", href: "#contact" },
      { label: "Visit opsnav.com ↗", href: "https://www.opsnav.com" },
    ],
    more: "Meriity works with a select group of product partners to bring purpose-built platforms to clients, implemented and supported by our team. OpsNav is the first.",
    board: {
      label: "Illustration of an automated workflow board",
      title: "Client onboarding",
      tag: "Illustration",
      cols: [
        { name: "To do", cards: [{ t: "Collect ID & documents" }, { t: "Welcome call" }] },
        { name: "In progress", cards: [{ t: "Open client file" }, { t: "Engagement letter", kind: "mv" }] },
        { name: "Approval", cards: [{ t: "Fee proposal", note: "Awaiting partner", kind: "ap" }] },
        { name: "Done", cards: [{ t: "CRM record created", kind: "dn" }, { t: "Conflict check", kind: "dn" }] },
      ],
      toast: "Automation: approval reminder sent to partner",
    },
  },
  data: {
    eyebrow: "CRM & insights",
    title: ["All your data.", "One clear view."],
    lead: "Your CRM becomes the single source of truth, connected to every system, so leaders see the whole business and decide on facts, not gut feel.",
    inTitle: "Connect",
    inputs: ["Website & forms", "Google & Meta Ads", "Email & calendar", "Phone & chat", "Accounting", "E-commerce", "OpsNav"],
    core: { tag: "CRM", title: "Single source of truth", body: "Every contact, deal and interaction" },
    outTitle: "Decide",
    outputs: [
      { k: "Pipeline & forecast", v: "What's coming in, and when" },
      { k: "Marketing ROI", v: "Which channels produce revenue" },
      { k: "Team productivity", v: "Response times, workload, bottlenecks" },
      { k: "AI insights", v: "Plain-English summaries and next actions" },
    ],
  },
  cred: {
    badge: "Melbourne Business School alumni",
    eyebrow: "Consulting-grade thinking",
    title: ["Process first.", "Technology second."],
    lead: "Meriity's founder and senior consultants are Melbourne Business School alumni, with more than 20 years of enterprise technology and transformation leadership across aviation, insurance and banking. We map how your business really works before automating any of it.",
    image: "/crm-ai-automation/process-mapping-workshop.jpg", // Pexels 15096572: a team mapping a process beside a live dashboard
    imageAlt: "A client team mapping their process on a whiteboard beside a live dashboard",
    points: [
      { title: "Enterprise discipline, small-business speed", body: "The rigour of large transformation programs, without the cost or the timeline." },
      { title: "Built for adoption", body: "Training, documentation and support, so your team actually uses what we build." },
      { title: "Connected to growth", body: "Systems designed alongside your marketing, so more leads become clients." },
    ],
  },
  steps: {
    eyebrow: "Your first 90 days",
    title: ["From manual to automated."],
    lead: "Every engagement follows the Meriity Growth Framework, delivering early wins first and building towards a fully connected system.",
    items: [
      { when: "Weeks 1–2", stage: "01 · Diagnose", title: "Systems audit", body: "Processes, tools and data mapped. The biggest time and revenue leaks identified." },
      { when: "Weeks 3–4", stage: "02 · Design", title: "Automation blueprint", body: "CRM design, integrations, workflows and AI use cases prioritised by return." },
      { when: "Weeks 5–8", stage: "03 · Build", title: "Build and connect", body: "CRM configured, data migrated, automations and AI agents built and tested." },
      { when: "Weeks 9–12", stage: "04 · Scale", title: "Launch and improve", body: "Team trained, go-live supported, then new automations added month by month.", dark: true },
    ],
  },
  models: {
    eyebrow: "Engagement options",
    title: ["Three ways to work", "with us."],
    lead: "Start where it makes sense. Every engagement begins with a Growth Assessment, so the scope fits your stage.",
    items: [
      { name: "Systems & AI Audit", type: "One-off · 2–3 weeks", desc: "A clear map of your processes and the automations and AI that will pay back first.", list: ["Process and tool review", "Data and integration map", "AI opportunity assessment", "Prioritised automation roadmap"], cta: "Start with an audit" },
      { name: "CRM & Automation Build", type: "Project · 6–10 weeks", desc: "Your CRM, integrations and core automations designed, built and launched.", list: ["Everything in the Audit", "CRM set-up and data migration", "Integrations and core workflows", "First AI agent, team training"], cta: "Book a Growth Call", featured: true, badge: "Recommended" },
      { name: "AI & Automation Partnership", type: "Ongoing · monthly", desc: "A dedicated team adding new automations and AI capability every month.", list: ["New automations and AI agents", "OpsNav workflow management", "Monitoring, support and fixes", "Quarterly AI and systems review"], cta: "Talk to us" },
    ],
  },
  compare: {
    eyebrow: "Why Meriity for automation",
    title: ["Systems built for growth,", "not just for IT."],
    lead: "How Meriity compares with the usual alternatives.",
    cols: ["IT provider", "Freelance developer", "Meriity CRM & AI Automation"],
    rows: [
      ["Starts with your business process", "Sometimes", "Rarely", "Always"],
      ["Connected to marketing & sales", "Rarely", "Rarely", "Yes, the same team"],
      ["Custom AI agents", "Rarely", "Sometimes", "Yes, designed for your workflows"],
      ["Workflow management platform", "Third-party", "No", "OpsNav, implemented by Meriity"],
      ["Training & adoption", "Extra cost", "Rarely", "Included"],
      ["Ongoing improvement", "Support tickets", "Ad hoc", "New automations every month"],
    ],
  },
  proof: {
    eyebrow: "What changes",
    title: ["One enquiry.", "Two very different outcomes."],
    lead: "An example scenario for a professional services firm, before and after automation.",
    race: {
      label: "Time to first response, example scenario",
      caption: "Time to first response",
      before: { k: "Before", v: "2 days, 15 hrs" },
      after: { k: "After", v: "41 seconds" },
    },
    before: {
      title: "Before",
      items: [
        { t: "Friday, 7:40pm", v: "Enquiry lands in a shared inbox." },
        { t: "Monday, 11:15am", v: "Someone notices it and replies." },
        { t: "Monday, 2:00pm", v: "Details copied into a spreadsheet by hand." },
        { t: "Tuesday", v: "The prospect has already booked with a competitor." },
      ],
    },
    after: {
      title: "After",
      items: [
        { t: "Friday, 7:40pm", v: "Enquiry captured and recorded in the CRM." },
        { t: "Friday, 7:41pm", v: "AI replies, asks two qualifying questions and sends a booking link." },
        { t: "Friday, 8:05pm", v: "Consultation booked. Reminders scheduled automatically." },
        { t: "Monday, 9:00am", v: "Your team starts the week with a qualified, booked client and a summary ready." },
      ],
    },
  },
  fit: {
    eyebrow: "Who it's for",
    title: ["For businesses ready to", "work smarter."],
    yesTitle: "A strong fit if you…",
    yes: [
      "Get enquiries but struggle to follow up fast enough",
      "Have data spread across spreadsheets, inboxes and tools",
      "Want AI working in the business, not just being talked about",
      "Are growing, and manual processes are starting to crack",
    ],
    noTitle: "Probably not yet if you…",
    no: [
      { text: "Need general IT support or hardware" },
      { text: "Want software installed without changing how you work" },
      { text: "Haven't got a steady flow of enquiries yet (start with ", link: { label: "Growth Marketing", href: "/growth-marketing" }, after: ")" },
    ],
    industries: ["Law firms", "Healthcare & clinics", "Accounting & tax firms", "Finance & wealth management", "Professional services", "E-commerce brands"],
  },
  faq: {
    kicker: "FAQ",
    title: "CRM & AI automation questions.",
    items: [
      { q: "What is AI automation for business?", a: "AI automation uses AI agents and connected workflows to handle repeatable work, such as answering enquiries, qualifying leads, drafting documents and updating systems, so your team can focus on clients and decisions." },
      { q: "What is a CRM, and do we need one?", a: "A CRM (customer relationship management system) keeps every contact, enquiry, deal and conversation in one place. If leads arrive from more than one channel, or more than one person follows them up, a CRM usually pays for itself quickly." },
      { q: "Which CRM do you recommend?", a: "It depends on your size, budget and existing tools. We work with HubSpot, Salesforce and Zoho, among others, and recommend the one that fits how you work, not the one we prefer." },
      { q: "What is OpsNav?", a: "OpsNav is a purpose-built workflow automation and management platform from Meriity's partner product portfolio. It manages tasks, approvals and handovers across your team, and connects to your CRM so won work flows straight into delivery. Meriity implements and supports it for clients." },
      { q: "Is our data safe with AI?", a: "We use business-grade AI tools configured to protect your data, keep a human in the loop for important decisions, and document how AI is used, in line with the Australian Privacy Principles." },
      { q: "Will AI replace our staff?", a: "The aim is to remove repetitive work, not people. Most clients use the time saved to respond faster, serve more clients and grow without adding headcount as quickly." },
      { q: "How long does it take?", a: "An audit takes two to three weeks. A CRM and automation build typically takes six to ten weeks, with first automations often live within the first month." },
    ],
  },
  related: {
    title: "Explore other services",
    items: [
      { tag: "01 · Lead", title: "Fractional CMO", body: "Senior marketing leadership, without the full-time hire. →", href: "/fractional-cmo" },
      { tag: "02 · Position", title: "Brand Strategy", body: "Be chosen on value, not price. →", href: "/brand-strategy" },
      { tag: "03 · Attract", title: "Growth Marketing", body: "Search, AI visibility, performance and e-commerce. →", href: "/growth-marketing" },
    ],
  },
  contact: {
    kicker: "Next step",
    title: ["Ready to", "work smarter?"],
    body: "Book a Growth Call. In 30 minutes we'll look at where time and leads are being lost today, and the first automations worth building.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      extra: { name: "crm", label: "Current CRM (if any)", placeholder: "HubSpot, Zoho, spreadsheets…", prefix: "Current CRM" },
      message: { label: "What would you most like to automate?", placeholder: "Lead follow-up, admin, reporting…" },
    },
    source: "CRM & AI Automation",
    showMarquee: false,
    showVisit: false,
  },
};
