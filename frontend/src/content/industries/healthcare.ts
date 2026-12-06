// Healthcare & Clinics industry page (/industries/healthcare): copy from the client's meriity-industry-healthcare.html.
// Hero photo: Pexels 5407246 (stethoscope and notes on a desk). Case image: Pexels 39192367; the HTML asks for the client's own clinic or practitioner photo. The case study is unnamed in the HTML ("name TBC") and its link is TBC, so no link is shown; the testimonial is still "to be added", so none is shown.
// Pexels photos are free to use under the Pexels licence; swap them for the client's own any time.
import type { IndustryPageData } from "./types";

export const healthcare: IndustryPageData = {
  "slug": "healthcare",
  "name": "Healthcare & Clinics",
  "meta": {
    "title": "Healthcare & Clinic Marketing Agency | Meriity",
    "description": "Marketing for clinics and specialists: local SEO, Google Ads, reviews and online booking, designed around health advertising guidelines. Fill appointments with the right patients."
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
        "label": "Healthcare & Clinics"
      }
    ],
    "eyebrow": "Industries · Healthcare & clinics",
    "title": [
      "Fuller books.",
      "Trusted care."
    ],
    "lead": "Growth for clinics, specialists and allied health practices that want the right patients, booked in. Search, reputation, booking systems and advertising-rule-aware marketing, run as one.",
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
    "bg": "/industries/healthcare-hero.jpg",
    "statement": [
      "Your reputation is always selling.",
      "For you, or against you."
    ],
    "snap": {
      "title": "Case in focus · Specialist clinic",
      "tag": "Healthcare · Melbourne",
      "kpis": [
        {
          "k": "New patient enquiries",
          "v": "64%",
          "d": "▲ in 6 months",
          "tbc": true
        },
        {
          "k": "Online bookings",
          "v": "2.1×",
          "d": "▲ share of bookings",
          "tbc": true
        },
        {
          "k": "Google rating",
          "v": "4.9",
          "d": "▲ from 4.3",
          "tbc": true
        },
        {
          "k": "Cost per booking",
          "v": "38%",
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
      "Patients compare you",
      "before they choose you."
    ],
    "lead": "Patients search, read reviews and check credentials before they book. Clinics that are hard to find, or don't look trustworthy online, lose them quietly.",
    "items": [
      {
        "title": "Empty appointment slots",
        "body": "Capacity sits unused while competitors are booked out."
      },
      {
        "title": "Reviews you can't control",
        "body": "One unhappy review on Google can outweigh years of good care."
      },
      {
        "title": "Advertising rules",
        "body": "Limits on testimonials and claims make marketing feel risky."
      },
      {
        "title": "Booking friction",
        "body": "Phone-only booking and slow replies send patients elsewhere."
      }
    ]
  },
  "services": {
    "eyebrow": "What we do for healthcare & clinics",
    "title": [
      "Every service,",
      "tuned for your industry."
    ],
    "lead": "The same Meriity Growth Framework, applied to how your clients actually search, compare and decide.",
    "items": [
      {
        "tag": "Start here",
        "title": "Growth Foundations",
        "body": "Fast website, online booking, Google Business Profile per location and call tracking.",
        "href": "/growth-foundations"
      },
      {
        "tag": "Position",
        "title": "Brand Strategy",
        "body": "A clear, caring identity for your clinic and every practitioner.",
        "href": "/brand-strategy"
      },
      {
        "tag": "Attract",
        "title": "Growth Marketing",
        "body": "Local SEO, condition and treatment content, Google Ads and AI search visibility.",
        "href": "/growth-marketing"
      },
      {
        "tag": "Convert",
        "title": "CRM & AI Automation",
        "body": "Booking reminders, recall campaigns, AI enquiry replies and review requests.",
        "href": "/crm-ai-automation"
      },
      {
        "tag": "Lead",
        "title": "Fractional CMO",
        "body": "Growth planned by service line, location and practitioner capacity.",
        "href": "/fractional-cmo",
        "dark": true
      }
    ],
    "more": "Explore"
  },
  "journey": {
    "eyebrow": "The client journey",
    "title": [
      "From symptom search",
      "to loyal patient."
    ],
    "lead": "Every stage of the patient journey, connected, so the right patients find you, choose you and come back.",
    "label": "Four stages of the client journey",
    "stages": [
      {
        "title": "Search",
        "body": "Google, Maps, AI answers, GP referrals",
        "kpi": "Measured on: visibility, calls"
      },
      {
        "title": "Choose",
        "body": "Reviews, practitioner profiles, website",
        "kpi": "Measured on: profile views, reviews"
      },
      {
        "title": "Book",
        "body": "Online booking, phone, enquiry forms",
        "kpi": "Measured on: bookings, cost per booking"
      },
      {
        "title": "Return & refer",
        "body": "Reminders, recalls, aftercare",
        "kpi": "Measured on: rebookings, referrals"
      }
    ]
  },
  "caseStudy": {
    "eyebrow": "Case study · Specialist clinic",
    "title": [
      "A specialist practice.",
      "Booked with the right patients."
    ],
    "lead": "A Melbourne specialist practice wanted more of the right patient enquiries, without breaching health advertising rules. Meriity rebuilt their online presence around trust: practitioner credibility, reviews and easy online booking.",
    "facts": [
      {
        "k": "Industry",
        "v": "Healthcare · specialist practice"
      },
      {
        "k": "Channels",
        "v": "Website, local SEO, Google Ads, reviews"
      },
      {
        "k": "Services",
        "v": "Foundations, search, booking and reputation"
      }
    ],
    "image": "/industries/healthcare-case.jpg",
    "imageAlt": "Specialist in her consulting room",
    "imageKind": "photo",
    "kpis": [
      {
        "v": "+64%",
        "k": "New patient enquiries",
        "d": "in six months",
        "tbc": true
      },
      {
        "v": "2.1×",
        "k": "Share of bookings",
        "d": "made online",
        "tbc": true
      },
      {
        "v": "4.9★",
        "k": "Google rating",
        "d": "up from 4.3",
        "tbc": true
      },
      {
        "v": "−38%",
        "k": "Cost per booking",
        "d": "from Google Ads",
        "tbc": true
      }
    ]
  },
  "approach": {
    "eyebrow": "The challenge",
    "title": "Excellent care. Invisible online.",
    "lead": "Most new patients came by referral, the website was hard to use on mobile, booking was by phone only, and the practice had few recent reviews. Patients searching for a specialist were finding other clinics first.",
    "steps": [
      {
        "stage": "01 · Diagnose",
        "title": "Patient journey audit",
        "body": "Search visibility, reviews, website and booking reviewed from a patient's point of view."
      },
      {
        "stage": "02 · Design",
        "title": "Service-line priorities",
        "body": "The treatments and patient groups to grow, matched to practitioner capacity."
      },
      {
        "stage": "03 · Build",
        "title": "Trust and booking",
        "body": "Practitioner profiles, treatment content, online booking and review requests."
      },
      {
        "stage": "04 · Scale",
        "title": "Steady growth",
        "body": "Local SEO and Google Ads tuned monthly to fill available appointments."
      }
    ]
  },
  "segments": {
    "eyebrow": "The insight",
    "title": [
      "Three patients.",
      "Three different needs."
    ],
    "lead": "Patients arrive at very different points, and each needs a different kind of reassurance.",
    "items": [
      {
        "icon": "<path d=\"M12 3v4M12 17v4M3 12h4M17 12h4\"></path><circle cx=\"12\" cy=\"12\" r=\"5\"></circle>",
        "label": "Segment 01",
        "title": "Researching a condition",
        "body": "Wants to understand symptoms and options first.",
        "says": "\"What you need to know.\"",
        "channels": [
          "Guides",
          "AI answers"
        ]
      },
      {
        "icon": "<circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.5-3.5\"></path>",
        "label": "Segment 02",
        "title": "Looking for a specialist",
        "body": "Checks credentials, experience and reviews.",
        "says": "\"Meet your specialist.\"",
        "channels": [
          "Profiles",
          "Reviews"
        ]
      },
      {
        "icon": "<path d=\"M20 6 9 17l-5-5\"></path>",
        "label": "Segment 03",
        "title": "Ready to book",
        "body": "Wants a nearby appointment, soon.",
        "says": "\"Book online in two minutes.\"",
        "channels": [
          "Google Maps",
          "Online booking"
        ]
      }
    ]
  },
  "results": {
    "eyebrow": "The results",
    "title": [
      "More of the right patients.",
      "Booked online."
    ],
    "lead": "Trust signals and easy booking lifted enquiries while lowering cost per booking.",
    "chart": {
      "title": "New patient enquiries per month",
      "label": "New patient enquiries per month rising from 38 to 62 over six months",
      "grid": [
        50,
        125,
        200
      ],
      "yl": [
        {
          "t": "62",
          "y": 54
        },
        {
          "t": "50",
          "y": 129
        },
        {
          "t": "38",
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
          "y": 175
        },
        {
          "x": 264,
          "y": 131
        },
        {
          "x": 368,
          "y": 106
        },
        {
          "x": 472,
          "y": 75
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
        "t": "38",
        "x": 74,
        "y": 230
      },
      "v2": {
        "t": "62",
        "x": 560,
        "y": 34
      },
      "tbc": true
    },
    "lifts": [
      {
        "tag": "Booking",
        "title": "Share of online bookings",
        "before": "18%",
        "after": "41%",
        "beforeW": 44,
        "afterW": 100,
        "tbc": true
      },
      {
        "tag": "Reputation",
        "title": "Google reviews",
        "before": "46",
        "after": "180",
        "beforeW": 26,
        "afterW": 100,
        "tbc": true
      }
    ]
  },
  "why": {
    "badge": "Melbourne Business School alumni",
    "eyebrow": "Why Meriity for healthcare & clinics",
    "title": [
      "Marketing that respects",
      "the rules of care."
    ],
    "lead": "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership. We build patient trust the right way: credible, accurate and designed around health advertising guidelines.",
    "points": [
      {
        "title": "Guideline-aware content",
        "body": "No patient testimonials about clinical outcomes and no misleading claims, designed around AHPRA advertising guidance."
      },
      {
        "title": "Practitioner-led trust",
        "body": "Credentials, experience and education content that help patients choose with confidence."
      },
      {
        "title": "Privacy-first systems",
        "body": "Booking and CRM set up with care for patient information."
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
        "title": "Website & booking",
        "items": [
          "WordPress",
          "Online booking",
          "Call tracking"
        ]
      },
      {
        "title": "Search",
        "items": [
          "Google Business Profile",
          "Local SEO",
          "Health directories"
        ]
      },
      {
        "title": "Advertising",
        "items": [
          "Google Ads",
          "Meta"
        ]
      },
      {
        "title": "Reputation",
        "items": [
          "Google reviews",
          "Review requests"
        ]
      },
      {
        "title": "Patient communication",
        "items": [
          "SMS reminders",
          "Email recalls",
          "AI enquiry replies"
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
        "name": "Clinic Growth Audit",
        "type": "One-off · 2–3 weeks",
        "desc": "Visibility, reviews, website and booking reviewed, with a 90-day plan.",
        "list": [
          "Local search audit by location",
          "Website and booking review",
          "Reputation check",
          "Service-line priorities"
        ],
        "cta": "Start with an audit"
      },
      {
        "name": "Clinic Growth Program",
        "type": "Ongoing · monthly",
        "desc": "Search, ads and reputation managed every month.",
        "list": [
          "Local SEO and treatment content",
          "Google Ads to fill capacity",
          "Review generation",
          "Monthly results review"
        ],
        "cta": "Book a Growth Call",
        "featured": true,
        "badge": "Recommended"
      },
      {
        "name": "Multi-location Partnership",
        "type": "Ongoing · monthly",
        "desc": "Every location and practitioner, with patient systems.",
        "list": [
          "Everything in the Growth Program",
          "Booking and recall automation",
          "Location-level reporting",
          "Fractional CMO oversight"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "kicker": "FAQ",
    "title": "Healthcare & Clinics questions.",
    "items": [
      {
        "q": "Can clinics use patient testimonials?",
        "a": "Advertising rules for regulated health services restrict testimonials, particularly about clinical aspects of care. We build trust through practitioner credentials, education content and compliant review management, and recommend checking specific cases against AHPRA guidance."
      },
      {
        "q": "How do you get more patients without breaking the rules?",
        "a": "By being easy to find, easy to trust and easy to book: local search, accurate treatment information, practitioner profiles and online booking, without misleading claims."
      },
      {
        "q": "Can you market each practitioner?",
        "a": "Yes. Individual practitioner profiles and content help patients choose, and let you fill each person's available capacity."
      },
      {
        "q": "Do you work with multi-location clinics?",
        "a": "Yes. We manage Google Business Profiles, local search and reporting by location, so each clinic gets its own visibility."
      },
      {
        "q": "Can you reduce no-shows?",
        "a": "Through our CRM & AI Automation service we set up reminders, confirmations and easy rescheduling, which typically reduce no-shows."
      },
      {
        "q": "How quickly will we see more bookings?",
        "a": "Google Ads can lift bookings within weeks. Local SEO and reviews build over three to six months and keep compounding."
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
        "label": "Accounting & Tax Firms",
        "href": "/industries/accounting"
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
      "Ready for fuller books",
      "and trusted care?"
    ],
    "body": "Book a Growth Call. In 30 minutes we'll look at how patients find and choose your clinic today, and where the quickest wins are.",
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
        "label": "Clinic name",
        "placeholder": "Smith Clinic"
      },
      "extra": {
        "name": "specialty",
        "label": "Specialty",
        "placeholder": "Physio, dental, specialist…",
        "prefix": "Specialty"
      },
      "message": {
        "label": "What would you like more of?",
        "placeholder": "A few words is fine"
      }
    },
    "source": "Healthcare & Clinics",
    "showMarquee": false,
    "showVisit": false
  }
};
