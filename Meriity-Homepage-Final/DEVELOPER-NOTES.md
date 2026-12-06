# Meriity homepage: developer handoff

**Files in this package**

| File | What it is |
|---|---|
| `meriity-homepage.html` | The approved homepage design and copy, as one self-contained page. Open it in a browser. The rotating hero, Growth Score and FAQ all work. |
| `meriity-homepage.pdf` | The full page on one sheet, for reference. |
| `menu-*.png` (3 files) | How the Services dropdown, full-screen menu and mobile menu should look. |
| `meriity-logo.png` | Temporary logo cut from a screenshot. **Use the original logo file (SVG preferred) from the Meriity brand kit instead.** |

Treat the HTML as the source of truth for **copy, section order, layout and behaviour**. Rebuild it in the site's own stack and components; the HTML is a reference, not production code.

---

## 1. Page order

1. Sticky nav: logo · **Book a Growth Call** · menu button
2. Hero: rotating statements, H1, supporting line, two buttons, four service boxes
3. Why Meriity (four services as one journey) + Trusted by (clients and certified partners)
4. The Meriity Growth Framework (four stages)
5. Team photo band
6. Growth Score (interactive)
7. Industries
8. Proof, not promises (numbers band, four case studies, testimonials)
9. A growth partner, not another vendor
10. FAQ
11. Contact (moving strip + Growth Assessment form)
12. Footer: logo and tagline · Services · Industries · Explore (Growth Framework, Growth Score, Case Studies, Insights, About Us, Careers, Contact) · Visit & talk · copyright line with ABN

**Remove from the current demo site:** "Trust is decided before the first conversation", the five-touchpoint journey, the six-service list ("Every part of your growth, under one roof"), the 100% / 2X / 100% / 3X stats band, NDIS / trades / events tiles, and the old contact marquee.

---

## 2. Brand tokens

| Token | Hex | Use |
|---|---|---|
| Black | `#0E0E10` | Hero, Why Meriity band, Proof section |
| Ink | `#111111` | Headings, dark cards |
| White | `#FFFFFF` | Content sections |
| Light grey | `#F2F2F3` | Framework, photo band, FAQ, footer |
| Navy | `#14305E` | Growth Score result card, "More industries" tile, contact section ("next step" colour) |
| Navy light | `#1C3D73` | Form fields on navy |
| Brand red | `#EC565D` | Highlighted words, numbers, markers. **Not for button backgrounds.** |
| Button red | `#D03C44` (hover `#B8323A`) | All primary buttons (passes contrast with white text) |
| Text red | `#C4323A` | Small red labels on white |
| Body grey | `#5A5664` | Body copy on white |
| Amber / Green | `#E8A13A` / `#2F8F4E` | Growth Score "Patchy" / "Strong" only |

**Fonts (Google Fonts):** Inter Tight 700–900 for headings and display; Inter 400–700 for body. If the live site already uses a similar display font, keep it.

---

## 3. Behaviour

**Rotating hero statements**
- Six statements, in this order. Small grey line on top; big white line below with the highlighted word in brand red.

| # | Small line | Big line (highlighted word in bold) |
|---|---|---|
| 1 | You're not losing on price. | You're losing on **trust.** |
| 2 | You don't need another agency. | You need a growth **partner.** |
| 3 | If you sound like everyone else, | you'll be priced like everyone **else.** |
| 4 | More growth won't fix a weak foundation. | It will **expose it.** |
| 5 | Growth doesn't break businesses. | Broken **systems** do. |
| 6 | Your reputation is always selling. | For you, or **against you.** |

- 4 seconds per statement, 0.4s fade, loop. Progress dashes underneath.
- Pause while the mouse is over the hero. With `prefers-reduced-motion`, show statement 1 only.
- The rotating text is **not** the H1. H1 = "Fractional CMO & Growth Partner. Built for what's next."

**Growth Score**
- Six rows, each with Needs work / Patchy / Strong buttons (0 / 1 / 2 points).
- Score = total ÷ 12 × 10, rounded. Starts on an example (4/10) until the visitor clicks.
- Verdicts: 0–3 "Growth is leaking everywhere" · 4–6 "Losing clients before they call" · 7–8 "Strong, with gaps to close" · 9–10 "Ready to scale".
- Nice to have: pass the visitor's score into the Growth Assessment form as a hidden field so the team sees it with the enquiry.

**Contact moving strip:** slow continuous scroll (about 45s per loop), stops with `prefers-reduced-motion`.

**Navigation (see `menu-desktop-services.png`, `menu-full-screen.png`, `menu-mobile.png`)**
- Floating dark bar, fixed at the top while scrolling.
- **Desktop (1180px and wider):** logo · Services ▾ · Industries ▾ · Case Studies · Insights · About Us · **Book a Growth Call** (red) · ☰
- **Industries ▾ dropdown:** Law Firms, Healthcare & Clinics, Accounting & Tax Firms, Finance & Wealth Management, Professional Services, E-commerce Brands (each with a one-line description), then "All industries →". Names are worded to read naturally in both Australia and the US.
- **Smaller screens:** logo · Book a Growth Call · ☰ only.
- **Services ▾ dropdown:** Fractional CMO, Brand Strategy, Growth Marketing, CRM & AI Automation (each with a one-line description), then Growth Foundations (with a "Start here" tag) and The Meriity Growth Framework. Opens on click, closes on outside click or Escape.
- **☰ opens a full-screen menu** in four columns:
  - **Services:** the four services in large type, plus "Growth Foundations: start here →"
  - **Industries:** the six industries above, plus "All industries →"
  - **Explore:** Growth Framework, Growth Score, Case Studies, Insights, About Us, Careers
  - **Get in touch:** Book a Growth Call button, Check Your Growth Score, phone, email, address, LinkedIn, Instagram, Facebook
  - Footer line: "Trust, at scale." · Fractional CMO & Growth Partner
