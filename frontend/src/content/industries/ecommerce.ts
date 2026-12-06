// E-commerce Brands industry page (/industries/ecommerce): copy from the client's meriity-industry-ecommerce.html.
// Hero photo: Pexels 35560482 (shopping cart on a laptop keyboard). Case image: a screenshot of mibike.net; the HTML asks for a supplied product or lifestyle shot. The testimonial is still "to be added" in the HTML, so none is shown.
// Pexels photos are free to use under the Pexels licence; swap them for the client's own any time.
import type { IndustryPageData } from "./types";

export const ecommerce: IndustryPageData = {
  "slug": "ecommerce",
  "name": "E-commerce Brands",
  "meta": {
    "title": "E-commerce Marketing Agency: Shopify, Google & Meta Ads | Meriity",
    "description": "E-commerce growth for brands that want profitable sales: Shopify, Google Shopping, Meta and Amazon, run as one system. See how MiBike cut cost per click and lifted conversion."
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
        "label": "E-commerce Brands"
      }
    ],
    "eyebrow": "Industries · E-commerce brands",
    "title": [
      "Sell more.",
      "Spend smarter."
    ],
    "lead": "Growth for e-commerce brands that want profitable sales, not just more traffic. Strategy, Shopify, Google, Meta and Amazon, run as one system and measured on revenue and margin.",
    "ctas": [
      {
        "label": "Book a Growth Call",
        "href": "#contact"
      },
      {
        "label": "See the MiBike case study",
        "href": "#case"
      }
    ],
    "bg": "/industries/ecommerce-hero.jpg",
    "statement": [
      "More traffic won't fix a weak offer.",
      "It will expose it."
    ],
    "snap": {
      "title": "Case in focus · MiBike",
      "tag": "Premium e-bikes",
      "kpis": [
        {
          "k": "Cost per click",
          "v": "44%",
          "d": "▼ lower",
          "tbc": true
        },
        {
          "k": "Return on ad spend",
          "v": "4.8×",
          "d": "▲ from 2.4×",
          "tbc": true
        },
        {
          "k": "Conversion rate",
          "v": "1.9%",
          "d": "▲ from 0.9%",
          "tbc": true
        },
        {
          "k": "Online revenue",
          "v": "72%",
          "d": "▲ in 6 months",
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
    "eyebrow": "The e-commerce challenge",
    "title": [
      "Ad costs keep rising.",
      "Margins don't."
    ],
    "lead": "Most online brands are paying more every year to reach the same customers, while data sits in five different platforms and nobody can say which dollar actually made a sale.",
    "items": [
      {
        "title": "Rising cost per click",
        "body": "Broad targeting and generic ads mean you pay premium prices for the wrong clicks."
      },
      {
        "title": "Competing on discounts",
        "body": "Without a clear position, price becomes the only lever, and margin pays for it."
      },
      {
        "title": "Data that doesn't agree",
        "body": "Shopify, Google, Meta and GA4 all report different numbers. Decisions become guesses."
      },
      {
        "title": "One-time buyers",
        "body": "Customers buy once and disappear, so every sale has to be bought again."
      }
    ]
  },
  "services": {
    "eyebrow": "What we do for e-commerce brands",
    "title": [
      "Every service,",
      "tuned for online retail."
    ],
    "lead": "The same Meriity Growth Framework, applied to the numbers that matter in e-commerce: cost per acquisition, average order value, conversion rate and repeat revenue.",
    "items": [
      {
        "tag": "Start here",
        "title": "Growth Foundations",
        "body": "Shopify speed and conversion fixes, GA4 e-commerce tracking, Meta Conversions API and clean product feeds.",
        "href": "/growth-foundations"
      },
      {
        "tag": "Position",
        "title": "Brand Strategy",
        "body": "A premium position and product story that lets you hold price instead of discounting.",
        "href": "/brand-strategy"
      },
      {
        "tag": "Attract",
        "title": "Growth Marketing",
        "body": "Google Shopping and Performance Max, Meta and Instagram, Amazon, SEO and creative testing.",
        "href": "/growth-marketing"
      },
      {
        "tag": "Retain",
        "title": "CRM & AI Automation",
        "body": "Abandoned cart, post-purchase and win-back flows, plus AI product support for customers.",
        "href": "/crm-ai-automation"
      },
      {
        "tag": "Lead",
        "title": "Fractional CMO",
        "body": "A commercial growth plan built on margin, stock and seasonality, with one accountable leader.",
        "href": "/fractional-cmo",
        "dark": true
      }
    ],
    "more": "Explore"
  },
  "journey": {
    "eyebrow": "The e-commerce growth engine",
    "title": [
      "From first scroll",
      "to repeat customer."
    ],
    "lead": "We manage the whole journey as one system, so every stage feeds the next and every metric connects to revenue.",
    "label": "Four stages of the e-commerce customer journey",
    "stages": [
      {
        "title": "Discover",
        "body": "Meta, Instagram, YouTube, TikTok, creators",
        "kpi": "Measured on: reach, CTR, cost per click"
      },
      {
        "title": "Consider",
        "body": "Google Search & Shopping, reviews, comparison content",
        "kpi": "Measured on: product views, add to cart"
      },
      {
        "title": "Buy",
        "body": "Shopify product pages, offers, checkout, Amazon",
        "kpi": "Measured on: conversion rate, AOV, CPA"
      },
      {
        "title": "Return",
        "body": "Email, SMS, loyalty, post-purchase care",
        "kpi": "Measured on: repeat rate, lifetime value"
      }
    ]
  },
  "caseStudy": {
    "eyebrow": "Case study · MiBike Australia",
    "title": [
      "Premium folding e-bikes.",
      "Sold to the right riders."
    ],
    "lead": "MiBike is a Melbourne-based online retailer of premium folding e-bikes and the Australian distributor of the ADO range, with models from around $3,000 to $4,000. Meriity manages their Shopify store, Google Ads and Meta Ads, built on market research into who really buys a premium folding e-bike.",
    "facts": [
      {
        "k": "Industry",
        "v": "E-commerce · premium e-bikes"
      },
      {
        "k": "Channels",
        "v": "Shopify, Google Ads, Meta Ads"
      },
      {
        "k": "Services",
        "v": "Market research, segmentation, store management, performance marketing"
      }
    ],
    "link": {
      "label": "Visit mibike.net ↗",
      "href": "https://mibike.net/"
    },
    "image": "/industries/mibike-site.jpg",
    "imageAlt": "MiBike Australia website home page",
    "imageKind": "site",
    "kpis": [
      {
        "v": "−44%",
        "k": "Average cost per click",
        "d": "$1.92 → $1.08",
        "tbc": true
      },
      {
        "v": "4.8×",
        "k": "Return on ad spend",
        "d": "up from 2.4×",
        "tbc": true
      },
      {
        "v": "1.9%",
        "k": "Store conversion rate",
        "d": "up from 0.9%",
        "tbc": true
      },
      {
        "v": "+72%",
        "k": "Online revenue",
        "d": "in six months",
        "tbc": true
      }
    ]
  },
  "approach": {
    "eyebrow": "The challenge",
    "title": "A premium product, advertised like a commodity.",
    "lead": "At $3,000 or more, a folding e-bike is a considered purchase. Broad ads were reaching anyone interested in bikes, cost per click was climbing, and visitors were leaving without buying. The store, the ads and the tracking were not working as one.",
    "steps": [
      {
        "stage": "01 · Diagnose",
        "title": "Market research",
        "body": "Customer reviews, search demand, competitor pricing and buyer motivations analysed to find who actually buys."
      },
      {
        "stage": "02 · Design",
        "title": "Segments and messages",
        "body": "Three priority customer segments, each with its own message, product focus and channel."
      },
      {
        "stage": "03 · Build",
        "title": "Store, tracking and campaigns",
        "body": "Shopify product pages and checkout improved, conversion tracking fixed, segment-led Google and Meta campaigns launched."
      },
      {
        "stage": "04 · Scale",
        "title": "Budget to the winners",
        "body": "Spend moved to the best segments and products, with new creative tested every fortnight."
      }
    ]
  },
  "segments": {
    "eyebrow": "The insight",
    "title": [
      "Three riders.",
      "Three different reasons to buy."
    ],
    "lead": "Research showed MiBike's best customers weren't \"cyclists\". They were people solving a specific problem, and each needed a different message.",
    "items": [
      {
        "icon": "<rect height=\"18\" rx=\"2\" width=\"16\" x=\"4\" y=\"3\"></rect><path d=\"M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2\"></path>",
        "label": "Segment 01",
        "title": "Urban commuters",
        "body": "Apartment living, train plus ride, nowhere to store a full-size bike.",
        "says": "\"Folds in seconds. Fits under your desk.\"",
        "channels": [
          "Google Search",
          "Meta"
        ]
      },
      {
        "icon": "<rect height=\"10\" rx=\"2\" width=\"15\" x=\"2\" y=\"7\"></rect><path d=\"M17 11h3l2 3v3h-5M6 17v2M13 17v2\"></path>",
        "label": "Segment 02",
        "title": "Caravan & motorhome travellers",
        "body": "Want to explore beyond the campsite, with a bike that packs away easily.",
        "says": "\"Explore further from camp.\"",
        "channels": [
          "Meta",
          "YouTube"
        ]
      },
      {
        "icon": "<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9z\"></path><path d=\"M12 12l8-4.5M12 12v9M12 12L4 7.5\"></path>",
        "label": "Segment 03",
        "title": "Premium performance seekers",
        "body": "Compare specs, value light weight and quality, ready to pay for carbon.",
        "says": "\"Feather-light carbon. Serious range.\"",
        "channels": [
          "Google Shopping",
          "Search"
        ]
      }
    ]
  },
  "results": {
    "eyebrow": "The results",
    "title": [
      "Cheaper clicks.",
      "Better buyers."
    ],
    "lead": "Targeting the right segments with the right message brought costs down and conversion up at the same time.",
    "chart": {
      "title": "Average cost per click",
      "label": "Cost per click falling from $1.92 to $1.08 over six months",
      "grid": [
        40,
        110,
        180
      ],
      "yl": [
        {
          "t": "$2.00",
          "y": 44
        },
        {
          "t": "$1.50",
          "y": 114
        },
        {
          "t": "$1.00",
          "y": 184
        }
      ],
      "points": [
        {
          "x": 60,
          "y": 51
        },
        {
          "x": 160,
          "y": 76
        },
        {
          "x": 264,
          "y": 108
        },
        {
          "x": 368,
          "y": 133
        },
        {
          "x": 472,
          "y": 156
        },
        {
          "x": 576,
          "y": 168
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
        "t": "$1.92",
        "x": 60,
        "y": 30
      },
      "v2": {
        "t": "$1.08",
        "x": 560,
        "y": 150
      },
      "tbc": true
    },
    "lifts": [
      {
        "tag": "Meta Ads",
        "title": "Click-through rate",
        "before": "0.8%",
        "after": "1.7%",
        "beforeW": 47,
        "afterW": 100,
        "tbc": true
      },
      {
        "tag": "Google & Meta",
        "title": "Cost per purchase",
        "before": "$1,380",
        "after": "$690",
        "beforeW": 100,
        "afterW": 50,
        "tbc": true
      }
    ]
  },
  "why": {
    "badge": "Melbourne Business School alumni",
    "eyebrow": "Why Meriity for e-commerce",
    "title": [
      "Profit first.",
      "Not just ROAS."
    ],
    "lead": "Meriity's founder and senior consultants are Melbourne Business School alumni with more than 20 years of enterprise leadership. We plan e-commerce growth the way a commercial team would: around margin, stock, seasonality and lifetime value, not vanity metrics.",
    "points": [
      {
        "title": "Research before spend",
        "body": "We find who really buys, and why, before a dollar goes into ads."
      },
      {
        "title": "Store and ads as one",
        "body": "Shopify, Google, Meta and email managed by the same team, with one set of numbers."
      },
      {
        "title": "Margin-aware decisions",
        "body": "Budgets set on profit per order and customer lifetime value."
      }
    ]
  },
  "tools": {
    "eyebrow": "Platforms",
    "title": [
      "The e-commerce stack",
      "we work in."
    ],
    "groups": [
      {
        "title": "Store",
        "items": [
          "Shopify",
          "WooCommerce",
          "Product feeds"
        ]
      },
      {
        "title": "Advertising",
        "items": [
          "Google Shopping",
          "Performance Max",
          "Meta & Instagram",
          "TikTok"
        ]
      },
      {
        "title": "Marketplaces",
        "items": [
          "Amazon",
          "Google Merchant Center"
        ]
      },
      {
        "title": "Retention",
        "items": [
          "Klaviyo",
          "SMS",
          "Reviews"
        ]
      },
      {
        "title": "Measurement",
        "items": [
          "GA4 e-commerce",
          "Meta Conversions API",
          "Looker Studio"
        ]
      },
      {
        "title": "Insight",
        "items": [
          "Market research",
          "Search demand",
          "Competitor pricing"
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
    "lead": "Every engagement starts with a Growth Assessment of your store, ads and data.",
    "items": [
      {
        "name": "E-commerce Growth Audit",
        "type": "One-off · 2–3 weeks",
        "desc": "Store, tracking, ads and customer segments reviewed, with a 90-day plan.",
        "list": [
          "Shopify conversion review",
          "Google and Meta account audit",
          "Tracking and data accuracy check",
          "Segment and market research"
        ],
        "cta": "Start with an audit"
      },
      {
        "name": "E-commerce Growth Program",
        "type": "Ongoing · monthly",
        "desc": "Store, ads and creative managed and improved every month.",
        "list": [
          "Shopify management and CRO",
          "Google Shopping, PMax and Meta Ads",
          "Fortnightly creative testing",
          "Monthly results and margin review"
        ],
        "cta": "Book a Growth Call",
        "featured": true,
        "badge": "Recommended"
      },
      {
        "name": "Full-Funnel Commerce",
        "type": "Ongoing · monthly",
        "desc": "Acquisition plus retention, with senior commercial leadership.",
        "list": [
          "Everything in the Growth Program",
          "Email and SMS retention flows",
          "Amazon marketplace",
          "Fractional CMO oversight"
        ],
        "cta": "Talk to us"
      }
    ]
  },
  "faq": {
    "kicker": "FAQ",
    "title": "E-commerce questions.",
    "items": [
      {
        "q": "Do you work with Shopify stores?",
        "a": "Yes. We manage and improve Shopify stores, including product pages, collections, checkout, apps, speed and tracking, alongside the advertising that drives traffic to them."
      },
      {
        "q": "How do you lower cost per click?",
        "a": "By targeting the customer segments most likely to buy, matching ads and landing pages to what each segment searches for, and removing wasted spend. Better relevance usually lowers cost per click and raises conversion at the same time."
      },
      {
        "q": "Should we focus on ROAS?",
        "a": "ROAS matters, but profit matters more. We plan budgets around margin per order, stock and customer lifetime value, so growth is profitable, not just bigger."
      },
      {
        "q": "Do you manage Amazon as well?",
        "a": "Yes. We manage Amazon listings, A+ content and Sponsored Ads, coordinated with your own store so the two channels support each other."
      },
      {
        "q": "Our numbers don't match across platforms. Can you fix that?",
        "a": "Usually. We set up GA4 e-commerce tracking, the Meta Conversions API and clean product feeds, so Shopify, Google and Meta tell a consistent story."
      },
      {
        "q": "Do you work with premium or high-ticket products?",
        "a": "Yes. Considered purchases need research-led targeting, strong product storytelling and nurturing, which is exactly the approach used for MiBike's premium e-bikes."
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
        "label": "Professional Services",
        "href": "/industries/professional-services"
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
      "Ready to sell more,",
      "and spend smarter?"
    ],
    "body": "Book a Growth Call. In 30 minutes we'll look at your store, ads and data, and show you where the quickest profitable wins are.",
    "formTitle": "Book a Growth Call",
    "submit": "Book a Growth Call",
    "fields": {
      "name": {
        "label": "Your name",
        "placeholder": "Jane Smith"
      },
      "email": {
        "label": "Work email",
        "placeholder": "jane@brand.com"
      },
      "website": {
        "label": "Store URL",
        "placeholder": "yourstore.com"
      },
      "extra": {
        "name": "spend",
        "label": "Monthly ad spend (approx.)",
        "placeholder": "e.g. $5k–$20k",
        "prefix": "Monthly ad spend"
      },
      "message": {
        "label": "What would you like to improve?",
        "placeholder": "Cost per click, conversion, repeat sales…"
      }
    },
    "source": "E-commerce",
    "showMarquee": false,
    "showVisit": false
  }
};
