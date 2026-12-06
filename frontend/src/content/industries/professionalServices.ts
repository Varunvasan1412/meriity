// Professional Services industry page (/industries/professional-services): copy from the client's meriity-industry-professional-services.html.
// Hero photo: Pexels 5827789 (notebook, laptop and coffee on a desk). Case image: the Hills & Shores screenshot used on the home page.
// Pexels photos are free to use under the Pexels licence; swap them for the client's own any time.
import type { IndustryPageData } from "./types";

export const professionalServices: IndustryPageData = {
  "slug": "professional-services",
  "name": "Professional Services",
  "meta": {
    "title": "Professional Services Marketing Agency | Meriity",
    "description": "Marketing for professional services firms: positioning, LinkedIn thought leadership, SEO and CRM systems that grow beyond referrals. See how Hills & Shores grew to 400+ monthly visits."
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
        "label": "Professional Services"
      }
    ],
    "eyebrow": "Industries · Professional services",
    "title": [
      "Win on expertise.",
      "Not on fee."
    ],
    "lead": "Growth for consultants, buyers' agents, specialist firms and service businesses. Positioning, authority, LinkedIn and search, plus the systems that turn referrals into retained clients.",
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
    "bg": "/industries/professional-services-hero.jpg",
    "statement": [
      "Expertise doesn't sell itself.",
      "Visible expertise does."
    ],
    "snap": {
      "title": "Case in focus · Hills & Shores",
      "tag": "Property buyers' agents",
      "kpis": [
        {
          "k": "Monthly website visits",
          "v": "400+",
          "d": "▲ from 69"
        },
        {
          "k": "Enquiries",
          "v": "2.2×",
          "d": "▲ in 6 months",
          "tbc": true
        },
        {
          "k": "Social reach",
          "v": "3×",
          "d": "▲ higher",
          "tbc": true
        },
        {
          "k": "Cost per lead",
          "v": "35%",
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
      "Great work.",
      "Built on referrals alone."
    ],
    "lead": "Most professional services firms grow by word of mouth, until it slows down. Clients now check you online before they call, even when they were referred.",
    "items": [
      {
        "title": "Referral-dependent",
        "body": "Growth rises and falls with word of mouth."
      },
      {
        "title": "Hard to explain value",
        "body": "Clients can't see the difference until they have worked with you."
      },
      {
        "title": "Long sales cycles",
        "body": "Proposals sit unanswered and opportunities drift."
      },
      {
        "title": "Founder-led sales",
        "body": "Everything depends on the founder's time and network."
      }
    ]
  },
  "services": {
    "eyebrow": "What we do for professional services",
    "title": [
      "Every service,",
      "tuned for your industry."
    ],
    "lead": "The same Meriity Growth Framework, applied to how your clients actually search, compare and decide.",
    "items": [
      {
        "tag": "Start here",
        "title": "Growth Foundations",
        "body": "Credible website, Google Business Profile, tracking and enquiry systems.",
        "href": "/growth-foundations"
      },
      {
        "tag": "Position",
        "title": "Brand Strategy",
        "body": "A sharp position and story that show why you, before anyone asks.",
        "href": "/brand-strategy"
      },
      {
        "tag": "Attract",
        "title": "Growth Marketing",
        "body": "SEO, LinkedIn thought leadership, social content and Google Ads.",
        "href": "/growth-marketing"
      },
      {
        "tag": "Convert",
        "title": "CRM & AI Automation",
        "body": "CRM, proposal follow-up, AI drafting and OpsNav delivery workflows.",
        "href": "/crm-ai-automation"
      },
      {
        "tag": "Lead",
        "title": "Fractional CMO",
        "body": "A growth plan that takes sales beyond the founder's network.",
        "href": "/fractional-cmo",
        "dark": true
      }
    ],
    "more": "Explore"
  },
  "journey": {
    "eyebrow": "The client journey",
    "title": [
      "From referral",
      "to retained client."
    ],
    "lead": "Even referred clients check you out first. We make sure what they find wins the work.",
    "label": "Four stages of the client journey",
    "stages": [
      {
        "title": "Referral & search",
        "body": "Word of mouth, Google, LinkedIn, AI answers",
        "kpi": "Measured on: visibility, enquiries"
      },
      {
        "title": "Credibility check",
        "body": "Website, case studies, reviews, profiles",
        "kpi": "Measured on: engagement, return visits"
      },
      {
        "title": "Conversation",
        "body": "Discovery call, proposal, follow-up",
        "kpi": "Measured on: proposals won"
      },
      {
        "title": "Retain & refer",
        "body": "Delivery, reviews, ongoing work",
        "kpi": "Measured on: retention, referrals"
      }
    ]
  },
  "caseStudy": {
    "eyebrow": "Case study · Hills & Shores",
    "title": [
      "A buyers' agency.",
      "Visible where buyers look."
    ],
    "lead": "Hills & Shores helps people buy property with confidence. Meriity manages their website, SEO and social media, building a presence that shows their expertise to buyers before the first conversation.",
    "facts": [
      {
        "k": "Industry",
        "v": "Property buyers' agents"
      },
      {
        "k": "Channels",
        "v": "Website, SEO, social media"
      },
      {
        "k": "Services",
        "v": "Search, content, social and website management"
      }
    ],
    "link": {
      "label": "Read the full case study ↗",
      "href": "https://www.meriity.com/case-study/property-buyers-agents/"
    },
    "image": "/results/hills-and-shores.jpg",
    "imageAlt": "Hills & Shores website home page",
    "imageKind": "site",
    "kpis": [
      {
        "v": "400+",
        "k": "Monthly website visits",
        "d": "up from 69"
      },
      {
        "v": "2.2×",
        "k": "Enquiries",
        "d": "in six months",
        "tbc": true
      },
      {
        "v": "3×",
        "k": "Social reach",
        "d": "higher",
        "tbc": true
      },
      {
        "v": "−35%",
        "k": "Cost per lead",
        "d": "lower",
        "tbc": true
      }
    ]
  },
  "approach": {
    "eyebrow": "The challenge",
    "title": "Trusted by clients. Unknown online.",
    "lead": "Hills & Shores had happy clients and strong referrals, but very little visibility online. Buyers researching an agent found larger competitors first, and social media was inconsistent.",
    "steps": [
      {
        "stage": "01 · Diagnose",
        "title": "Visibility audit",
        "body": "Search, social and website reviewed against how buyers choose an agent."
      },
      {
        "stage": "02 · Design",
        "title": "Content and channel plan",
        "body": "Buyer questions mapped to search, social and website content."
      },
      {
        "stage": "03 · Build",
        "title": "Website, SEO and social",
        "body": "Website improvements, local SEO and a consistent social presence."
      },
      {
        "stage": "04 · Scale",
        "title": "Monthly growth",
        "body": "Content, SEO and social managed every month, with reporting."
      }
    ]
  },
  "segments": {
    "eyebrow": "The insight",
    "title": [
      "Three buyers.",
      "Three reasons to call."
    ],
    "lead": "Buyers use an agent for different reasons, and each responds to a different message.",
    "items": [
      {
        "icon": "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4\"></path><circle cx=\"12\" cy=\"12\" r=\"5\"></circle>",
        "label": "Segment 01",
        "title": "First-home buyers",
        "body": "Nervous, unsure of the process, want guidance.",
        "says": "\"Buy your first home with confidence.\"",
        "channels": [
          "Social",
          "Guides"
        ]
      },
      {
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path>",
        "label": "Segment 02",
        "title": "Investors",
        "body": "Focused on numbers, growth and yield.",
        "says": "\"Data-led property decisions.\"",
        "channels": [
          "Search",
          "LinkedIn"
        ]
      },
      {
        "icon": "<path d=\"M20 6 9 17l-5-5\"></path>",
        "label": "Segment 03",
        "title": "Time-poor and interstate buyers",
        "body": "Can't inspect or bid themselves.",
        "says": "\"We do the legwork for you.\"",
        "channels": [
          "Search",
          "Google Ads"
        ]
      }
    ]
  },
  "results": {
    "eyebrow": "The results",
    "title": [
      "More visible.",
      "More enquiries."
    ],
    "lead": "Consistent content across search, social and website compounded into steady growth.",
    "chart": {
      "title": "Monthly website visits",
      "label": "Monthly website visits rising from 69 to 400 over six months",
      "grid": [
        50,
        125,
        200
      ],
      "yl": [
        {
          "t": "400",
          "y": 54
        },
        {
          "t": "234",
          "y": 129
        },
        {
          "t": "69",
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
          "y": 177
        },
        {
          "x": 264,
          "y": 145
        },
        {
          "x": 368,
          "y": 113
        },
        {
          "x": 472,
          "y": 82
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
        "t": "69",
        "x": 74,
        "y": 230
      },
      "v2": {
        "t": "400+",
        "x": 560,
        "y": 34
      },
      "tbc": true
    },
    "lifts": [
      {
        "tag": "Website",
        "title": "Monthly website visits",
        "before": "69",
        "after": "400+",
        "beforeW": 17,
        "afterW": 100
      },
      {
        "tag": "Pipeline",
        "title": "Enquiries per month",
        "before": "8",
        "after": "18",
        "beforeW": 44,
        "afterW": 100,
        "tbc": true
      }
    ],
    "quote": {
      "before": "Meriity has expertly managed Hills & Shores – Property Buyers' social media, SEO, and website, ",
      "highlight": "boosting our online presence and business growth.",
      "after": " Their proactive, data-driven strategies and tailored solutions make them a highly recommended digital partner!",
      "name": "Arnab Nandi",
      "role": "Founder & Director, Hills & Shores",
      "photo": "/clients/arnab-nandi.jpg"
    },
    "extra": {
      "label": "Also in professional services: Magic Frames, 250+ quality leads from one seasonal campaign",
      "href": "https://www.meriity.com/case-study/professional-photography-videography/"
    }
  },
  "why": {
    "badge": "Melbourne Business School alumni",
    "eyebrow": "Why Meriity for professional services",
    "title": [
      "Authority that sells",
      "while you're busy delivering."
    ],
    "lead": "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership. We help expert firms make their expertise visible, and build the systems that keep the pipeline full.",
    "points": [
      {
        "title": "Founder-led thought leadership",
        "body": "Your expertise turned into content, without taking over your week."
      },
      {
        "title": "Search and LinkedIn authority",
        "body": "Found when clients search, and remembered when they're ready."
      },
      {
        "title": "Proposal-to-retainer systems",
        "body": "Follow-up and workflows that win more of the work you quote for."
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
          "Case studies",
          "Booking"
        ]
      },
      {
        "title": "Search",
        "items": [
          "SEO",
          "Google Business Profile",
          "AI search"
        ]
      },
      {
        "title": "Social",
        "items": [
          "LinkedIn",
          "Instagram",
          "Facebook"
        ]
      },
      {
        "title": "Advertising",
        "items": [
          "Google Ads",
          "Meta",
          "LinkedIn Ads"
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
        "desc": "Positioning, visibility and pipeline reviewed, with a 90-day plan.",
        "list": [
          "Positioning review",
          "Search and social audit",
          "Pipeline and proposal review",
          "Priority client segments"
        ],
        "cta": "Start with an audit"
      },
      {
        "name": "Authority Growth Program",
        "type": "Ongoing · monthly",
        "desc": "Content, search and social managed every month.",
        "list": [
          "Thought leadership and LinkedIn",
          "SEO and website content",
          "Social media management",
          "Monthly results review"
        ],
        "cta": "Book a Growth Call",
        "featured": true,
        "badge": "Recommended"
      },
      {
        "name": "Firm Growth Partnership",
        "type": "Ongoing · monthly",
        "desc": "Marketing, systems and leadership as one.",
        "list": [
          "Everything in the Growth Program",
          "CRM and proposal follow-up",
          "OpsNav delivery workflows",
          "Fractional CMO oversight"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "kicker": "FAQ",
    "title": "Professional Services questions.",
    "items": [
      {
        "q": "Which professional services do you work with?",
        "a": "Consultants, buyers' agents, specialist advisers, creative studios and other expert service businesses that win work on trust and expertise."
      },
      {
        "q": "How do we grow beyond referrals?",
        "a": "By making your expertise visible where clients look: search, LinkedIn and your website, backed by case studies and a clear position."
      },
      {
        "q": "Will thought leadership take a lot of our time?",
        "a": "No. We interview you, draft the content and handle publishing. Most clients spend an hour or two a month."
      },
      {
        "q": "Can you help us win more proposals?",
        "a": "Yes. Clear positioning, strong case studies and automated follow-up all lift proposal win rates."
      },
      {
        "q": "Do you manage social media?",
        "a": "Yes. We manage LinkedIn, Instagram and Facebook, planned around the clients you want to reach."
      },
      {
        "q": "How do we know it's working?",
        "a": "Monthly reporting on visibility, enquiries, proposals and wins, tied back to the channels that produced them."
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
        "label": "Finance & Wealth Management",
        "href": "/industries/financial-services"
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
      "Ready to win on",
      "expertise, not fee?"
    ],
    "body": "Book a Growth Call. In 30 minutes we'll look at how clients find and judge your firm, and where the quickest wins are.",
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
        "placeholder": "Smith Consulting"
      },
      "extra": {
        "name": "whatyoudo",
        "label": "What you do",
        "placeholder": "Consulting, buyers' agency…",
        "prefix": "What you do"
      },
      "message": {
        "label": "What kind of clients would you like more of?",
        "placeholder": "A few words is fine"
      }
    },
    "source": "Professional Services",
    "showMarquee": false,
    "showVisit": false
  }
};
