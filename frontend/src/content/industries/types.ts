// Shared shape of every industry page (/industries/*), rendered by components/industries/IndustryPage.tsx.
// One file per industry in this folder, each built from the client's meriity-industry-*.html (26–27 Nov).
// `tbc: true` marks a figure the HTML flags as a placeholder awaiting the client's confirmed number. They're shown
// as in the HTML for now (agreed 27 Nov); set SHOW_TBC = false in IndustryPage to hide them all at once.
import type { ClosingCopy } from "@/components/sections/Closing";

export type Kpi = { k: string; v: string; d?: string; tbc?: boolean };
type Link = { label: string; href: string };

export type IndustryChart = {
  title: string;
  label: string;
  /** Chart geometry straight from the HTML's SVG (viewBox 0 0 600 260). */
  grid: number[];
  yl: { t: string; y: number }[];
  points: { x: number; y: number }[];
  months: { t: string; x: number }[];
  v1: { t: string; x: number; y: number };
  v2: { t: string; x: number; y: number };
  tbc?: boolean;
};

export type IndustryPageData = {
  slug: string;
  name: string;
  meta: { title: string; description: string };
  hero: {
    crumbs: { label: string; href?: string }[];
    eyebrow: string;
    title: string[];
    lead: string;
    ctas: Link[];
    bg: string;
    bgPosition?: string;
    statement: string[];
    snap: { title: string; tag: string; kpis: Kpi[]; link: Link };
  };
  challenge: { eyebrow: string; title: string[]; lead: string; items: { title: string; body: string }[] };
  services: { eyebrow: string; title: string[]; lead: string; more: string; items: { tag: string; title: string; body: string; href: string; dark?: boolean }[] };
  journey: { eyebrow: string; title: string[]; lead: string; label: string; stages: { title: string; body: string; kpi: string }[] };
  caseStudy: {
    eyebrow: string;
    title: string[];
    lead: string;
    facts: { k: string; v: string }[];
    link?: Link;
    image: string;
    imageAlt: string;
    /** "site": a website screenshot, shown in a browser frame. "photo": a plain photo. */
    imageKind: "site" | "photo";
    kpis: Kpi[];
  };
  approach: { eyebrow: string; title: string; lead: string; steps: { stage: string; title: string; body: string }[] };
  segments: { eyebrow: string; title: string[]; lead: string; items: { icon: string; label: string; title: string; body: string; says: string; channels: string[] }[] };
  results: {
    eyebrow: string;
    title: string[];
    lead: string;
    chart: IndustryChart;
    lifts: { tag: string; title: string; before: string; after: string; beforeW: number; afterW: number; tbc?: boolean }[];
    quote?: { before: string; highlight: string; after: string; name: string; role: string; photo?: string };
    extra?: Link;
  };
  why: { badge: string; eyebrow: string; title: string[]; lead: string; points: { title: string; body: string }[] };
  tools: { eyebrow: string; title: string[]; groups: { title: string; items: string[] }[] };
  models: { eyebrow: string; title: string[]; lead: string; items: { name: string; type: string; desc: string; list: string[]; cta: string; featured?: boolean; badge?: string }[] };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  others: { title: string; links: Link[] };
  contact: ClosingCopy;
};