- The full menu closes with ✕, Escape, or clicking any link. Lock page scrolling while it's open and return focus to ☰ when it closes.
- Pages the menu needs (create if missing): `/fractional-cmo`, `/brand-strategy`, `/growth-marketing`, `/crm-ai-automation`, `/growth-foundations`, `/industries` and one page per industry (`/industries/law-firms`, `/healthcare`, `/accounting`, `/financial-services`, `/professional-services`, `/ecommerce`), `/insights`, `/about`, `/careers`, plus the existing case study pages.

**Buttons and links**

| Element | Goes to |
|---|---|
| Book a Growth Call (all) | Booking page or calendar link (confirm with Deepesh) |
| Check Your Growth Score | `#score` (scrolls down) |
| Get My Free Growth Assessment | Contact form `#contact` |
| Four hero boxes | `/fractional-cmo`, `/brand-strategy`, `/growth-marketing`, `/crm-ai-automation` |
| Industry tiles | `/industries/legal`, `/healthcare`, `/accounting`, `/finance`, `/professional-services`, `/ecommerce`, and `/industries` |
| Case study links | The existing pages under `https://www.meriity.com/case-study/` |

**Form:** connect to the CRM. Fields: name, work email, business name, phone (optional), website and message. Send a confirmation email and notify the team.

---

## 4. Images to add

| Where | Image | Size |
|---|---|---|
| Hero | Night city skyline (Deepesh supplying), with a dark overlay so text stays readable. The HTML expects `hero-night-city.jpg`. | 2400 × 1400 |
| Photo band | Founder and team in a strategy session or workshop. Real photo, no stock. | 2400 × 900 |
| Industry tiles (6) | Law office, clinic reception, accountant with client, adviser meeting, consultant workshop, products being packed | 400 × 400 |
| Case study cards (4) | Website or campaign screenshots on a laptop mockup | 1600 × 1000 |
| Testimonials (4) | Client headshots: Arnab Nandi, Vinu Kumar, Pooja Choudhary, Deepak Prasanth | 200 × 200 |
| Partner section | Team or office photo | 800 × 1000 |

Use WebP, compress, lazy-load everything below the hero, and write descriptive alt text. **Remove all striped placeholder boxes and the hero note before launch.**

---

## 5. SEO and AI search

- **Title:** `Meriity | Fractional CMO & Growth Partner`
- **Meta description:** Meriity is a Melbourne-based fractional CMO and growth partner. Strategy, brand, growth marketing and CRM & AI automation, built around one growth framework.
- **One H1 only** (the hero line). Section headings are H2.
- **Structured data** is already in the HTML `<head>` (ProfessionalService + FAQPage). Keep it, and validate it with Google's Rich Results Test.
- Open Graph tags and canonical URL are included. Add an OG share image (1200 × 630).
- Keep the business name, address and phone **identical** to Google Business Profile and directory listings.
- Melbourne appears in the title area only through the meta description, schema and footer. Don't add hidden text.

---

## 6. Quality checks before launch

- Mobile at 390px wide: no sideways scrolling, hero boxes stack, Growth Score result card sits below the rows.
- All text meets contrast (the button red was chosen for this).
- Keyboard: every button and link reachable with Tab, with a visible focus outline.
- Page speed: hero image under 300 KB, fonts preloaded, LCP under 2.5s on mobile.
- Test the form end to end and confirm the CRM receives the enquiry.

---

## 7. Also include

- **Skip to content** link (already in the HTML, appears on keyboard focus).
- **Favicon and app icons** from the Meriity chevron mark (32×32, 180×180, 512×512).
- **Cookie and privacy notice** if analytics or ad pixels are used.
- **Analytics:** GA4 and Google Tag Manager, with events for: Book a Growth Call clicks, Growth Score interactions, Growth Assessment form submits, phone and email clicks.
- **Optional:** an Acknowledgement of Country line in the footer, which many Australian businesses include.

## 8. Colour usage check (done)

Every colour on the page belongs to the palette in section 2 or is a tint of it (greys for borders and secondary text). Contrast was checked for body text, labels and buttons on white, grey, black and navy. Brand red is used only for large headings, highlights and markers; buttons use the deeper button red.

## 9. Still to confirm with Deepesh

- Original logo file (SVG).
- Booking link for "Book a Growth Call".
- Client permission to name each business in "Trusted by" and in case studies.
- Timeframes for the Probiz Finance and Hills & Shores results (shown without a period).
- Pooja Choudhary's full testimonial, if longer than the single line used.
- All photos listed in section 4.
- Main phone number: the page uses **03 9111 5776**.
- ABN for the footer (shown as a placeholder).
