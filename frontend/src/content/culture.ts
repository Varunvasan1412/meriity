// Our Culture page (/culture), from the client's meriity-culture.html (28 Nov). Copy is verbatim from the HTML.

export const culture = {
  meta: {
    title: "Our Culture: The Meriity Way | Meriity",
    description:
      "The Meriity Way: the beliefs, values and working rhythm behind every client result, how we grow our people, and where we're going.",
  },
  hero: {
    crumbs: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
    here: "Our Culture",
    eyebrow: "Our culture",
    title: ["The Meriity", "Way."],
    lead: "How we think, how we work and how we grow together. The culture behind every client result, and the reason good people do their best work here.",
    primary: { label: "See open roles", href: "/careers#roles" },
    secondary: { label: "About Meriity", href: "/about" },
    purpose: {
      k: "Our purpose",
      // text: ["Help good businesses grow by making their", "trust visible."],  (before 1 Dec)
      text: ["Help ambitious businesses grow by making their", "trust visible."],
      note: "Everything in our culture exists to serve that purpose, for our clients and for each other.",
    },
  },
  manifesto: {
    eyebrow: "What we believe",
    title: ["Six lines we", "live by."],
    lead: "No poster on the wall. Just the standards we hold each other to, every day.",
    items: [
      "We'd rather be useful than busy.",
      "We say what we'll do. Then we do it.",
      "Results over activity. Always.",
      "The best idea wins, wherever it comes from.",
      "We'll tell a client what not to spend on.",
      "We leave every account better than we found it.",
    ],
  },
  values: {
    eyebrow: "Our values in practice",
    title: ["Values are what", "we do."],
    lead: "Six values guide how we work with clients and with each other. Here is what each one looks like on a normal Tuesday.",
    k: "In practice",
    items: [
      { title: "Integrity first", points: ["We raise problems early, before the client finds them.", "We only promise what we can deliver, and then deliver it."] },
      { title: "Transparent by default", points: ["Clients own their accounts, data and creative.", "We report in plain English, good news or bad."] },
      { title: "Rigour over guesswork", points: ["Every plan starts with Discover, not assumptions.", "We test and measure, then scale what works."] },
      { title: "Own the outcome", points: ["We measure ourselves in leads and revenue, not tasks.", "If something isn't working, we change it."] },
      { title: "Partners, not vendors", points: ["We think like part of the client's team.", "We recommend what's right, even when it isn't the easy sale."] },
      { title: "Always learning", points: ["We try new tools and AI early, and share what we learn.", "Our playbooks are updated every quarter."] },
    ],
  },
  rhythm: {
    eyebrow: "How we work together",
    title: ["A rhythm that", "keeps us sharp."],
    lead: "Great results shouldn't depend on one person having a good month. A simple, steady rhythm keeps quality high for every client, every time.",
    items: [
      { when: "Every week", title: "Clear priorities", body: "Tasks, approvals and deadlines planned and tracked in OpsNav, not lost in inboxes." },
      { when: "Every piece of work", title: "Two sets of eyes", body: "Strategy, content and campaigns are peer-reviewed before they go live." },
      { when: "Every month", title: "Client reviews", body: "Results reviewed with each client in plain English, with the next moves agreed." },
      { when: "Every quarter", title: "Step back, then sharpen", body: "Strategy reviews for clients, and playbook updates for us, so we keep getting better." },
    ],
  },
  grow: {
    eyebrow: "How we grow people",
    title: ["Grow your craft.", "Grow with us."],
    lead: "We invest in people because our clients' results depend on them. Learning is part of the job, not something squeezed in after hours.",
    items: [
      { title: "Learn from senior people", body: "Work alongside leaders with business-school training and enterprise experience. Strategy is part of everyone’s job." },
      { title: "Ownership, early", body: "Own real accounts and real decisions as soon as you are ready, with support when you need it." },
      { title: "Certified and current", body: "Paid Google, Meta and HubSpot certifications, and time set aside to learn new tools properly." },
      { title: "Meriity Academy", body: "Our training and development division, launching in 2027 to grow the next generation of growth marketers.", soon: "Coming 2027" },
    ],
  },
  give: {
    eyebrow: "Giving back",
    title: "My Marketing Circle.",
    body: [
      "Our social impact initiative: a community where business owners and aspiring founders learn smarter marketing together, through a podcast, networking events, fireside chats and workshops.",
      "It's how we share what we know beyond our client list, and how our team stays close to the people we exist to help.",
    ],
    cta: { label: "Visit My Marketing Circle", href: "https://www.mymarketingcircle.com/" },
    four: [
      { k: "Connect", v: "Meet business owners who are building too." },
      { k: "Learn", v: "Practical marketing, without the jargon." },
      { k: "Collaborate", v: "Share ideas, referrals and opportunities." },
      { k: "Grow", v: "Leave every session with something to act on." },
    ],
  },
  road: {
    eyebrow: "Where we're going",
    title: ["Built to last.", "Built to grow."],
    lead: "We are a young company with a long-term view. Here is where we're heading, and why there's never been a better time to join.",
    items: [
      { year: "2022", title: "Founded in Melbourne", body: "Started with one belief: marketing should be measured in business results, not activity." },
      { year: "2027", title: "Meriity Academy", body: "A training and development division to grow talent inside and beyond Meriity." },
      { year: "2029", title: "A certified methodology", body: "The Meriity Growth Framework becomes a certified, teachable methodology." },
      { year: "2030", title: "1,000 businesses, 4 countries", body: "Helping 1,000 businesses grow on trust, across four countries." },
    ],
  },
  join: [
    { k: "Join us", title: "Do the best work of your career.", body: "See our open roles, or introduce yourself to our talent network.", cta: "See open roles →", href: "/careers#roles", tone: "red" },
    { k: "Work with us", title: "Want a partner who works like this?", body: "Book a Growth Call and see how we'd approach your business.", cta: "Book a Growth Call →", href: "/#contact", tone: "navy" },
  ],
};
