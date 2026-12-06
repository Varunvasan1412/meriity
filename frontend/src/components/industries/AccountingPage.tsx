"use client";
import { useRef } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { refreshAfterImages } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, Title, pad, ok, countUps, SegIcon, ColumnChart, COLS_CSS, addColumnFlow, type Kpi } from "./kit";

/**
 * ACCOUNTING & TAX FIRMS: "The ledger."
 * A precise, paper-and-ruled-lines design: graph-paper backgrounds, tabular figures, ledger tables, double-ruled
 * totals and a review stamp. Signature motion: ledger lines write themselves in, totals get their double rule,
 * the stamp lands, column charts grow month by month and the journey columns are "reconciled" in turn.
 * Content: the client's meriity-industry-accounting.html, every section kept.
 */
const CSS = `
.ac { --ink: #121722; --navy: #14305E; --paper: #FBFAF6; --rule: #DCE3EC; --grid: rgba(20,48,94,.06); --muted: #5E6573; --coral: #EC565D; --coral-d: #C4323A;
  color: var(--ink); background: var(--paper); font-variant-numeric: tabular-nums; }
.ac-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.ac-paper { background-color: var(--paper);
  background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px); background-size: 28px 28px; }
.ac-mono { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; }
.ac-eyebrow { margin: 0 0 16px; font-size: 13px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--coral-d); }
.ac-eyebrow::before { content: "§ "; color: var(--navy); }
.ac .ac-h2 { margin: 0; font-size: clamp(2.2rem, 4.4vw, 3.7rem); line-height: 1; letter-spacing: -.04em; color: var(--ink); }
.ac .ix-red { color: var(--coral-d); }
.ac-lead { margin: 18px 0 0; max-width: 56ch; font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.6; color: var(--muted); }
.ac-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; margin-bottom: 44px; padding-bottom: 28px; border-bottom: 2px solid var(--ink); }
@media (min-width: 1024px) { .ac-head { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); align-items: end; gap: 56px; } .ac-head .ac-lead { margin: 0; } }
.ac-sec { padding: 96px 0; }
.ac-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 24px; border-radius: 6px; font-weight: 700; font-size: 17px;
  text-decoration: none; transition: background-color .3s, color .3s, border-color .3s; }
.ac-btn.red { background: #D03C44; color: #fff; }
.ac-btn.red:hover { background: #B8323A; }
.ac-btn.line { border: 1.5px solid var(--ink); color: var(--ink); }
.ac-btn.line:hover { background: var(--ink); color: #fff; }
.ac-btn span { transition: translate .45s cubic-bezier(.16,1,.3,1); }
.ac-btn:hover span { translate: 4px 0; }

/* HERO: graph paper, the headline, and a client ledger with a review stamp. */
.ac-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 116px 0 36px; overflow: hidden; }
.ac-hero::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 120px; background: linear-gradient(180deg, rgba(251,250,246,0), var(--paper)); pointer-events: none; }
.ac-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ac-crumbs { margin-bottom: 18px; font-size: 13px; color: var(--muted); }
.ac-crumbs a { color: var(--navy); text-decoration: none; }
.ac .ac-h1 { margin: 0; font-size: clamp(2.8rem, 6vw, 5.4rem); line-height: .95; letter-spacing: -.045em; }
.ac-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.ac-ledger { position: relative; background: #fff; border: 1px solid var(--rule); border-radius: 10px; padding: 22px 22px 20px; box-shadow: 0 40px 70px -50px rgba(18,23,34,.5); }
.ac-ledger-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 12px; border-bottom: 2px solid var(--ink); }
.ac-ledger-top b { font-size: 15px; }
.ac-ledger-top span { font-size: 12px; color: var(--muted); }
.ac-rows { list-style: none; margin: 0; padding: 0; }
.ac-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 16px; padding: 14px 0; border-bottom: 1px solid var(--rule); }
.ac-row small { font-size: 14px; color: var(--ink); }
.ac-row b { font-size: clamp(22px, 2.2vw, 28px); line-height: 1; text-align: right; }
.ac-row em { grid-column: 1 / -1; font-style: normal; font-size: 12.5px; color: #1E8A57; }
.ac-total { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; font-size: 13px; color: var(--muted); }
.ac-total a { color: var(--coral-d); font-weight: 700; text-decoration: none; }
.ac-dbl { height: 6px; margin-top: 2px; border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink); transform-origin: left; }
.ac-stamp { position: absolute; right: -8px; top: -22px; transform: rotate(-8deg); padding: 10px 14px; border: 3px solid var(--coral-d); border-radius: 8px; color: var(--coral-d);
  font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; background: rgba(255,255,255,.88); }
.ac-statement { position: relative; z-index: 1; margin: 44px 0 0; font-size: clamp(1.2rem, 2.2vw, 2rem); line-height: 1.15; letter-spacing: -.02em; font-weight: 800; color: var(--muted); }
.ac-statement span { color: var(--ink); background: linear-gradient(transparent 62%, rgba(236,86,93,.25) 62%); }
@media (min-width: 1024px) { .ac-hero-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 64px; } }
@media (min-width: 1024px) and (max-height: 860px) {
  .ac-hero { padding: 104px 0 24px; } .ac .ac-h1 { font-size: clamp(2.6rem, 5vw, 4.4rem); } .ac-row { padding: 10px 0; } .ac-statement { margin-top: 26px; }
}

/* CHALLENGE: line items. */
.ac-items { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--ink); }
.ac-item { display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 6px 20px; padding: 22px 0; border-bottom: 1px solid var(--rule); }
.ac-item > span { font-size: 14px; color: var(--coral-d); padding-top: 4px; }
.ac-item h3 { margin: 0; font-size: 22px; letter-spacing: -.02em; }
.ac-item p { grid-column: 2; margin: 0; font-size: 16px; line-height: 1.55; color: var(--muted); }
@media (min-width: 900px) { .ac-item { grid-template-columns: 80px minmax(0, .8fr) minmax(0, 1.2fr); align-items: baseline; } .ac-item p { grid-column: auto; } }

/* SERVICES: index tabs. */
.ac-tabs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px 14px; }
.ac-tab { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 26px 22px 22px; border-radius: 0 10px 10px 10px; background: #fff; border: 1px solid var(--rule);
  text-decoration: none; color: var(--ink); transition: border-color .3s; }
.ac-tab::before { content: attr(data-tag); position: absolute; left: -1px; top: -26px; height: 26px; padding: 0 14px; display: grid; place-items: center; border-radius: 8px 8px 0 0;
  background: #fff; border: 1px solid var(--rule); border-bottom: 0; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.ac-tab:hover { border-color: var(--ink); }
.ac-tab.dark { background: var(--ink); color: #fff; border-color: var(--ink); }
.ac-tab.dark::before { background: var(--ink); border-color: var(--ink); color: #FF9A9E; }
.ac-tab h3 { margin: 0; font-size: 22px; letter-spacing: -.02em; }
.ac-tab p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--muted); }
.ac-tab.dark p { color: #C9CDD6; }
.ac-tab em { margin-top: auto; font-style: normal; font-weight: 700; color: var(--coral-d); }
.ac-tab.dark em { color: #FF9A9E; }
@media (min-width: 640px) { .ac-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .ac-tabs { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* JOURNEY: a reconciliation sheet; each column is reconciled in turn. */
.ac-sheet { display: grid; grid-template-columns: minmax(0, 1fr); background: #fff; border: 1px solid var(--ink); border-radius: 8px; overflow: hidden; }
.ac-col { position: relative; padding: 0; border-top: 1px solid var(--rule); }
.ac-col:first-child { border-top: 0; }
.ac-col::before { content: ""; position: absolute; inset: 0; background: rgba(236,86,93,.07); transform: scaleY(0); transform-origin: top; transition: transform .7s cubic-bezier(.16,1,.3,1); }
.ac-col.on::before { transform: none; }
.ac-col > * { position: relative; }
.ac-col-h { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; border-bottom: 1px solid var(--rule); font-size: 13px; color: var(--muted); }
.ac-col-h i { font-style: normal; width: 22px; height: 22px; border-radius: 4px; border: 1.5px solid var(--rule); display: grid; place-items: center; font-size: 13px; color: transparent; transition: color .3s, border-color .3s, background-color .3s; }
.ac-col.on .ac-col-h i { color: #fff; background: var(--coral-d); border-color: var(--coral-d); }
.ac-col h3 { margin: 0; padding: 18px 20px 6px; font-size: 26px; letter-spacing: -.03em; }
.ac-col p { margin: 0; padding: 0 20px 18px; font-size: 15.5px; line-height: 1.5; color: var(--muted); }
.ac-col b { display: block; padding: 12px 20px; border-top: 1px dashed var(--rule); font-size: 13px; }
@media (min-width: 700px) { .ac-sheet { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ac-col:nth-child(2) { border-top: 0; } .ac-col:nth-child(even) { border-left: 1px solid var(--rule); } }
@media (min-width: 1101px) { .ac-sheet { grid-template-columns: repeat(4, minmax(0, 1fr)); } .ac-col { border-top: 0; border-left: 1px solid var(--rule); } .ac-col:first-child { border-left: 0; } }

/* CASE FILE */
.ac-case { position: relative; background: #fff; border: 1px solid var(--rule); border-radius: 0 12px 12px 12px; padding: 28px; }
.ac-case::before { content: "CASE FILE"; position: absolute; left: -1px; top: -30px; height: 30px; padding: 0 16px; display: grid; place-items: center; background: var(--ink); color: #fff;
  border-radius: 8px 8px 0 0; font-size: 12px; font-weight: 800; letter-spacing: .14em; }
.ac-case-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.ac-case-img { border-radius: 8px; overflow: hidden; aspect-ratio: 4 / 3; background: #EEF1F5; border: 1px solid var(--rule); }
.ac-case-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ac-case-img.site img { object-position: 0 0; }
.ac-dl { margin: 24px 0; border-top: 1px solid var(--ink); }
.ac-dl div { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--rule); }
.ac-dl dt { font-size: 12px; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); padding-top: 3px; }
.ac-dl dd { margin: 0; font-size: 16px; }
.ac-link { color: var(--ink); font-weight: 700; text-decoration: underline; text-decoration-color: var(--coral); text-underline-offset: 5px; }
.ac-totals { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0; margin-top: 32px; border-top: 2px solid var(--ink); }
.ac-totals > div { padding: 18px 16px 16px 0; border-bottom: 1px solid var(--rule); }
.ac-totals b { display: inline-block; font-size: clamp(32px, 3.4vw, 46px); line-height: 1; letter-spacing: -.03em; padding-bottom: 6px; border-bottom: 4px double var(--coral-d); }
.ac-totals span { display: block; margin-top: 10px; font-size: 14.5px; line-height: 1.45; color: var(--muted); }
@media (min-width: 640px) { .ac-dl div { grid-template-columns: 140px minmax(0, 1fr); } }
@media (min-width: 1024px) { .ac-case { padding: 40px; } .ac-case-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 48px; } .ac-totals { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* APPROACH: a checklist that ticks itself. */
.ac-two { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.ac-checklist { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--ink); }
.ac-checklist li { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--rule); }
.ac-box { width: 26px; height: 26px; border: 2px solid var(--ink); border-radius: 4px; margin-top: 2px; }
.ac-box svg { width: 100%; height: 100%; fill: none; stroke: var(--coral-d); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.ac-checklist small { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.ac-checklist b { display: block; margin: 4px 0; font-size: 21px; }
.ac-checklist p { margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--muted); }
@media (min-width: 1024px) { .ac-two { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 64px; } }

/* SEGMENTS: index cards. */
.ac-cards { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.ac-card { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 26px; background: #fff; border: 1px solid var(--rule); border-radius: 6px;
  background-image: repeating-linear-gradient(transparent 0 31px, #E8EEF5 31px 32px); background-position: 0 86px; }
.ac-card::before { content: ""; position: absolute; left: 0; right: 0; top: 70px; height: 2px; background: rgba(236,86,93,.45); }
.ac-card-top { display: flex; align-items: center; gap: 12px; min-height: 44px; }
.ac-card-top svg { width: 26px; height: 26px; fill: none; stroke: var(--navy); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ac-card-top small { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.ac-card h3 { margin: 14px 0 0; font-size: 24px; letter-spacing: -.02em; }
.ac-card p { margin: 0; font-size: 16px; line-height: 2; color: var(--muted); }
.ac-card blockquote { margin: 0; font-size: 18px; font-weight: 800; color: var(--coral-d); line-height: 2; }
.ac-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
.ac-tags span { padding: 4px 10px; border: 1px solid var(--rule); border-radius: 4px; background: #fff; font-size: 13px; }
@media (min-width: 1024px) { .ac-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RESULTS: column chart on a ledger card and before/after statements. */
.ac-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.ac-chart { margin: 0; background: #fff; border: 1px solid var(--rule); border-radius: 10px; padding: 24px; }
.ac-chart > b { display: block; padding-bottom: 12px; margin-bottom: 12px; border-bottom: 2px solid var(--ink); }
.ac-stmts { display: grid; gap: 18px; }
.ac-stmt { background: #fff; border: 1px solid var(--rule); border-radius: 10px; padding: 24px; display: flex; flex-direction: column; justify-content: center; }
.ac-stmt small { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.ac-stmt h3 { margin: 6px 0 16px; font-size: 22px; }
.ac-ba { display: grid; grid-template-columns: 1fr auto 1fr; align-items: end; gap: 12px; }
.ac-ba > div small { display: block; color: var(--muted); }
.ac-ba .was b { position: relative; font-size: 28px; color: var(--muted); }
.ac-ba .was b::after { content: ""; position: absolute; left: -4px; right: -4px; top: 52%; height: 2px; background: var(--coral-d); transform-origin: left; transform: scaleX(var(--strike, 1)); }
.ac-ba .now b { font-size: 40px; color: var(--coral-d); }
.ac-ba i { font-style: normal; font-size: 24px; color: var(--muted); padding-bottom: 6px; }
.ac-quote { margin: 18px 0 0; padding: 28px; border-left: 4px solid var(--coral-d); background: #fff; }
.ac-quote blockquote { margin: 0 0 16px; font-size: 1.3rem; line-height: 1.45; }
@media (min-width: 1024px) { .ac-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } }

/* WHY: clauses on navy. */
.ac-why { background: var(--navy); color: #fff; padding: 96px 0; }
.ac-why .ac-h2 { color: #fff; }
.ac-why .ac-lead { color: #C7CFE0; }
.ac-why .ac-eyebrow { color: #FF9A9E; }
.ac-why .ac-eyebrow::before { color: #fff; }
.ac-why .ac-head { border-color: rgba(255,255,255,.5); }
.ac-badge { display: inline-block; margin: 0 0 22px; padding: 8px 14px; border: 1.5px solid rgba(255,255,255,.4); border-radius: 4px; font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.ac-clauses { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
.ac-clauses > div { padding: 22px 0; border-top: 1px solid rgba(255,255,255,.18); }
.ac-clauses span { font-size: 14px; color: #FF9A9E; }
.ac-clauses h3 { margin: 6px 0 8px; font-size: 23px; }
.ac-clauses p { margin: 0; font-size: 16px; line-height: 1.55; color: #C7CFE0; }
@media (min-width: 900px) { .ac-clauses { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; } }

/* TOOLS: a two-column table. MODELS: three quote sheets. */
.ac-table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid var(--rule); }
.ac-table th, .ac-table td { text-align: left; padding: 14px 18px; border-bottom: 1px solid var(--rule); vertical-align: top; }
.ac-table th { width: 34%; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); font-weight: 700; }
.ac-table td { font-size: 15.5px; }
.ac-quotes { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; align-items: stretch; }
.ac-sheet2 { position: relative; display: flex; flex-direction: column; background: #fff; border: 1px solid var(--rule); border-radius: 8px; padding: 28px 24px; }
.ac-sheet2.featured { border: 2px solid var(--ink); }
.ac-sheet2 .ac-stamp { top: 18px; right: 18px; }
.ac-sheet2 small { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.ac-sheet2 h3 { margin: 6px 0 4px; font-size: 26px; letter-spacing: -.02em; padding-right: 110px; }
.ac-sheet2 > p { margin: 0 0 16px; font-size: 15.5px; color: var(--muted); }
.ac-sheet2 ul { list-style: none; margin: 0 0 20px; padding: 0; border-top: 2px solid var(--ink); flex: 1; }
.ac-sheet2 li { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px dotted var(--rule); font-size: 15px; }
.ac-sheet2 li::after { content: "✓"; color: var(--coral-d); font-weight: 900; }
@media (min-width: 1024px) { .ac-quotes { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 761px) { .ac-sec, .ac-why { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .ac-sec, .ac-why { padding: 96px 0; } }
`;

