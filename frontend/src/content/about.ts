// About page copy. Facts come from the home page content and meriity.com.
// Items marked `placeholder: true` are awaiting real client material — never invent them.

export const aboutHero = {
  label: "Who we are",
  lines: ["Trust", "builders"],
  cta: { label: "Let's work", href: "/#contact" },
};

// Leave empty to show the animated chevron fallback. Put files in frontend/public/video/.
export const aboutVideo = {
  mp4: "/video/about-hero-v2.mp4",
  webm: "",
  poster: "/video/about-hero-v2.jpg",
  need: "A slow, cinematic brand film: the team at work in Carlton, screens, whiteboards.",
};

export const aboutStory = {
  label: "About us",
  text: "Every touchpoint tells a story, and at Meriity we make sure it's one people trust. From strategy to execution, we bring brand, websites and marketing together, so the business customers find online is the business you really are.",
  tags: ["Melbourne", "Growth partner"],
  founder: {
    name: "Deepesh Edappara",
    role: "Founder, Meriity",
    initials: "DE",
    line: "Founder-led by a Melbourne Business School alumnus, bringing business strategy to brand and marketing, with a dedicated team that delivers every single month.",
    partnersLabel: "Certified partners",
    partners: ["Google", "Meta", "Shopify", "Salesforce"],
  },
  cards: [
    { title: "Measurable", sub: "Client retention", value: 100, suffix: "%", body: "Clients stay because the work shows up in their numbers." },
    { title: "Focused", sub: "Conversion rates", value: 3, suffix: "X", body: "Enquiries and sales, not vanity clicks and impressions." },
  ],
  feature: {
    title: "Strategy-first",
    sub: "Senior-led growth",
    heading: "Brands people trust on sight",
    cta: { label: "Book a Growth Call", href: "/#contact" },
  },
};

export const vision = {
  lines: ["Built on trust,", "not hype"],
  milestones: [
    { tag: "Founded", pill: "Founder-led", need: "Portrait of Deepesh Edappara, founder." },
    { tag: "Grounded", pill: "Carlton, VIC", need: "The Carlton office, or the team at work." },
    { tag: "Certified", pill: "Google · Meta · Shopify", need: "Team photo, or the partner badges on a wall." },
  ],
};

export const method = {
  label: "Method",
  lines: ["How we", "work"],
  steps: [
    { name: "Assess & Diagnose", body: "A full Trust Check of every customer touchpoint, so we know exactly where trust breaks." },
    { name: "Build the Foundations", body: "Website, tracking, Google Business Profile and CRM, set up properly before a dollar goes on ads." },
    { name: "Grow, Report & Refine", body: "SEO, content, social and campaigns every month, with plain-English reporting on what's working." },
  ],
  video: { mp4: "/video/about-method-v2.mp4", poster: "/video/about-method-v2.jpg" },
  need: "A looping film of the six-stage growth framework.",
};

export const values = {
  label: "Values",
  title: "Core principles",
  rows: [
    ["Trust", "Clarity", "Consistency", "Ownership"],
    ["Strategy", "Craft", "Partnership", "Honesty"],
    ["Momentum", "Precision", "Curiosity", "Care"],
    ["Transparency", "Impact", "Simplicity", "Accountability"],
  ],
};

export const feedback = {
  label: "Testimonials",
  lines: ["Client", "feedback", "that matters"],
  // Client and partner wordmarks shown as type until real logo files are supplied.
  marks: [
    "VK Lawyers",
    "Hills and Shores",
    "Probiz Finance",
    "WealthStreet",
    "MiBike Australia",
    "MagicFrames",
    "Google Partner",
    "Meta Partner",
    "Shopify Partner",
  ],
};

export const team = {
  label: "Team",
  lines: ["Meet the", "powerhouse"],
  members: [
    { name: "Deepesh Edappara", role: "Founder", need: "Portrait of Deepesh.", placeholder: false },
    { name: "[Team member]", role: "[Role]", need: "Team portrait.", placeholder: true },
    { name: "[Team member]", role: "[Role]", need: "Team portrait.", placeholder: true },
    { name: "[Team member]", role: "[Role]", need: "Team portrait.", placeholder: true },
    { name: "[Team member]", role: "[Role]", need: "Team portrait.", placeholder: true },
    { name: "[Team member]", role: "[Role]", need: "Team portrait.", placeholder: true },
  ],
};

export const workWith = { text: "Work with Meriity", href: "/#contact" };

