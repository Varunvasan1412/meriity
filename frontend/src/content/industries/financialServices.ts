// Finance & Wealth Management industry page (/industries/financial-services): copy from the client's meriity-industry-financial-services.html.
// Hero photo: Pexels 11391951 (coins and a growing plant). Case image: the Probiz Finance screenshot (probizfinance.com.au) used on the home page. The testimonial is still "to be added" in the HTML, so none is shown.
// Pexels photos are free to use under the Pexels licence; swap them for the client's own any time.
import type { IndustryPageData } from "./types";

export const financialServices: IndustryPageData = {
  "slug": "financial-services",
  "name": "Finance & Wealth Management",
  "meta": {
    "title": "Financial Services & Wealth Management Marketing | Meriity",
    "description": "Marketing for financial advisers, brokers and wealth managers: SEO, thought leadership, LinkedIn and nurture systems, built with compliance in mind. See how Probiz Finance grew to 300+ daily visits."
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
        "label": "Finance & Wealth Management"
      }
    ],
    "eyebrow": "Industries · Finance & wealth management",
    "title": [
      "Earn trust",
      "before the first meeting."
    ],
    "lead": "Growth for financial advisers, brokers and wealth managers. Thought leadership, search, compliance-aware content and client systems that turn research into relationships.",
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
    "bg": "/industries/financial-services-hero.jpg",
    "statement": [
      "You don't need another agency.",
      "You need a growth partner."
    ],
    "snap": {
      "title": "Case in focus · Probiz Finance",
      "tag": "Business finance",
      "kpis": [
        {
          "k": "Daily website visits",
          "v": "300+",
          "d": "▲ from 77"
        },
        {
          "k": "Ranking keywords",
          "v": "200+",
          "d": "▲ from 20"
        },
        {
          "k": "Qualified enquiries",
          "v": "90%",
          "d": "▲ in 6 months",
          "tbc": true
        },
        {
          "k": "Cost per lead",
          "v": "45%",
          "d": "▼ lower",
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
      "Big decisions.",
      "Long trust cycles."
    ],
    "lead": "Nobody hands over their savings or their business finance after one click. Clients research for weeks, check credentials and compare carefully, so trust has to be built long before the first meeting.",
    "items": [
      {
        "title": "Long decision cycles",
        "body": "Prospects take months to decide, and many go cold."
      },
      {
        "title": "Compliance slows content",
        "body": "Approval processes make regular content hard to publish."
      },
      {
        "title": "Comparison sites",
        "body": "Aggregators turn advice and lending into a price comparison."
      },
      {
        "title": "Referral ceiling",
        "body": "Growth depends on accountants and existing clients referring."
      }
    ]
  },
  "services": {
    "eyebrow": "What we do for finance & wealth management",
    "title": [
      "Every service,",
      "tuned for your industry."
    ],
    "lead": "The same Meriity Growth Framework, applied to how your clients actually search, compare and decide.",
    "items": [
      {
        "tag": "Start here",
        "title": "Growth Foundations",
        "body": "Credible website, compliant disclaimers, tracking and secure enquiry forms.",
        "href": "/growth-foundations"
      },
      {
        "tag": "Position",
        "title": "Brand Strategy",
        "body": "A clear specialism and story that sets you apart from comparison sites.",
        "href": "/brand-strategy"
      },
      {
        "tag": "Attract",
        "title": "Growth Marketing",
        "body": "SEO, thought leadership, LinkedIn, Google Ads and AI search visibility.",
        "href": "/growth-marketing"
      },
      {
        "tag": "Convert",
        "title": "CRM & AI Automation",
        "body": "Nurture sequences, meeting booking, AI follow-up and referral prompts.",
        "href": "/crm-ai-automation"
      },
      {
        "tag": "Lead",
        "title": "Fractional CMO",
        "body": "A growth plan built around client value, capacity and compliance.",
        "href": "/fractional-cmo",
        "dark": true
      }
    ],
    "more": "Explore"
  },
  "journey": {
    "eyebrow": "The client journey",
    "title": [
      "From first search",
      "to lifelong client."
    ],
    "lead": "A long journey, managed as one system: visible early, trusted throughout, and easy to say yes to.",
    "label": "Four stages of the client journey",
    "stages": [
      {
        "title": "Research",
        "body": "Google, AI answers, guides, LinkedIn",
        "kpi": "Measured on: visibility, content reach"
      },
      {
        "title": "Trust check",
        "body": "Credentials, licensing, reviews, content",
        "kpi": "Measured on: return visits, downloads"
      },
      {
        "title": "First meeting",
        "body": "Booking, discovery call, fact-find",
        "kpi": "Measured on: meetings booked"
      },
      {
        "title": "Relationship",
        "body": "Reviews, newsletters, referrals",
        "kpi": "Measured on: retention, referrals"
      }
    ]
  },
  "caseStudy": {
    "eyebrow": "Case study · Probiz Finance",
    "title": [
      "Business finance.",
      "Found when it matters."
    ],
    "lead": "Probiz Finance helps businesses access the finance they need to grow. Meriity built their search presence and content so business owners researching funding found Probiz first, and trusted what they found.",
    "facts": [
      {
        "k": "Industry",
        "v": "Business finance"
      },
      {
        "k": "Channels",
        "v": "SEO, content, website"
      },
      {
        "k": "Services",
        "v": "Search strategy, content, authority building"
      }
    ],
    "link": {
      "label": "Visit probizfinance.com.au ↗",
      "href": "https://www.probizfinance.com.au"
    },
    // was: "image": "/results/probiz-finance.jpg",  (renamed 28 Nov so browsers and the CDN load the correct Probiz screenshot, not an old cached one)
    "image": "/results/probiz-finance-site.jpg",
    "imageAlt": "Probiz Finance website home page",
    "imageKind": "site",
    "kpis": [
      {
        "v": "300+",
        "k": "Daily website visits",
        "d": "up from 77"
      },
      {
        "v": "200+",
        "k": "Ranking keywords",
        "d": "up from 20"
      },
      {
        "v": "+90%",
        "k": "Qualified enquiries",
        "d": "in six months",
        "tbc": true
      },
      {
        "v": "−45%",
        "k": "Cost per lead",
        "d": "from search",
        "tbc": true
      }
    ]
  },
  "approach": {
    "eyebrow": "The challenge",
    "title": "Strong expertise. Little visibility.",
    "lead": "Business owners were searching for finance options every day, but Probiz ranked for only around 20 keywords. Competitors and comparison sites were capturing the research stage.",
    "steps": [
      {
        "stage": "01 · Diagnose",
        "title": "Search demand research",
        "body": "How business owners search for funding, and where competitors were winning."
      },
      {
        "stage": "02 · Design",
        "title": "Content and keyword plan",
        "body": "Topics mapped to each type of business finance and stage of decision."
      },
      {
        "stage": "03 · Build",
        "title": "Content and authority",
        "body": "Finance guides, service pages and technical SEO, built for trust."
      },
      {
        "stage": "04 · Scale",
        "title": "Compounding visibility",
        "body": "Monthly content and authority building, with enquiry tracking."
      }
    ]
  },
  "segments": {
    "eyebrow": "The insight",
    "title": [
      "Three borrowers.",
      "Three different questions."
    ],
    "lead": "Business owners look for finance for very different reasons, and search in very different ways.",
    "items": [
      {
        "icon": "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4\"></path><circle cx=\"12\" cy=\"12\" r=\"5\"></circle>",
        "label": "Segment 01",
        "title": "Growing SMEs",
        "body": "Need funding to expand, hire or open a new site.",
        "says": "\"Fund your next stage of growth.\"",
        "channels": [
          "Search",
          "LinkedIn"
        ]
      },
      {
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path>",
        "label": "Segment 02",
        "title": "Equipment buyers",
        "body": "Need vehicles, machinery or equipment, fast.",
        "says": "\"Get the equipment, keep the cash.\"",
        "channels": [
          "Search",
          "Google Ads"
        ]
      },
      {
        "icon": "<path d=\"M20 6 9 17l-5-5\"></path>",
        "label": "Segment 03",
        "title": "Cash-flow pressure",
        "body": "Need working capital to bridge a gap.",
        "says": "\"Finance that keeps you moving.\"",
        "channels": [
          "Guides",
          "AI answers"
        ]
      }
    ]
  },
  "results": {
    "eyebrow": "The results",
    "title": [
      "More visible.",
      "More trusted."
    ],
    "lead": "Helpful, specific content turned search demand into daily traffic and qualified enquiries.",
    "chart": {
      "title": "Daily website visits",
      "label": "Daily website visits rising from 77 to 300 over six months",
      "grid": [
        50,
        125,
        200
      ],
      "yl": [
        {
          "t": "300",
          "y": 54
        },
        {
          "t": "188",
          "y": 129
        },
        {
          "t": "77",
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
          "y": 171
        },
        {
          "x": 264,
          "y": 141
        },
        {
          "x": 368,
          "y": 111
        },
        {
          "x": 472,
          "y": 77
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
        "t": "77",
        "x": 74,
        "y": 230
      },
      "v2": {
        "t": "300+",
        "x": 560,
        "y": 34
      },
      "tbc": true
    },
    "lifts": [
      {
        "tag": "SEO",
        "title": "Ranking keywords",
        "before": "20",
        "after": "200+",
        "beforeW": 10,
        "afterW": 100
      },
      {
        "tag": "Pipeline",
        "title": "Qualified enquiries / month",
        "before": "15",
        "after": "28",
        "beforeW": 54,
        "afterW": 100,
        "tbc": true
      }
    ]
  },
  "why": {
    "badge": "Melbourne Business School alumni",
    "eyebrow": "Why Meriity for finance & wealth management",
    "title": [
      "Compliance-aware.",
      "Commercially sharp."
    ],
    "lead": "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership, including in banking and insurance. We understand how regulated financial businesses market, and how their clients decide.",
    "points": [
      {
        "title": "Compliance-aware content",
        "body": "General advice warnings, accurate claims and care with testimonials, built into the process."
      },
      {
        "title": "Education-led trust",
        "body": "Guides and insights that help clients understand, so they come to you ready to talk."
      },
      {
        "title": "Long-cycle nurture",
        "body": "Follow-up that keeps you front of mind for the months it takes to decide."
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
        "title": "Website",
        "items": [
          "WordPress",
          "Calculators",
          "Secure forms"
        ]
      },
      {
        "title": "Search",
        "items": [
          "SEO",
          "AI search",
          "Google Business Profile"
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
        "title": "CRM",
        "items": [
          "HubSpot",
          "Salesforce",
          "Zoho"
        ]
      },
      {
        "title": "Nurture",
        "items": [
          "Email newsletters",
          "Meeting booking"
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
        "name": "Finance Growth Audit",
        "type": "One-off · 2–3 weeks",
        "desc": "Visibility, content, compliance and pipeline reviewed, with a 90-day plan.",
        "list": [
          "Search and competitor audit",
          "Content and compliance review",
          "Pipeline and follow-up review",
          "Priority segments"
        ],
        "cta": "Start with an audit"
      },
      {
        "name": "Finance Growth Program",
        "type": "Ongoing · monthly",
        "desc": "Search, content and campaigns managed every month.",
        "list": [
          "SEO and thought leadership",
          "LinkedIn and Google Ads",
          "Monthly content calendar",
          "Monthly results review"
        ],
        "cta": "Book a Growth Call",
        "featured": true,
        "badge": "Recommended"
      },
      {
        "name": "Wealth & Lending Partnership",
        "type": "Ongoing · monthly",
        "desc": "Acquisition, nurture and leadership as one.",
        "list": [
          "Everything in the Growth Program",
          "CRM nurture and booking automation",
          "Referral partner campaigns",
          "Fractional CMO oversight"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "kicker": "FAQ",
    "title": "Finance & Wealth Management questions.",
    "items": [
      {
        "q": "Can financial advisers use testimonials?",
        "a": "Testimonials in financial services are tightly regulated. We focus on credentials, education content and compliant review practices, and recommend checking specific uses against ASIC guidance and your licensee's policy."
      },
      {
        "q": "How do you handle compliance approvals?",
        "a": "We build approval into the content plan, prepare drafts early and keep a library of approved wording, so compliance review doesn't stall publishing."
      },
      {
        "q": "Does SEO work for financial services?",
        "a": "Yes. Probiz Finance grew from around 20 to 200+ ranking keywords and from 77 to 300+ daily visits through specific, helpful content."
      },
      {
        "q": "Can you compete with comparison sites?",
        "a": "You don't need to beat them on price. Specialist content, clear expertise and a personal service give clients a reason to come direct."
      },
      {
        "q": "Do you work with mortgage and business brokers?",
        "a": "Yes. We work with brokers, advisers and wealth managers, tailoring content and campaigns to each audience."
      },
      {
        "q": "How do you nurture long decision cycles?",
        "a": "With useful newsletters, guides and timely follow-up through your CRM, so you stay front of mind until the client is ready."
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
        "label": "Accounting & Tax Firms",
        "href": "/industries/accounting"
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
      "Ready to earn trust",
      "before the first meeting?"
    ],
    "body": "Book a Growth Call. In 30 minutes we'll look at your visibility, content and pipeline, and where the quickest wins are.",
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
        "label": "Business name",
        "placeholder": "Smith Wealth"
      },
      "extra": {
        "name": "specialty",
        "label": "Specialty",
        "placeholder": "Advice, lending, wealth…",
        "prefix": "Specialty"
      },
      "message": {
        "label": "What would you like more of?",
        "placeholder": "A few words is fine"
      }
    },
    "source": "Finance & Wealth Management",
    "showMarquee": false,
    "showVisit": false
  }
};
