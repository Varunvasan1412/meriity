// Legal pages (30 Nov): Terms & Conditions, Privacy Policy and Cookie Policy. Wording is taken as-is from the
// live pages on www.meriity.com (/term-conditions/, /privacy-policy/, /cookie-policy/); only the layout is new.
// In paragraph text, [label](href) becomes a link.

export type LegalBlock =
  | { p: string }
  | { ul: string[] }
  | { note: string }
  | { cards: { title: string; body: string; tools?: string }[] };

export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

export type LegalDoc = {
  slug: "terms" | "privacy" | "cookie-policy";
  href: string;
  tab: string;
  meta: { title: string; description: string };
  title: [string, string];
  lead: string;
  intro?: string[];
  facts: { k: string; v: string; href?: string }[];
  sections: LegalSection[];
  contact: { id: string; title: string; body: string; lines: { k: string; v: string; href?: string }[] };
};

const address = "Suite 100, 135 Cardigan Street, Carlton VIC 3053";
const email = { k: "Email", v: "info@meriity.com", href: "mailto:info@meriity.com" };
const website = { k: "Website", v: "www.meriity.com", href: "https://www.meriity.com" };

export const legalShared = {
  crumbs: [{ label: "Home", href: "/" }],
  crumbHere: "Legal",
  eyebrow: "Legal",
  factsK: "At a glance",
  tocK: "On this page",
  questions: { k: "Questions?", label: "info@meriity.com", href: "mailto:info@meriity.com" },
  others: { eyebrow: "Legal", title: ["Our other", "policies."] as [string, string] },
};

