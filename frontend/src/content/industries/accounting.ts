// Accounting & Tax Firms industry page (/industries/accounting): copy from the client's meriity-industry-accounting.html.
// Hero photo: Pexels 33175673 (calculator, glasses and a report). Case image: Pexels 7821714; the HTML asks for the client's own photo. The case study is unnamed in the HTML ("name TBC") and its link is TBC, so no link is shown; the testimonial is still "to be added", so none is shown.
// Pexels photos are free to use under the Pexels licence; swap them for the client's own any time.
import type { IndustryPageData } from "./types";

export const accounting: IndustryPageData = {
  "slug": "accounting",
  "name": "Accounting & Tax Firms",
  "meta": {
    "title": "Accounting Firm Marketing Agency | Meriity",
    "description": "Marketing for accounting and tax firms: niche positioning, SEO, LinkedIn, Google Ads and onboarding automation to win more advisory clients year-round."
  },
  "hero": {
    "crumbs": [
      {
        "label": "Home",
        "href": "/"
      },
      {
        "label": "Industries",
        "href": "/industries"
      },
      {
        "label": "Accounting & Tax Firms"
      }
    ],
    "eyebrow": "Industries · Accounting & tax firms",
    "title": [
      "More of the clients",
      "you actually want."
    ],
    "lead": "Growth for accounting and tax firms that want higher-value advisory clients, not more low-fee returns. Positioning, search, automation and a client experience that sells itself.",
    "ctas": [
      {
        "label": "Book a Growth Call",
        "href": "#contact"
      },
      {
        "label": "See the case study",
        "href": "#case"
      }
    ],
    "bg": "/industries/accounting-hero.jpg",
    "statement": [
      "If you sound like everyone else,",
      "you'll be priced like everyone else."
    ],
    "snap": {
      "title": "Case in focus · Accounting firm",
      "tag": "Accounting · Melbourne",
      "kpis": [
        {
          "k": "Advisory enquiries",
          "v": "70%",
          "d": "▲ in 6 months",
          "tbc": true
        },
        {
          "k": "Average client fee",
          "v": "35%",
          "d": "▲ higher",
          "tbc": true
        },
        {
          "k": "Cost per lead",
          "v": "40%",
          "d": "▼ lower",
          "tbc": true
        },
        {
          "k": "Admin saved",
          "v": "12 hrs",
          "d": "▲ per week",
          "tbc": true
        }
      ],
      "link": {
        "label": "Read how we did it ↓",
        "href": "#case"
      }
    }
  },
  "challenge": {
    "eyebrow": "The challenge",
    "title": [
      "Every firm says \"trusted advisor\".",
      "Clients can't tell the difference."
    ],
    "lead": "When firms look and sound the same, clients compare on fees. The firms that grow are the ones with a clear niche, visible expertise and a smooth client experience.",
    "items": [
      {
        "title": "Competing on fees",
        "body": "Without a clear niche, price becomes the deciding factor."
      },
      {
        "title": "Seasonal peaks and troughs",
        "body": "Flat out at tax time, quiet for months after."
      },
      {
        "title": "Admin overload",
        "body": "Onboarding, engagement letters and document chasing eat partner time."
      },
      {
        "title": "Advisory is hard to sell",
        "body": "Clients see you for compliance, not for growth advice."
      }
    ]
  },
  "services": {
    "eyebrow": "What we do for accounting & tax firms",
    "title": [
      "Every service,",
      "tuned for your industry."
    ],
    "lead": "The same Meriity Growth Framework, applied to how your clients actually search, compare and decide.",
    "items": [
      {
        "tag": "Start here",
        "title": "Growth Foundations",
        "body": "Website, online booking, Google Business Profile, tracking and secure client intake forms.",
        "href": "/growth-foundations"
      },
      {
        "tag": "Position",
        "title": "Brand Strategy",
        "body": "A niche and position (industry, advisory, business stage) that justifies premium fees.",
        "href": "/brand-strategy"
      },
      {
        "tag": "Attract",
        "title": "Growth Marketing",
        "body": "Local SEO, niche content, LinkedIn and Google Ads timed to the tax calendar.",
        "href": "/growth-marketing"
      },
      {
        "tag": "Convert",
        "title": "CRM & AI Automation",
        "body": "Automated onboarding, document reminders, AI email drafting and OpsNav workflows.",
        "href": "/crm-ai-automation"
      },
      {
        "tag": "Lead",
        "title": "Fractional CMO",
        "body": "A plan to grow advisory revenue, with partner-level reporting.",
        "href": "/fractional-cmo",
        "dark": true
      }
    ],
    "more": "Explore"
  },
  "journey": {
    "eyebrow": "The client journey",
    "title": [
      "From tax-time search",
      "to long-term client."
    ],
    "lead": "We connect how clients find you with how they experience you, so new clients stay longer and buy more.",
    "label": "Four stages of the client journey",
    "stages": [
      {
        "title": "Discover",
        "body": "Google, referrals, LinkedIn, AI answers",
        "kpi": "Measured on: visibility, enquiries"
      },
      {
        "title": "Compare",
        "body": "Website, reviews, niche expertise",
        "kpi": "Measured on: enquiry quality"
      },
      {
        "title": "Onboard",
        "body": "Booking, engagement letter, documents",
        "kpi": "Measured on: time to onboard"
      },
      {
        "title": "Grow",
        "body": "Advisory, check-ins, referrals",
        "kpi": "Measured on: revenue per client"
      }
    ]
  },
  "caseStudy": {
    "eyebrow": "Case study · Accounting firm",
    "title": [
      "From compliance work",
      "to advisory growth."
    ],
    "lead": "A Melbourne accounting firm wanted to move from tax returns towards higher-value business advisory. Meriity sharpened their niche, built year-round demand and automated onboarding so partners had time to advise.",
    "facts": [
      {
        "k": "Industry",
        "v": "Accounting · Melbourne"
      },
      {
        "k": "Channels",
        "v": "SEO, LinkedIn, Google Ads, email"
      },
      {
        "k": "Services",
        "v": "Positioning, search, CRM and onboarding automation"
      }
    ],
    "image": "/industries/accounting-case.jpg",
    "imageAlt": "Accountant meeting a business client",
    "imageKind": "photo",
    "kpis": [
      {
        "v": "+70%",
        "k": "Advisory enquiries",
        "d": "in six months",
        "tbc": true
      },
      {
        "v": "+35%",
        "k": "Average client fee",
        "d": "for new clients",
        "tbc": true
      },
      {
        "v": "−40%",
        "k": "Cost per lead",
        "d": "from search and ads",
        "tbc": true
      },
      {
        "v": "12 hrs",
        "k": "Admin saved",
        "d": "every week",
        "tbc": true
      }
    ]
  },
  "approach": {
    "eyebrow": "The challenge",
    "title": "Busy every EOFY. Flat the rest of the year.",
    "lead": "Most new clients wanted low-fee individual returns, demand collapsed outside tax season, and onboarding relied on emails and spreadsheets. Partners had no time left for advisory work.",
    "steps": [
      {
        "stage": "01 · Diagnose",
        "title": "Client and fee analysis",
        "body": "Which clients were most profitable, where they came from and why they stayed."
      },
      {
        "stage": "02 · Design",
        "title": "Niche and offer",
        "body": "A clear advisory offer for growing small businesses, priced on value."
      },
      {
        "stage": "03 · Build",
        "title": "Demand and onboarding",
        "body": "Niche content, LinkedIn and search, plus automated onboarding and document requests."
      },
      {
        "stage": "04 · Scale",
        "title": "Year-round pipeline",
        "body": "Campaigns timed to the tax calendar, with monthly reporting."
      }
    ]
  },
  "segments": {
    "eyebrow": "The insight",
    "title": [
      "Three client types.",
      "One clear focus."
    ],
    "lead": "Not every client is worth chasing. The research showed where the firm should focus its marketing.",
    "items": [
      {
        "icon": "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4\"></path><circle cx=\"12\" cy=\"12\" r=\"5\"></circle>",
        "label": "Segment 01",
        "title": "Growing small businesses",
        "body": "Want a partner in growth, not just a lodgement.",
        "says": "\"We help you grow, not just lodge.\"",
        "channels": [
          "LinkedIn",
          "Search"
        ]
      },
      {
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path>",
        "label": "Segment 02",
        "title": "New businesses",
        "body": "Need the right set-up from day one.",
        "says": "\"Set up right from the start.\"",
        "channels": [
          "Google Ads",
          "Guides"
        ]
      },
      {
        "icon": "<path d=\"M20 6 9 17l-5-5\"></path>",
        "label": "Segment 03",
        "title": "Tax-time individuals",
        "body": "High volume, lower value, price-driven.",
        "says": "\"Simple, fast, online.\"",
        "channels": [
          "Lower priority"
        ]
      }
    ]
  },
  "results": {
    "eyebrow": "The results",
    "title": [
      "Fewer low-fee clients.",
      "More advisory work."
    ],
    "lead": "A sharper niche and smoother onboarding changed the mix of clients the firm attracted.",
    "chart": {
      "title": "Advisory enquiries per month",
      "label": "Advisory enquiries per month rising from 10 to 17 over six months",
      "grid": [
        50,
        125,
        200
      ],
      "yl": [
        {
          "t": "17",
          "y": 54
        },
        {
          "t": "14",
          "y": 129
        },
        {
          "t": "10",
          "y": 204
        }
      ],
      "points": [
        {
          "x": 60,
          "y": 200
        },
        {
          "x": 160,
          "y": 179
        },
        {
          "x": 264,
          "y": 136
        },
        {
          "x": 368,
          "y": 93
        },
        {
          "x": 472,
          "y": 71
        },
        {
          "x": 576,
          "y": 50
        }
      ],
      "months": [
        {
          "t": "Month 1",
          "x": 60
        },
        {
          "t": "2",
          "x": 160
        },
        {
          "t": "3",
          "x": 264
        },
        {
          "t": "4",
          "x": 368
        },
        {
          "t": "5",
          "x": 472
        },
        {
          "t": "6",
          "x": 576
        }
      ],
      "v1": {
        "t": "10",
        "x": 74,
        "y": 230
      },
      "v2": {
        "t": "17",
        "x": 560,
        "y": 34
      },
      "tbc": true
    },
    "lifts": [
      {
        "tag": "Onboarding",
        "title": "Days to onboard a client",
        "before": "14",
        "after": "4",
        "beforeW": 100,
        "afterW": 29,
        "tbc": true
      },
      {
        "tag": "Productivity",
        "title": "Admin hours per week",
        "before": "20",
        "after": "8",
        "beforeW": 100,
        "afterW": 40,
        "tbc": true
      }
    ]
  },
  "why": {
    "badge": "Melbourne Business School alumni",
    "eyebrow": "Why Meriity for accounting & tax firms",
    "title": [
      "Strategy that grows",
      "fees, not just volume."
    ],
    "lead": "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership. We help firms decide who they serve best, then build the marketing and systems to win and keep those clients.",
    "points": [
      {
        "title": "Niche positioning",
        "body": "A focus that lets you charge for expertise, not hours."
      },
      {
        "title": "Year-round demand",
        "body": "Campaigns planned around the tax calendar, so growth doesn't stop after EOFY."
      },
      {
        "title": "Automation for the busy season",
        "body": "Onboarding and reminders that run themselves when you're at capacity."
      }
    ]
  },
  "tools": {
    "eyebrow": "Platforms",
    "title": [
      "The tools",
      "we work in."
    ],
    "groups": [
      {
        "title": "Website & intake",
        "items": [
          "WordPress",
          "Online booking",
          "Secure forms"
        ]
      },
      {
        "title": "Search",
        "items": [
          "Google Business Profile",
          "Local SEO",
          "AI search"
        ]
      },
      {
        "title": "Advertising",
        "items": [
          "Google Ads",
          "LinkedIn",
          "Meta"
        ]
      },
      {
        "title": "CRM & workflow",
        "items": [
          "HubSpot",
          "Zoho",
          "OpsNav"
        ]
      },
      {
        "title": "Email",
        "items": [
          "Newsletters",
          "Tax-time campaigns"
        ]
      },
      {
        "title": "Reporting",
        "items": [
          "GA4",
          "Looker Studio"
        ]
      }
    ]
  },
  "models": {
    "eyebrow": "Where to start",
    "title": [
      "Three ways",
      "to begin."
    ],
    "lead": "Every engagement starts with a Growth Assessment, so the scope fits your stage.",
    "items": [
      {
        "name": "Firm Growth Audit",
        "type": "One-off · 2–3 weeks",
        "desc": "Clients, positioning, website and onboarding reviewed, with a 90-day plan.",
        "list": [
          "Client and fee analysis",
          "Search and website audit",
          "Onboarding review",
          "Niche recommendations"
        ],
        "cta": "Start with an audit"
      },
      {
        "name": "Firm Growth Program",
        "type": "Ongoing · monthly",
        "desc": "Search, content and campaigns managed every month.",
        "list": [
          "Niche SEO and content",
          "LinkedIn and Google Ads",
          "Tax-calendar campaigns",
          "Monthly results review"
        ],
        "cta": "Book a Growth Call",
        "featured": true,
        "badge": "Recommended"
      },
      {
        "name": "Advisory Growth Partnership",
        "type": "Ongoing · monthly",
        "desc": "Marketing, automation and leadership for advisory growth.",
        "list": [
          "Everything in the Growth Program",
          "Onboarding automation and OpsNav",
          "Client newsletter and nurture",
          "Fractional CMO oversight"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "kicker": "FAQ",
    "title": "Accounting & Tax Firms questions.",
    "items": [
      {
        "q": "How can an accounting firm stand out?",
        "a": "By choosing a clear niche, such as an industry or business stage, and showing visible expertise in it. Clients then compare you on fit and value, not on fees."
      },
      {
        "q": "Can you help us grow advisory services?",
        "a": "Yes. We position and market advisory offers to the clients most likely to value them, and help existing clients see what you can do beyond compliance."
      },
      {
        "q": "How do you deal with seasonality?",
        "a": "We plan campaigns around the tax calendar and build year-round demand through content, LinkedIn and nurture emails."
      },
      {
        "q": "Can you automate client onboarding?",
        "a": "Yes. Engagement letters, document requests and reminders can be automated through CRM and OpsNav workflows."
      },
      {
        "q": "Do you understand our professional obligations?",
        "a": "We keep messaging accurate and avoid misleading claims, in line with the obligations of registered tax and BAS agents, and recommend partner review before publishing."
      },
      {
        "q": "Do you work with small firms?",
        "a": "Yes. Many of our clients are small to mid-sized firms with ambitious partners."
      }
    ]
  },
  "others": {
    "title": "Other industries we work with",
    "links": [
      {
        "label": "Law Firms",
        "href": "/industries/law-firms"
      },
      {
        "label": "Healthcare & Clinics",
        "href": "/industries/healthcare"
      },
      {
        "label": "Finance & Wealth Management",
        "href": "/industries/financial-services"
      },
      {
        "label": "Professional Services",
        "href": "/industries/professional-services"
      },
      {
        "label": "E-commerce Brands",
        "href": "/industries/ecommerce"
      },
      {
        "label": "All industries",
        "href": "/industries"
      }
    ]
  },
  "contact": {
    "kicker": "Next step",
    "title": [
      "Ready for more of the clients",
      "you actually want?"
    ],
    "body": "Book a Growth Call. In 30 minutes we'll look at your client mix, your visibility and your onboarding, and where the quickest wins are.",
    "formTitle": "Book a Growth Call",
    "submit": "Book a Growth Call",
    "fields": {
      "name": {
        "label": "Your name",
        "placeholder": "Jane Smith"
      },
      "email": {
        "label": "Work email",
        "placeholder": "jane@business.com"
      },
      "company": {
        "label": "Firm name",
        "placeholder": "Smith Accounting"
      },
      "extra": {
        "name": "services",
        "label": "Services",
        "placeholder": "Tax, BAS, advisory…",
        "prefix": "Services"
      },
      "message": {
        "label": "Which clients would you like more of?",
        "placeholder": "A few words is fine"
      }
    },
    "source": "Accounting & Tax Firms",
    "showMarquee": false,
    "showVisit": false
  }
};