// ---------------------------------------------------------------------------------------------
// About page v2: copy from the client's meriity-about.html (25 Nov). The sections above belong to
// the previous About page (kept, with its videos in /public/video, for use elsewhere).
// Photos are Pexels stock in /public/about/ (the HTML only had placeholders): the Pexels id is noted.
// ---------------------------------------------------------------------------------------------
export const aboutV2 = {
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "About Us" }],
    eyebrow: "About Meriity",
    title: ["A growth partner,", "built to last."],
    lead: "Founded in Melbourne in 2022, Meriity brings business-school strategy, enterprise discipline and modern marketing together, so ambitious businesses can grow on the thing that matters most: trust.",
    ctas: [
      { label: "Book a Growth Call", href: "#contact" },
      { label: "Our story", href: "#story" },
    ],
    image: "/about/melbourne-twilight.jpg", // Pexels 18163161: Melbourne skyline and Princes Bridge at dusk
    imageAlt: "Melbourne skyline at dusk",
    glance: {
      title: "Meriity at a glance",
      tag: "Since 2022",
      kpis: [
        { label: "Enterprise leadership", value: "20+", note: "years behind every plan" },
        { label: "Growth partnerships", value: "10+", note: "ongoing clients" },
        { label: "Specialist industries", value: "6", note: "where trust decides" },
        { label: "Certified platforms", value: "4", note: "Google · Meta · Shopify · Salesforce" },
      ],
      place: "Carlton, Melbourne · Australia",
    },
    statement: ["We don't do marketing in isolation.", "We build growth systems."],
  },
  story: {
    eyebrow: "Our story",
    title: ["Started with one question:", "why doesn't marketing prove its worth?"],
    paragraphs: [
      "Meriity was founded in Melbourne in 2022 by a Melbourne Business School alumnus with more than 20 years of enterprise leadership across aviation, insurance and banking.",
      "Working inside large organisations showed what good looks like: clear strategy, disciplined planning, connected systems and decisions made on evidence. Growing businesses rarely had access to that. They had suppliers doing tasks, not partners owning results.",
      "Meriity was built to close that gap. Today it is a team of strategists and specialists, including senior consultants who are also Melbourne Business School alumni, running one repeatable framework for every client.",
    ],
    image: "/about/team-whiteboard.jpg", // Pexels 5257577: two colleagues planning at a whiteboard
    imageAlt: "Two colleagues planning a strategy at a whiteboard",
    badge: { value: "2022", label: "Founded in Melbourne" },
  },
  journey: {
    eyebrow: "Our journey",
    title: ["Then. Now.", "Next."],
    lead: "A young company with a long-term view, built on more than 20 years of enterprise experience.",
    steps: [
      { key: "Then · 2022", title: "Founded in Melbourne", body: "Started by a Melbourne Business School alumnus with one belief: marketing should be measured in business results, not activity." },
      {
        key: "Now",
        title: "Fractional CMO & Growth Partner",
        body: "Strategy, brand, growth marketing and automation, delivered as one partnership and led by business-school trained consultants.",
        stats: [
          { value: "4", label: "services" },
          { value: "1", label: "framework" },
          { value: "6", label: "industries" },
        ],
      },
      { key: "Next", title: "Australia and beyond", body: "Taking the Meriity Growth Framework to more industries and new markets, including the United States." },
    ],
  },
  drives: {
    eyebrow: "What drives us",
    srTitle: "Vision, mission and promise",
    rows: [
      { n: "01", key: "Our vision", before: "A world where great businesses are chosen on ", em: "value,", after: " not price." },
      { n: "02", key: "Our mission", before: "To help ambitious businesses ", em: "grow on trust,", after: " with consulting-grade strategy, connected systems and marketing that proves its worth." },
      { n: "03", key: "Our promise", before: "Trust, ", em: "at scale.", after: "", big: true },
    ],
  },
  values: {
    eyebrow: "Our values",
    title: ["How we behave", "when nobody's watching."],
    lead: "Six values guide how we work with clients and with each other.",
    items: [
      { title: "Integrity first", body: "We say what we'll do, do what we say, and tell you when something isn't working." },
      { title: "Transparent by default", body: "Open numbers, clear scope and plain-English reporting. No black boxes." },
      { title: "Rigour over guesswork", body: "Strategy, data and testing before opinion, including our own." },
      { title: "Own the outcome", body: "We measure ourselves on your results, not on tasks completed." },
      { title: "Partners, not vendors", body: "We think like part of your team, because that's how growth happens." },
      { title: "Always learning", body: "Search, AI and platforms change monthly. So do our playbooks." },
    ],
  },
  process: {
    eyebrow: "How we run the company",
    title: ["Built on process.", "Not on personalities."],
    lead: "Great results shouldn't depend on one person having a good month. Meriity runs on a documented operating system, so every client gets the same quality, every time, whoever is on the team.",
    points: [
      { title: "Documented playbooks", body: "Every service delivered from a written, tested playbook." },
      { title: "Two-person quality checks", body: "Strategy, content and campaigns reviewed before they go live." },
      { title: "Workflow-managed delivery", body: "Tasks, approvals and deadlines tracked in OpsNav, not in inboxes." },
      { title: "Continuity built in", body: "Shared documentation means no knowledge walks out the door." },
    ],
    osTitle: "The Meriity operating system",
    layers: [
      { title: "Strategy", body: "Meriity Growth Framework" },
      { title: "Planning", body: "90-day plans · KPI scorecards" },
      { title: "Delivery", body: "Playbooks · SOPs · OpsNav workflows" },
      { title: "Quality", body: "Checklists · peer review · testing" },
      { title: "Reporting", body: "Live dashboards · monthly reviews" },
      { title: "Improvement", body: "Quarterly reviews · playbook updates" },
    ],
  },
  team: {
    badge: "Melbourne Business School alumni",
    eyebrow: "Our team",
    title: ["Senior strategy.", "Specialist delivery."],
    lead: "Meriity's founder and senior consultants are Melbourne Business School alumni, combining business-school strategy with more than 20 years of enterprise leadership across aviation, insurance and banking. Behind them is a specialist team in strategy, search, paid media, content, design, CRM and automation.",
    image: "/about/team-workshop.jpg", // Pexels 4623476: team workshop with sticky notes
    imageAlt: "A team in a planning workshop in front of a wall of sticky notes",
    points: [
      { title: "Strategy leads", body: "Business-school trained consultants who own your plan and your results." },
      { title: "Channel specialists", body: "Search, paid media, social, content and design experts, each deep in their craft." },
      { title: "Systems and automation", body: "CRM, analytics and AI specialists who connect it all and keep it running." },
    ],
  },
  why: {
    eyebrow: "Why choose Meriity",
    title: ["Nothing hidden.", "Everything measured."],
    lead: "Trust is our product, so we hold ourselves to the standard we help clients reach. Here's what that means in practice.",
    items: [
      { icon: "spark", title: "Consulting-grade strategy", body: "Business-school thinking applied to your growth, without consulting fees." },
      { icon: "person", title: "One accountable partner", body: "Strategy, brand, marketing and systems from one team, with one lead." },
      { icon: "cycle", title: "Process, not personality", body: "Documented playbooks and quality checks, so results never depend on one person." },
      { icon: "lock", title: "You own everything", body: "Accounts, data, content and creative stay in your business's name." },
      { icon: "chart", title: "Full visibility", body: "A live dashboard, plain-English monthly reports and quarterly strategy reviews." },
      { icon: "check", title: "Honest advice", body: "We'll tell you what not to spend on, even when it's in our scope.", link: { label: "See our results →", href: "/#results" } }, // client: /industries#cases
    ],
  },
  partners: {
    eyebrow: "Partners & certifications",
    title: ["Certified on the platforms", "that matter."],
    // The HTML's lead here is a note to the developer ("badges and logos to be added…"), so it isn't shown.
    logos: [
      { name: "Google Partner", src: "/partners/google.svg", h: 30 },
      { name: "Meta Business Partner", src: "/partners/meta.svg", h: 24 },
      { name: "Shopify Partner", src: "/partners/shopify.svg", h: 32 },
      { name: "Salesforce", src: "/partners/salesforce.svg", h: 50 },
      { name: "OpsNav", src: "", note: "Partner product" }, // no OpsNav logo file yet: shown as a wordmark
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "About Meriity.",
    items: [
      { q: "Where is Meriity based?", a: "Meriity is based in Carlton, Melbourne, and works with clients across Australia, with plans to expand into the United States." },
      { q: "Is Meriity an agency or a consultancy?", a: "Both, by design. Meriity is a fractional CMO and growth partner: consulting-grade strategy and leadership, with a specialist team that delivers the work." },
      { q: "Who will work on my account?", a: "A senior strategy lead who owns your plan and results, supported by channel and systems specialists. You'll always know who is responsible for what." },
      { q: "How do you keep quality consistent?", a: "Every service runs from documented playbooks, with two-person quality checks and workflow-managed delivery, so quality doesn't depend on any one individual." },
      { q: "What size businesses do you work with?", a: "Mostly established small and mid-sized businesses that are ready to grow, from specialist practices to multi-location firms and e-commerce brands." },
      { q: "Are you hiring?", a: "We're always interested in talented strategists and specialists. Visit our careers page to see current roles." },
    ],
  },
  contact: {
    kicker: "Next step",
    title: ["Let's build something", "that lasts."],
    body: "Book a Growth Call. In 30 minutes we'll get to know your business, your goals and where Meriity can help.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      website: { label: "Website", placeholder: "yourbusiness.com" },
      message: { label: "What would you like to grow?", placeholder: "A few words is fine" },
    },
    source: "About page",
  },
};
