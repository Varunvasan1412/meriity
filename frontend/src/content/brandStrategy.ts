// Brand Strategy service page: copy from the client's meriity-brand-strategy.html (26 Nov), built on the shared
// service-page design (same system as Growth Marketing and Fractional CMO).
// Photos: Pexels, saved in /public/brand-strategy (ids noted next to each one).

export const brandStrategy = {
  meta: {
    title: "Brand Strategy Melbourne | Positioning, Messaging & Identity | Meriity",
    description:
      "Be chosen on value, not price. Meriity sharpens your positioning, story and identity into a brand system your team can use everywhere.",
  },
  hero: {
    // "Services" has no page yet, so it's plain text in the breadcrumb.
    crumbs: [{ label: "Home", href: "/" }, { label: "Services" }, { label: "Brand Strategy" }],
    eyebrow: "Brand Strategy",
    title: ["Be chosen on value,", "not price."],
    lead: "Meriity sharpens what makes you different and turns it into a brand people trust on sight: a clear position, a compelling story and an identity that shows up the same way everywhere.",
    ctas: [
      { label: "Book a Growth Call", href: "#contact" },
      { label: "See engagement options", href: "#models" },
    ],
    image: "/brand-strategy/brand-strategy-hero.jpg", // Pexels 6580554, cropped so the two people sit in the centre
    imageAlt: "Two brand designers reviewing printed identity samples and swatches at a studio table",
    imagePosition: "50% 12%",
    glanceTitle: "At a glance",
    glance: [
      { k: "Best for", v: "Businesses competing on price, or that have outgrown their brand" },
      { k: "What you get", v: "Positioning, messaging and a brand system your team can use" },
      { k: "Time to start", v: "Discovery begins within two weeks" },
      { k: "Works with", v: "Your designers and agencies, or Meriity's creative team" },
      { k: "Led by", v: "Melbourne Business School alumni with enterprise leadership experience" },
    ],
    statement: ["If you sound like everyone else,", "you'll be priced like everyone else."],
  },
  feature: {
    image: "/brand-strategy/brand-applied-desk.jpg", // Pexels 7970815: branded laptop and printed material on one desk
    alt: "A brand applied across a laptop screen and printed documents on a desk",
  },
  problem: {
    eyebrow: "Sound familiar?",
    title: ["Good business.", "Forgettable brand."],
    lead: "Most businesses are better than their brand suggests. When clients can't see the difference, they compare on the one thing they can see: price.",
    items: [
      { title: "You're competing on price", body: "Prospects shortlist you, then choose whoever is cheapest." },
      { title: "Hard to say what makes you different", body: "Your team describes the business five different ways." },
      { title: "The brand has fallen behind", body: "Your website and materials no longer reflect the business you've become." },
      { title: "Marketing isn't landing", body: "Campaigns run, but the message doesn't stick." },
    ],
  },
  shift: {
    eyebrow: "The shift",
    title: ["From one of many.", "To the obvious choice."],
    lead: "Most businesses sit in the crowded corner: similar message, similar look, compared on price. Strong positioning moves you to where clients choose on value.",
    points: [
      { k: "Clear position", v: "A reason to choose you that competitors can't copy." },
      { k: "Consistent story", v: "Everyone in the business tells it the same way." },
      { k: "Premium perception", v: "A look and feel that justifies your price." },
    ],
    map: {
      label: "Illustration: positioning map",
      axes: { top: "Value-led", bottom: "Price-led", left: "Generic", right: "Distinctive" },
      zone: "Clear choice",
      you: "You",
      // Competitors, as left/top percentages (the crowded, price-led corner).
      dots: [
        [22, 68],
        [29, 75],
        [33, 63],
        [17, 79],
        [38, 72],
        [25, 58],
        [41, 81],
      ],
      legend: { them: "Competitors", us: "Your business" },
    },
  },
  included: {
    eyebrow: "What's included",
    title: ["Strategy first.", "Then the identity."],
    lead: "Brand work that starts with the business, not the logo, so every creative decision has a commercial reason behind it.",
    items: [
      { icon: "search", title: "Market & customer insight", body: "Research into your customers, competitors and the decision your buyers actually make." },
      { icon: "target", title: "Positioning", body: "A clear, defensible answer to \"why you?\", built on what you genuinely do better." },
      { icon: "message", title: "Messaging & story", body: "Value proposition, key messages and proof points your whole team can use." },
      { icon: "identity", title: "Brand identity", body: "A refreshed or new identity: logo, colour, type and imagery that look the part." },
      { icon: "doc", title: "Brand guidelines", body: "A practical guide so every page, post and proposal stays consistent." },
      { icon: "arrow", title: "Rollout", body: "Website, profiles, proposals and sales materials brought into line with the new brand." },
    ],
  },
  system: {
    eyebrow: "The brand system",
    title: ["One identity.", "Everywhere you show up."],
    lead: "What you receive at the end: a complete system, applied to the places your clients actually meet you.",
    // kind "photo" tiles use an image; "logo" and "colour" are drawn in CSS.
    // The logo tile uses an invented sample brand, so no real company's mark is shown.
    tiles: [
      { kind: "photo", size: "lg", label: "Website", note: "Your homepage, in the new brand", image: "/brand-strategy/website-on-laptop.jpg", alt: "A business website open on a laptop", pos: "50% 45%" }, // Pexels 8524940
      { kind: "logo", label: "Logo & mark", note: "On a solid brand colour", sample: "Northbank", sampleSub: "Advisory" },
      { kind: "colour", label: "Colour", note: "Palette", swatches: [
        { name: "Ink", hex: "#14213D" },
        { name: "Coral", hex: "#EC565D" },
        { name: "Sand", hex: "#E9DFCF" },
        { name: "Mist", hex: "#F4F4F6" },
      ] },
      { kind: "photo", size: "w", label: "Stationery", note: "Business cards and letterhead", image: "/brand-strategy/stationery.jpg", alt: "A stack of printed business cards and stationery in warm brand colours", pos: "55% 45%" }, // Pexels 8250903
      { kind: "photo", label: "Social", note: "Post templates on a phone", image: "/brand-strategy/social-on-phone.jpg", alt: "A branded social post being viewed on a phone", pos: "40% 50%" }, // Pexels 5053851
      { kind: "photo", label: "Proposal", note: "Proposal and pitch cover", image: "/brand-strategy/proposal.jpg", alt: "A printed brand positioning document on a clipboard", pos: "65% 50%" }, // Pexels 8970685
      { kind: "photo", size: "w", label: "Environment", note: "Office signage and reception", image: "/brand-strategy/office-reception.jpg", alt: "An office reception with the company name on the wall", pos: "60% 55%" }, // Pexels 8236022
    ],
  },
  cred: {
    badge: "Melbourne Business School alumni",
    eyebrow: "Consulting-grade thinking",
    title: ["Commercial insight first.", "Creative second."],
    lead: "Meriity's founder and senior consultants are Melbourne Business School alumni, combining business-school strategy with more than 20 years of enterprise leadership. Your brand is built on that discipline: positioning grounded in how your market buys, then brought to life by a creative team.",
    image: "/brand-strategy/brand-workshop.jpg", // Pexels 8279233: positioning ideas on the wall, leadership in the room
    imageAlt: "Two leaders working through positioning ideas on sticky notes in a brand workshop",
    points: [
      { title: "Positioning with pricing power", body: "Tested against margin, competitors and the clients you want to win, not just what looks good." },
      { title: "Proven strategy frameworks", body: "Customer, competitor and category analysis, the way a strategy consultancy would approach it." },
      { title: "A senior bench, not a junior team", body: "Strategy led by business-school trained consultants, with a specialist creative team behind it." },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: ["From insight to identity."],
    lead: "A typical brand system runs over 12 weeks and follows the Meriity Growth Framework, with your leadership team involved at every decision point.",
    items: [
      { when: "Weeks 1–2", stage: "01 · Diagnose", title: "Listen and research", body: "Leadership interviews, customer insight and a review of every touchpoint and competitor." },
      { when: "Weeks 3–4", stage: "02 · Design", title: "Define the position", body: "Positioning, value proposition and messaging, agreed with your leadership team." },
      { when: "Weeks 5–8", stage: "03 · Build", title: "Create the identity", body: "Visual identity, guidelines and key templates, designed and refined with you." },
      { when: "Weeks 9–12", stage: "04 · Scale", title: "Roll it out", body: "Website, profiles and sales materials updated, and your team ready to use the brand well.", dark: true },
    ],
  },
  models: {
    eyebrow: "Engagement options",
    title: ["Three ways to work", "with us."],
    lead: "Start where it makes sense. Every engagement begins with a Growth Assessment, so the scope fits your stage.",
    items: [
      { name: "Brand Sprint", type: "One-off · 3–4 weeks", desc: "Positioning and messaging, ready for your team or designer to apply.", list: ["Customer and competitor insight", "Positioning statement", "Value proposition and key messages", "Leadership messaging workshop"], cta: "Start with a sprint" },
      { name: "Brand System", type: "One-off · 8–12 weeks", desc: "Strategy and a full identity, delivered as a complete, ready-to-use brand system.", list: ["Everything in the Brand Sprint", "Visual identity: logo, colour, type, imagery", "Brand guidelines", "Core templates: proposal, social, presentation"], cta: "Book a Growth Call", featured: true, badge: "Recommended" },
      { name: "Brand & Growth Partnership", type: "Ongoing · monthly", desc: "The brand built, then carried through every channel by one accountable team.", list: ["Everything in the Brand System", "Website and profile rollout", "On-brand content and campaigns every month", "Quarterly brand health review"], cta: "Talk to us" },
    ],
  },
  compare: {
    eyebrow: "Why Meriity for brand",
    title: ["Strategy and creative,", "in one place."],
    lead: "How Meriity's brand strategy compares with the usual alternatives.",
    cols: ["Design studio", "Freelance designer", "Meriity Brand Strategy"],
    rows: [
      ["Starts with business strategy", "Sometimes", "Rarely", "Always"],
      ["Positioning & messaging", "Sometimes", "Not included", "Yes, before any design"],
      ["Visual identity", "Yes", "Yes", "Yes"],
      ["Connected to marketing & growth", "Rarely", "No", "Yes, the same team runs it"],
      ["Rollout across channels", "Extra project", "Extra project", "Built in"],
      ["Measured by business outcomes", "Rarely", "No", "Yes"],
    ],
  },
  proof: {
    eyebrow: "Proof, not promises",
    title: ["A brand that shows up", "in the results."],
    case: {
      tag: "Photography & events · Melbourne",
      name: "Magic Frames",
      stat: "250+",
      body: "Quality leads from one seasonal campaign, built on a clear brand position for a new studio.",
      href: "https://www.meriity.com/case-study/professional-photography-videography/",
      image: "/results/magic-frames.jpg",
      imageAlt: "Magic Frames brand and campaign creative",
    },
    quote: {
      before: "Meriity has expertly managed Hills & Shores – Property Buyers' social media, SEO, and website, ",
      highlight: "boosting our online presence and business growth.",
      after: " Their proactive, data-driven strategies and tailored solutions make them a highly recommended digital partner!",
      name: "Arnab Nandi",
      role: "Founder & Director, Hills & Shores",
      photo: "/clients/arnab-nandi.jpg",
    },
  },
  fit: {
    eyebrow: "Who it's for",
    title: ["For businesses ready to", "stand apart."],
    yesTitle: "A strong fit if you…",
    yes: [
      "Are often compared on price, despite better work",
      "Have grown, and your brand hasn't caught up",
      "Are entering a new market or launching a new offer",
      "Have people describing the business in different ways",
    ],
    noTitle: "Probably not yet if you…",
    no: ["Only need a new logo, fast", "Aren't ready to make decisions about positioning", "Want design without the strategy behind it"],
    industries: ["Law firms", "Healthcare & clinics", "Accounting & tax firms", "Finance & wealth management", "Professional services", "E-commerce brands"],
  },
  faq: {
    kicker: "FAQ",
    title: "Brand strategy questions.",
    items: [
      { q: "What is brand strategy?", a: "Brand strategy defines who you're for, why you're the better choice and how you should come across. It shapes your positioning, messaging and identity, so clients understand your value before they compare on price." },
      { q: "How is brand strategy different from a logo?", a: "A logo is one expression of a brand. Strategy comes first: it decides what the brand needs to say and to whom. The identity is then designed to communicate that clearly." },
      { q: "Do you only work on new brands?", a: "No. Much of our work is refreshing established brands that have outgrown how they look and sound, while keeping the recognition they've already earned." },
      { q: "How long does a brand project take?", a: "A Brand Sprint takes three to four weeks. A full Brand System typically takes eight to twelve weeks, depending on scope and how quickly decisions are made." },
      { q: "How involved will we be?", a: "Closely. Your leadership team joins the key workshops, and you approve the positioning, messaging and identity at each stage before anything goes live." },
      { q: "How do you measure a brand's impact?", a: "Through business signals: enquiry quality, conversion rates, average deal size, pricing confidence and how consistently clients describe why they chose you." },
    ],
  },
  related: {
    title: "Explore other services",
    items: [
      { tag: "01 · Lead", title: "Fractional CMO", body: "Senior marketing leadership, without the full-time hire. →", href: "/fractional-cmo" },
      { tag: "03 · Attract", title: "Growth Marketing", body: "Search, AI visibility, content and media as one. →", href: "/growth-marketing" },
      { tag: "04 · Convert", title: "CRM & AI Automation", body: "Systems that turn interest into revenue. →", href: "/crm-ai-automation" },
    ],
  },
  contact: {
    kicker: "Next step",
    title: ["Ready to be", "chosen on value?"],
    body: "Book a Growth Call. In 30 minutes we'll look at how your brand is landing today, and where a sharper position could take you.",
    formTitle: "Book a Growth Call",
    submit: "Book a Growth Call",
    fields: {
      name: { label: "Your name", placeholder: "Jane Smith" },
      email: { label: "Work email", placeholder: "jane@business.com" },
      company: { label: "Business name", placeholder: "Smith & Co" },
      phone: { label: "Phone (optional)", placeholder: "Best number to reach you" },
      message: { label: "What would you like your brand to achieve?", placeholder: "A few words on your goals" },
    },
    source: "Brand Strategy",
    showMarquee: false,
    showVisit: false,
  },
};