function Head({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string[]; lead?: string }) {
  return (
    <div className="ac-head">
      <div>
        <p className="ac-eyebrow">{eyebrow}</p>
        <BlurReveal as="h2" className="ac-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="ac-lead">{lead}</p> : null}
    </div>
  );
}

export default function AccountingPage({ data: D }: { data: IndustryPageData }) {
  const scope = useRef<HTMLDivElement>(null);
  useSpotlight(scope);
  const H = D.hero;
  const lifts = ok(D.results.lifts);

  useGSAP(
    () => {
      const root = scope.current!;
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        const undo = countUps(root, (el) => (el.closest(".ac-hero") ? 1.1 : 0));

        // Hero: the ledger writes itself line by line, the total gets its double rule, then the stamp lands.
        gsap.from(".ac-crumbs, .ac-hero .ac-eyebrow, .ac-hero .ac-lead, .ac-ctas, .ac-statement", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, delay: 0.2 });
        const led = gsap.timeline({ delay: 0.5 });
        led
          .from(".ac-ledger", { y: 40, opacity: 0, duration: 1, ease: EASE })
          .from(".ac-row", { x: -18, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.14 }, 0.4)
          .from(".ac-dbl", { scaleX: 0, duration: 0.8, ease: "power3.inOut" }, 1.1)
          .from(".ac-total", { opacity: 0, duration: 0.5 }, 1.5)
          .from(".ac-ledger .ac-stamp", { scale: 1.8, opacity: 0, rotate: -20, duration: 0.45, ease: "power4.in" }, 1.7);

        const rise = (sel: string, trigger: string, y = 30) =>
          gsap.from(sel, { y, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        gsap.from(".ac-item", { x: -24, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.12, scrollTrigger: once(".ac-items") });
        rise(".ac-tab", ".ac-tabs", 40);
        rise(".ac-col", ".ac-sheet", 24);
        gsap.from(".ac-case", { y: 50, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".ac-case") });
        gsap.from(".ac-dl div", { x: -16, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.1, scrollTrigger: once(".ac-dl") });
        gsap.from(".ac-totals > div", { y: 20, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.1, scrollTrigger: once(".ac-totals") });
        rise(".ac-card", ".ac-cards", 40);
        rise(".ac-clauses > div", ".ac-clauses", 24);
        gsap.from(".ac-table tr", { opacity: 0, x: -14, duration: 0.6, ease: EASE, stagger: 0.07, scrollTrigger: once(".ac-table") });
        rise(".ac-sheet2", ".ac-quotes", 40);

        // Checklist: each box ticks as its line comes into view.
        gsap.utils.toArray<SVGPathElement>(root.querySelectorAll(".ac-box path")).forEach((p, i) => {
          gsap.fromTo(p, { strokeDasharray: 30, strokeDashoffset: 30 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", delay: i * 0.25, scrollTrigger: once(".ac-checklist") });
        });

        // Journey: the columns are reconciled one after another, on a loop, while on screen.
        const cols = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ac-col"));
        let k = -1;
        const tick = () => {
          k = (k + 1) % (cols.length + 1);
          cols.forEach((c, i) => c.classList.toggle("on", i < k));
        };
        const loop = gsap.timeline({ paused: true, repeat: -1 }).call(tick).to({}, { duration: 1.4 });
        ScrollTrigger.create({ trigger: ".ac-sheet", start: "top 80%", end: "bottom top", onToggle: (st) => (st.isActive ? loop.play() : loop.pause()) });

        // Results: chart card in, columns grow, statements in and the old figures are struck through.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".ac-res", start: "top 78%", toggleActions: "play none none none" } });
        res.from(".ac-chart", { y: 50, opacity: 0, duration: 1, ease: EASE }).from(".ac-stmt", { y: 50, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.2);
        addColumnFlow(root.querySelector<SVGSVGElement>(".ac-chart .ix-cols"), res, 0.5);
        res.fromTo(".ac-ba .was b", { "--strike": 0 }, { "--strike": 1, duration: 0.6, ease: "power2.out", stagger: 0.3 }, 1.4);
        return () => {
          undo();
          cols.forEach((c) => c.classList.remove("on"));
        };
      });
      const stop = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(root.querySelectorAll("img")));
      return () => {
        stop();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="ac">
      <style dangerouslySetInnerHTML={{ __html: CSS + COLS_CSS + SPOTLIGHT_CSS }} />

      {/* HERO */}
      <header className="ac-hero ac-paper" id="top" aria-labelledby="ac-title">
        <div className="ac-wrap ac-hero-grid">
          <div>
            <nav className="ac-crumbs ac-mono" aria-label="Breadcrumb">
              {H.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? " / " : ""}
                  {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
            <p className="ac-eyebrow">{H.eyebrow}</p>
            <BlurReveal as="h1" className="ac-h1 display" immediate>
              <span id="ac-title">
                <Title parts={H.title} />
              </span>
            </BlurReveal>
            <p className="ac-lead">{H.lead}</p>
            <div className="ac-ctas">
              <a className="ac-btn red" href={H.ctas[0].href}>
                {H.ctas[0].label} <span aria-hidden="true">→</span>
              </a>
              <a className="ac-btn line" href={H.ctas[1].href}>
                {H.ctas[1].label}
              </a>
            </div>
          </div>
          <aside className="ac-ledger" aria-label={H.snap.title}>
            <span className="ac-stamp">{H.snap.tag}</span>
            <div className="ac-ledger-top">
              <b>{H.snap.title}</b>
            </div>
            <ul className="ac-rows">
              {ok<Kpi>(H.snap.kpis).map((k) => (
                <li key={k.k} className="ac-row">
                  <small>{k.k}</small>
                  <b className="display">
                    <Count text={k.v} />
                  </b>
                  {k.d ? <em className="ac-mono">{k.d}</em> : null}
                </li>
              ))}
            </ul>
            <div className="ac-dbl" aria-hidden="true" />
            <div className="ac-total">
              <span className="ac-mono">Reviewed</span>
              <a href={H.snap.link.href}>{H.snap.link.label}</a>
            </div>
          </aside>
        </div>
        <div className="ac-wrap">
          <p className="ac-statement">
            {H.statement[0]} <span>{H.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* CHALLENGE: line items */}
      <section className="ac-sec" aria-labelledby="ac-p">
        <div className="ac-wrap">
          <Head id="ac-p" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          <ol className="ac-items">
            {D.challenge.items.map((p, i) => (
              <li key={p.title} className="ac-item">
                <span className="ac-mono">{pad(i)}.</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SERVICES: index tabs */}
      <section className="ac-sec ac-paper" aria-labelledby="ac-w">
        <div className="ac-wrap">
          <Head id="ac-w" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
          <div className="ac-tabs" style={{ paddingTop: 26 }}>
            {D.services.items.map((s) => (
              <a key={s.title} href={s.href} data-tag={s.tag} className={`ac-tab sl${s.dark ? " dark sl-dark" : ""}`}>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <em>
                  {D.services.more} <span aria-hidden="true">→</span>
                </em>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY: reconciliation sheet */}
      <section className="ac-sec" aria-labelledby="ac-j">
        <div className="ac-wrap">
          <Head id="ac-j" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <div className="ac-sheet" aria-label={D.journey.label}>
            {D.journey.stages.map((s, i) => (
              <div key={s.title} className="ac-col">
                <div className="ac-col-h ac-mono">
                  <span>Stage {pad(i)}</span>
                  <i aria-hidden="true">✓</i>
                </div>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE FILE */}
      <section className="ac-sec ac-paper" id="case" aria-labelledby="ac-case">
        <div className="ac-wrap" style={{ paddingTop: 30 }}>
          <div className="ac-case">
            <div className="ac-case-grid">
              <div>
                <p className="ac-eyebrow">{D.caseStudy.eyebrow}</p>
                <BlurReveal as="h2" className="ac-h2 display">
                  <span id="ac-case">
                    <Title parts={D.caseStudy.title} />
                  </span>
                </BlurReveal>
                <p className="ac-lead">{D.caseStudy.lead}</p>
                <dl className="ac-dl">
                  {D.caseStudy.facts.map((f) => (
                    <div key={f.k}>
                      <dt className="ac-mono">{f.k}</dt>
                      <dd>{f.v}</dd>
                    </div>
                  ))}
                </dl>
                {D.caseStudy.link ? (
                  <a className="ac-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                    {D.caseStudy.link.label}
                  </a>
                ) : null}
              </div>
              <div className={`ac-case-img${D.caseStudy.imageKind === "site" ? " site" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
              </div>
            </div>
            <div className="ac-totals">
              {ok<Kpi>(D.caseStudy.kpis).map((k) => (
                <div key={k.k}>
                  <b className="display">
                    <Count text={k.v} />
                  </b>
                  <span>
                    {k.k}
                    <br />
                    {k.d}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH: checklist */}
      <section className="ac-sec" aria-labelledby="ac-ap">
        <div className="ac-wrap ac-two">
          <div>
            <p className="ac-eyebrow">{D.approach.eyebrow}</p>
            <BlurReveal as="h2" className="ac-h2 display">
              <span id="ac-ap">{D.approach.title}</span>
            </BlurReveal>
            <p className="ac-lead">{D.approach.lead}</p>
          </div>
          <ol className="ac-checklist">
            {D.approach.steps.map((s) => (
              <li key={s.title}>
                <span className="ac-box" aria-hidden="true">
                  <svg viewBox="0 0 26 26">
                    <path d="M6 13.5l4.5 4.5L20 8" />
                  </svg>
                </span>
                <div>
                  <small className="ac-mono">{s.stage}</small>
                  <b className="display">{s.title}</b>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEGMENTS: index cards */}
      <section className="ac-sec ac-paper" aria-labelledby="ac-sg">
        <div className="ac-wrap">
          <Head id="ac-sg" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="ac-cards">
            {D.segments.items.map((s) => (
              <article key={s.title} className="ac-card">
                <div className="ac-card-top">
                  <SegIcon icon={s.icon} />
                  <small className="ac-mono">{s.label}</small>
                </div>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <blockquote>{s.says}</blockquote>
                <div className="ac-tags">
                  {s.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="ac-sec" aria-labelledby="ac-rs">
        <div className="ac-wrap">
          <Head id="ac-rs" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="ac-res">
            <figure className="ac-chart">
              <b>{D.results.chart.title}</b>
              <ColumnChart c={D.results.chart} />
            </figure>
            <div className="ac-stmts">
              {lifts.map((r) => (
                <article key={r.title} className="ac-stmt">
                  <small className="ac-mono">{r.tag}</small>
                  <h3 className="display">{r.title}</h3>
                  <div className="ac-ba">
                    <div className="was">
                      <small>Before</small>
                      <b className="display">{r.before}</b>
                    </div>
                    <i aria-hidden="true">→</i>
                    <div className="now">
                      <small>With Meriity</small>
                      <b className="display">
                        <Count text={r.after} />
                      </b>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {D.results.quote ? (
            <figure className="ac-quote">
              <blockquote>
                {D.results.quote.before}
                <b>{D.results.quote.highlight}</b>
                {D.results.quote.after}
              </blockquote>
              <figcaption>
                <b>{D.results.quote.name}</b>, {D.results.quote.role}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {/* WHY: clauses */}
      <section className="ac-why" aria-labelledby="ac-cr">
        <div className="ac-wrap">
          <p className="ac-badge">{D.why.badge}</p>
          <Head id="ac-cr" eyebrow={D.why.eyebrow} title={D.why.title} lead={D.why.lead} />
          <div className="ac-clauses">
            {D.why.points.map((p, i) => (
              <div key={p.title}>
                <span className="ac-mono">§ {i + 1}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="ac-sec ac-paper" aria-labelledby="ac-tl">
        <div className="ac-wrap">
          <Head id="ac-tl" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          <table className="ac-table">
            <tbody>
              {D.tools.groups.map((g) => (
                <tr key={g.title}>
                  <th scope="row" className="ac-mono">
                    {g.title}
                  </th>
                  <td>{g.items.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* WHERE TO START: quote sheets */}
      <section className="ac-sec" id="models" aria-labelledby="ac-m">
        <div className="ac-wrap">
          <Head id="ac-m" eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="ac-quotes">
            {D.models.items.map((m) => (
              <article key={m.name} className={`ac-sheet2 sl${m.featured ? " featured" : ""}`}>
                {m.badge ? <span className="ac-stamp">{m.badge}</span> : null}
                <small className="ac-mono">{m.type}</small>
                <h3 className="display">{m.name}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`ac-btn ${m.featured ? "red" : "line"}`} href="#contact">
                  {m.cta} {m.featured ? <span aria-hidden="true">→</span> : null}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
