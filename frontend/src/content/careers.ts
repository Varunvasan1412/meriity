// Careers page (/careers), from the client's meriity-careers.html (28 Nov). Copy is verbatim from the HTML.
// The case-study cards link to the new /case-studies/<slug> pages instead of the old site (old links kept in comments).

export const careers = {
  meta: {
    title: "Careers at Meriity | Digital Marketing Jobs in Melbourne",
    description:
      "Build your career at Meriity, a Melbourne growth consultancy. Great culture, real client results and room to grow. See our open roles in digital marketing, SEO and content.",
  },
  hero: {
    crumbs: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
    here: "Careers",
    eyebrow: "Careers at Meriity",
    title: ["Do the best work", "of your career."],
    lead: "Meriity is a Melbourne growth consultancy. We help ambitious businesses grow through strategy, creativity and AI, and we're building a team where talented people do the best work of their careers.",
    primary: { label: "See open roles", href: "#roles" },
    // secondary: { label: "Our culture", href: "#culture" }, // HTML: jumps to the culture section below
    secondary: { label: "Our culture", href: "#culture" },
    fact: { k: "Questions about working with us?", email: "careers@meriity.com" },
    image: "/about/team-workshop.jpg",
    imageAlt: "Team collaborating in a bright office",
  },
  culture: {
    eyebrow: "Our culture",
    title: ["Great people.", "Great work."],
    lead: "Ambitious about results, curious about what's next and genuinely good to each other. It isn't a poster on the wall. It's how we work every day.",
    // statement: ["Our purpose is simple: help good businesses grow by making their", ...]  (before 1 Dec)
    statement: ["Our purpose is simple: help ambitious businesses grow by making their", "trust visible", ". Doing that well takes sharp thinking, fresh ideas and a team that genuinely cares."],
    items: [
      { title: "Client value first", body: "Every piece of work faces one test: did it help the client grow?" },
      { title: "Every voice counts", body: "Small team, open doors. The best idea wins, wherever it comes from." },
      { title: "Curious by nature", body: "We try new tools and AI early, then turn what works into better results for clients." },
      { title: "We back each other", body: "Honest feedback, real support and time to celebrate the wins together." },
    ],
  },
  work: {
    eyebrow: "Work you'll be part of",
    title: ["Real results.", "New ideas."],
    lead: "Your work won't disappear into a queue. You'll help law firms, financial advisers, property specialists and growing brands win more clients, and you'll see the difference it makes.",
    cases: [
      // href: "https://www.meriity.com/case-study/leading-law-firm-in-melbourne/"
      { tag: "Legal · SEO", n: "5×", l: "organic traffic", c: "VK Lawyers", href: "/case-studies/vk-lawyers" },
      // href: "https://www.meriity.com/case-study/property-buyers-agents/"
      { tag: "Buyer's agency · Search & social", n: "400+", l: "monthly website visits, up from 69", c: "Hills & Shores", href: "/case-studies/hills-and-shores" },
      // href: "https://www.meriity.com/case-study/business-finance-solutions/"
      { tag: "Finance · SEO & content", n: "300+", l: "daily website visits, up from 77", c: "Probiz Finance", href: "/case-studies/probiz-finance" },
      // href: "https://www.meriity.com/case-study/professional-photography-videography/"
      { tag: "Events · Campaigns", n: "250+", l: "quality leads from one campaign", c: "Magic Frames", href: "/case-studies/magic-frames" },
    ],
    caseCta: "Read the case study →",
    innoK: "We build, too",
    inno: [
      { title: "OpsNav ↗", body: "Our own CRM and workflow platform, built for growing businesses.", href: "https://www.opsnav.com" },
      { title: "AI automation →", body: "AI agents and workflows that follow up leads and cut client admin.", href: "/crm-ai-automation" },
      { title: "My Marketing Circle ↗", body: "Our community for business owners: podcast, events and workshops.", href: "https://www.mymarketingcircle.com/" },
    ],
    all: { label: "See all our case studies →", href: "/case-studies" },
  },
  perks: {
    eyebrow: "Why you'll love it here",
    title: ["Grow faster.", "Feel valued."],
    lead: "What you can expect from us, from your very first week.",
    // ic: line icons drawn in Careers.tsx (28 Nov: replaced the HTML's emoji); img/alt: photos from the photo-card try, not shown in the current layout (option C)
    items: [
      { ic: "growth", img: "/partner/team-office.jpg", alt: "A senior colleague coaching a team member at her laptop", /* was the 📈 emoji */ title: "Grow your career", body: "Real responsibility early, honest feedback and clear steps up." },
      { ic: "learn", img: "/crm-ai-automation/process-mapping-workshop.jpg", alt: "Team learning together in a workshop", /* was the 🎓 emoji */ title: "Learn every week", body: "A learning budget, plus paid Google, Meta and HubSpot certifications." },
      { ic: "compass", img: "/fractional-cmo/senior-consultants.jpg", alt: "Senior consultants reviewing work around a table", /* was the 🧭 emoji */ title: "Senior mentors", body: "Learn directly from leaders with business-school and enterprise backgrounds." },
      { ic: "home", img: "/shift/customer-research.jpg", alt: "Working from a laptop with a coffee, away from the office", /* was the 🏡 emoji */ title: "Flexible work", body: "Hybrid and flexible hours, built around great client work." },
      { ic: "tools", img: "/crm-ai-automation/team-crm-dashboard.jpg", alt: "Team working with dashboards on a large screen", /* was the 🤖 emoji */ title: "Modern tools", body: "The best AI and marketing tools, and the time to master them." },
      { ic: "celebrate", img: "/growth-framework/strategy-whiteboard.jpg", alt: "Team laughing together during a session", /* was the 🎉 emoji */ title: "Team moments", body: "Team days, shout-outs and proper celebrations when we win." },
    ],
  },
  roles: {
    eyebrow: "Open roles",
    title: ["Join", "the team."],
    countLabel: "open roles",
    apply: "Apply",
    empty: "No open roles in this location right now. Introduce yourself below and we'll be in touch.",
    items: [
      { id: "dm-lead", title: "Digital Marketing Lead", body: "Own a portfolio of client accounts, from strategy to results. Lead SEO and content team members, partner with design and web, and be the person clients rely on.", tags: ["Full-time"] },
      { id: "dm-exec-seo", title: "Digital Marketing Executive, SEO", body: "Help clients get found on Google and in AI answers, from technical audits and local SEO to content and reporting.", tags: ["Full-time"] },
      { id: "dm-exec-content", title: "Digital Marketing Executive, Content", body: "Write the words that help clients get chosen: service pages, articles, case studies, emails and social posts.", tags: ["Full-time"] },
      { id: "dm-intern", title: "Digital Marketing Intern", body: "Learn the craft on real client work across SEO, content, social and analytics, with a mentor beside you.", tags: ["Internship"] },
    ],
  },
  talent: {
    eyebrow: "Talent network",
    title: ["Don't see your role?", "Introduce yourself."],
    lead: "Great people don't always arrive on schedule. If you're talented and curious about digital marketing, SEO, content, design, web or automation, tell us about yourself. We'll be in touch when the right role opens.",
    areas: ["Digital marketing", "SEO & AI search", "Content", "Design", "Web development", "CRM & automation", "Other"],
    locations: ["Yes", "Relocating to Melbourne"],
    submit: "Join the talent network",
    ok: "Thanks for introducing yourself. We'll be in touch when a role fits.",
  },
  modal: {
    k: "Apply",
    body: "It takes about five minutes. We read every application and reply to everyone.",
    submit: "Submit application",
    ok: "Application received. Thank you. We'll be in touch within a few working days.",
  },
  fields: {
    name: "Full name",
    email: "Email",
    phone: "Phone",
    location: "Current location",
    area: "Area of interest",
    based: "Based in Melbourne?",
    linkedin: "LinkedIn profile",
    linkedinPh: "https://linkedin.com/in/…",
    cv: "CV (PDF or Word)",
    note: "Why this role? (a few lines)",
  },
};