export const terms: LegalDoc = {
  slug: "terms",
  href: "/terms",
  tab: "Terms & Conditions",
  meta: {
    title: "Terms & Conditions | Meriity",
    description: "The terms that govern your use of the Meriity website and our services.",
  },
  title: ["Terms &", "Conditions."],
  lead:
    "Please read these Terms and Conditions carefully before using this website. By accessing or using this site and our services, you agree to comply with and be bound by the following terms. If you do not agree with these Terms, please refrain from using the website or engaging our services.",
  facts: [
    { k: "Effective date", v: "17/04/2025" },
    { k: "Business name", v: "Meriity Pty Ltd" },
    { k: "Website", v: "www.meriity.com", href: "https://www.meriity.com" },
    { k: "Location", v: "Melbourne, Australia" },
  ],
  sections: [
    {
      id: "general",
      title: "General",
      blocks: [
        {
          p: "This website is owned and operated by Meriity Pty Ltd (“Meriity”, “we”, “our”, or “us”). These Terms & Conditions govern your use of our website and services, including all content, tools, and digital marketing, automation, e-commerce, and web development services offered by Meriity. These terms apply to all users, including but not limited to clients, browsers, vendors, and contributors of content.",
        },
      ],
    },
    {
      id: "services",
      title: "Our Services",
      blocks: [
        { p: "Meriity is a Melbourne-based marketing and technology agency that provides:" },
        {
          ul: [
            "Digital Marketing & Performance Solutions",
            "E-Commerce & Marketplace Strategy",
            "Automation & CRM Integration",
            "Web & Mobile Design and Development",
            "Branding & UI/UX Consulting",
          ],
        },
        { p: "Each service engagement will be governed by a written proposal, agreement, or contract, detailing deliverables, timelines, and payment terms." },
      ],
    },
    {
      id: "use",
      title: "Use of Website",
      blocks: [
        { p: "By using our website, you agree not to:" },
        {
          ul: [
            "Use the website in any unlawful manner or in violation of any applicable laws or regulations.",
            "Transmit any harmful or malicious code, files, or scripts.",
            "Attempt to gain unauthorised access to the site, servers, or systems.",
            "Copy or reproduce any materials without written permission from Meriity.",
          ],
        },
      ],
    },
    {
      id: "quotes",
      title: "Quotations & Proposals",
      blocks: [
        {
          p: "All proposals and quotes provided by Meriity are valid for 14 days unless stated otherwise. Any changes to project scope, objectives, or deliverables after acceptance may result in additional charges.",
        },
      ],
    },
    {
      id: "payments",
      title: "Payments",
      blocks: [
        {
          ul: [
            "All services are invoiced as per the payment schedule outlined in the proposal or agreement.",
            "Payments are due within 7 to 14 days from the date of invoice, unless otherwise agreed.",
            "Overdue accounts may attract late fees and/or suspension of services.",
            "All prices are in AUD and may be subject to GST.",
          ],
        },
      ],
    },
    {
      id: "client",
      title: "Client Responsibilities",
      blocks: [
        { p: "Clients are responsible for:" },
        {
          ul: [
            "Providing all required materials, feedback, and access in a timely manner.",
            "Ensuring the content provided does not infringe on any third-party rights.",
            "Reviewing and approving work within agreed timeframes.",
            "Delays in approvals or deliverables from the client’s side may affect timelines and incur additional charges.",
          ],
        },
      ],
    },
    {
      id: "ip",
      title: "Intellectual Property",
      blocks: [
        {
          ul: [
            "All intellectual property created by Meriity during a project remains the property of Meriity until full payment is received.",
            "Upon full payment, ownership of the final deliverables (e.g., website, designs, reports) is transferred to the client.",
            "Meriity retains the right to showcase work in portfolios or promotional materials unless agreed otherwise in writing.",
          ],
        },
      ],
    },
    {
      id: "third-party",
      title: "Third-Party Tools & Integrations",
      blocks: [
        {
          p: "Some of our services rely on third-party tools and platforms (e.g. Google, Meta, Shopify, WordPress, CRMs, etc.). Meriity is not liable for changes, limitations, downtimes, or policy breaches related to these platforms. Any costs associated with third-party tools or subscriptions are the client’s responsibility unless specified in the agreement.",
        },
      ],
    },
    {
      id: "results",
      title: "Service Performance & Results",
      blocks: [
        {
          p: "While Meriity uses best practices, proven strategies, and data-driven decisions, we do not guarantee specific outcomes such as search engine rankings, lead volumes, or revenue increases. Many external factors can influence performance, including market conditions, competitor actions, and platform changes.",
        },
      ],
    },
    {
      id: "termination",
      title: "Cancellations & Termination",
      blocks: [
        {
          ul: [
            "Ongoing services can be terminated with 30 days written notice by either party.",
            "Fixed-scope projects cancelled mid-way will be invoiced based on the work completed to date.",
            "Meriity reserves the right to cancel a service agreement in cases of non-payment, abusive conduct, or breach of terms.",
          ],
        },
      ],
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      blocks: [
        {
          p: "To the maximum extent permitted by law, Meriity shall not be liable for any indirect, incidental, or consequential damages, loss of profits, or data loss resulting from the use of our services or website.",
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      blocks: [
        {
          p: "We are committed to protecting your privacy. Please refer to our [Privacy Policy](/privacy) for detailed information on how we collect, use, and protect your data.",
        },
      ],
    },
    {
      id: "amendments",
      title: "Amendments to Terms",
      blocks: [
        {
          p: "Meriity reserves the right to modify these Terms & Conditions at any time. Any changes will be posted on this page with an updated revision date. Continued use of the website or services indicates your acceptance of the updated terms.",
        },
      ],
    },
    {
      id: "law",
      title: "Governing Law",
      blocks: [
        {
          p: "These Terms are governed by and construed by the laws of the State of Victoria, Australia. Any disputes shall be subject to the exclusive jurisdiction of the courts of Victoria.",
        },
      ],
    },
  ],
  contact: {
    id: "contact",
    title: "Contact Us",
    body: "If you have any questions about these Terms & Conditions, please contact us at:",
    lines: [{ k: "Company", v: "Meriity Pty Ltd" }, { k: "Address", v: address }, email],
  },
};

export const privacy: LegalDoc = {
  slug: "privacy",
  href: "/privacy",
  tab: "Privacy Policy",
  meta: {
    title: "Privacy Policy | Meriity",
    description: "How Meriity collects, uses and safeguards your personal information.",
  },
  title: ["Privacy", "Policy."],
  lead:
    "At Meriity, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and safeguard your information when you interact with our website, services, and marketing activities.",
  facts: [
    { k: "Date updated", v: "23 March 2025" },
    { k: "Business name", v: "Meriity Pty Ltd" },
    { k: "Website", v: "www.meriity.com", href: "https://www.meriity.com" },
    { k: "Location", v: "Melbourne, Australia" },
  ],
  sections: [
    {
      id: "collect",
      title: "Information We Collect",
      blocks: [
        { p: "We may collect the following types of information when you visit our website or engage with our services:" },
        {
          ul: [
            "**Personal Information:** Name, email address, phone number, company details, and other contact information provided voluntarily.",
            "**Technical Information:** IP address, browser type, device information, and usage data.",
            "**Cookies and Tracking Data:** We use cookies to improve user experience, track website performance, and understand user behaviour.",
          ],
        },
      ],
    },
    {
      id: "use",
      title: "How We Use Your Information",
      blocks: [
        { p: "We use the information we collect to:" },
        {
          ul: [
            "Provide and improve our marketing and digital services.",
            "Personalise user experiences and deliver tailored marketing content.",
            "Communicate with you regarding updates, promotions, and services.",
            "Analyse website performance and marketing campaign effectiveness.",
            "Ensure security and prevent fraudulent activities.",
          ],
        },
      ],
    },
    {
      id: "sharing",
      title: "Sharing of Information",
      blocks: [
        { p: "We do not sell or rent your personal information. However, we may share your information with trusted third parties to facilitate our services, including:" },
        {
          ul: [
            "Service providers who assist in website hosting, marketing automation, and analytics.",
            "Legal authorities if required by law or to protect our rights and property.",
          ],
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Tracking Technologies",
      blocks: [
        {
          p: "Our website uses cookies to enhance user experience and gather insights into user interactions. You can adjust your cookie settings through your browser preferences.",
        },
      ],
    },
    {
      id: "links",
      title: "Third-Party Links",
      blocks: [
        {
          p: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies.",
        },
      ],
    },
    {
      id: "security",
      title: "Data Security",
      blocks: [
        { p: "We take appropriate technical and organisational measures to protect your personal information from unauthorised access, disclosure, alteration, or destruction." },
      ],
    },
    {
      id: "rights",
      title: "Your Rights",
      blocks: [
        { p: "Depending on your location, you may have rights regarding your personal information, including:" },
        {
          ul: [
            "Accessing the data we hold about you.",
            "Requesting correction or deletion of your personal information.",
            "Opting out of marketing communications.",
          ],
        },
      ],
    },
    {
      id: "children",
      title: "Children’s Privacy",
      blocks: [{ p: "Our services are not directed at individuals under 18. We do not knowingly collect personal information from minors." }],
    },
    {
      id: "changes",
      title: "Changes to This Privacy Policy",
      blocks: [
        {
          p: "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Please review this page periodically for updates.",
        },
      ],
    },
  ],
  contact: {
    id: "contact",
    title: "Contact Us",
    body: "If you have any questions about this Privacy Policy or how we handle your personal information, please contact us:",
    lines: [
      { k: "Company", v: "Meriity" },
      { k: "Address", v: "Suite 100, 135 Cardigan Street, Carlton, Melbourne 3053" },
      { k: "Phone", v: "03 9111 5776", href: "tel:+61391115776" },
      { k: "Mobile", v: "0435 332 279", href: "tel:+61435332279" },
      email,
      website,
    ],
  },
};

export const cookies: LegalDoc = {
  slug: "cookie-policy",
  href: "/cookie-policy",
  tab: "Cookie Policy",
  meta: {
    title: "Cookie Policy | Meriity",
    description: "How Meriity uses cookies and similar technologies on www.meriity.com.",
  },
  title: ["Cookie", "Policy."],
  lead:
    "At Meriity, we are committed to protecting your privacy and ensuring transparency about how we collect and use data. This Cookie Policy explains how we use cookies and similar technologies on our website www.meriity.com (“Site”).",
  intro: ["By continuing to use our Site, you consent to our use of cookies as outlined in this policy."],
  facts: [
    { k: "Effective date", v: "20/04/2025" },
    { k: "Business name", v: "Meriity Pty Ltd" },
    { k: "Website", v: "www.meriity.com", href: "https://www.meriity.com" },
    { k: "Location", v: "Melbourne, Australia" },
  ],
  sections: [
    {
      id: "what",
      title: "What Are Cookies?",
      blocks: [
        {
          p: "Cookies are small text files stored on your device (computer, smartphone, or tablet) when you visit a website. They help improve your experience by remembering preferences, enabling functionality, and collecting analytics data.",
        },
      ],
    },
    {
      id: "types",
      title: "Types of Cookies We Use",
      blocks: [
        {
          cards: [
            {
              title: "Essential Cookies",
              body: "These cookies are necessary for the Site to function properly. They include features like secure login and page navigation.",
            },
            {
              title: "Analytics & Performance Cookies",
              body: "Used to understand how visitors interact with the Site. These cookies help us improve our website’s performance by tracking metrics such as page views, bounce rates, and traffic sources.",
              tools: "Google Analytics, Google Tag Manager, Meta Pixel",
            },
            {
              title: "Marketing & Advertising Cookies",
              body: "These cookies track your browsing activity across websites and help us show you relevant ads on platforms like Google and Meta.",
              tools: "Google Ads, Meta Ads, LinkedIn Ads (if applicable)",
            },
            {
              title: "Functionality Cookies",
              body: "These allow the Site to remember your preferences (such as language or region) to provide a more personalised experience.",
            },
          ],
        },
      ],
    },
    {
      id: "third-party",
      title: "Third-Party Cookies",
      blocks: [
        {
          p: "We may allow third-party services to set cookies on your device for marketing and analytics purposes. These services have their own privacy and cookie policies, which we recommend you review.",
        },
      ],
    },
    {
      id: "manage",
      title: "How to Manage Cookies",
      blocks: [
        { p: "You can control and manage cookies in your browser settings. Most browsers allow you to:" },
        { ul: ["See what cookies are installed", "Delete cookies", "Block third-party cookies", "Block all cookies"] },
        { note: "Disabling cookies may impact your experience on our Site." },
      ],
    },
    {
      id: "updates",
      title: "Updates to This Cookie Policy",
      blocks: [
        { p: "We may update this policy occasionally to reflect changes in technology or legal requirements. We recommend reviewing this page periodically." },
      ],
    },
  ],
  contact: {
    id: "contact",
    title: "Contact Us",
    body: "If you have any questions about this Cookie Policy, please contact us:",
    lines: [email, website],
  },
};

export const legalDocs = [terms, privacy, cookies];
