"use client";
import { useRef } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { refreshAfterImages } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, Title, pad, ok, countUps, SegIcon, LineChart, CHART_CSS, addChartFlow, type Kpi } from "./kit";

/**
 * E-COMMERCE BRANDS: "The store dashboard."
 * A dark analytics-dashboard design: the hero is a live store dashboard (KPI tiles with sparklines and a pulsing
 * "live" light), the journey is a conversion funnel that narrows stage by stage, services are product cards, the
 * approach is a checkout stepper and the results sit in dashboard tiles with the falling cost-per-click line.
 * Content: the client's meriity-industry-ecommerce.html, every section kept.
 */
const CSS = `
.ec { --bg: #0C0E13; --panel: #141821; --panel-2: #1A1F2B; --line: rgba(255,255,255,.09); --soft: #9AA1B2; --coral: #EC565D; --coral-l: #FF8A8E; --green: #3DD68C;
  color: #fff; background: var(--bg); }
.ec-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.ec-eyebrow { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 16px; padding: 6px 12px; border-radius: 999px; background: rgba(236,86,93,.12); border: 1px solid rgba(236,86,93,.3);
  font-size: 12.5px; font-weight: 700; letter-spacing: .06em; color: var(--coral-l); }
.ec .ec-h2 { margin: 0; font-size: clamp(2.2rem, 4.4vw, 3.8rem); line-height: 1; letter-spacing: -.04em; color: #fff; }
.ec .ix-red { color: var(--coral-l); }
.ec-lead { margin: 18px 0 0; max-width: 58ch; font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.6; color: var(--soft); }
.ec-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; margin-bottom: 44px; }
@media (min-width: 1024px) { .ec-head { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); align-items: end; gap: 56px; } .ec-head .ec-lead { margin: 0; } }
.ec-sec { padding: 96px 0; }
.ec-sec.alt { background: #10131A; }
.ec-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 24px; border-radius: 12px; font-weight: 700; font-size: 17px;
  text-decoration: none; transition: background-color .3s, color .3s, border-color .3s; }
.ec-btn.red { background: #D03C44; color: #fff; }
.ec-btn.red:hover { background: #B8323A; }
.ec-btn.ghost { border: 1px solid rgba(255,255,255,.22); color: #fff; background: rgba(255,255,255,.04); }
.ec-btn.ghost:hover { border-color: rgba(255,255,255,.6); }
.ec-btn span { transition: translate .45s cubic-bezier(.16,1,.3,1); }
.ec-btn:hover span { translate: 4px 0; }
.ec-panel { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; }

/* HERO: headline + a live store dashboard. */
.ec-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 116px 0 40px; overflow: hidden;
  background: radial-gradient(60% 60% at 80% 20%, rgba(236,86,93,.16), transparent 60%), radial-gradient(50% 50% at 10% 90%, rgba(61,214,140,.07), transparent 60%), var(--bg); }
.ec-hero::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 64px 64px; mask-image: radial-gradient(70% 70% at 60% 40%, #000, transparent); -webkit-mask-image: radial-gradient(70% 70% at 60% 40%, #000, transparent); pointer-events: none; }
.ec-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ec-crumbs { margin-bottom: 18px; font-size: 13px; color: var(--soft); }
.ec-crumbs a { color: #fff; text-decoration: none; }
.ec .ec-h1 { margin: 0; font-size: clamp(2.9rem, 6.4vw, 6rem); line-height: .94; letter-spacing: -.05em; }
.ec-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.ec-dash { padding: 18px; }
.ec-dash-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 2px 4px 14px; }
.ec-dash-top b { font-size: 15px; }
.ec-live { display: inline-flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 999px; background: rgba(61,214,140,.12); color: var(--green); font-size: 12px; font-weight: 700; white-space: nowrap; }
.ec-live i { width: 8px; height: 8px; border-radius: 50%; background: var(--green); animation: ec-pulse 1.6s ease-out infinite; }
@keyframes ec-pulse { 0% { box-shadow: 0 0 0 0 rgba(61,214,140,.6); } 100% { box-shadow: 0 0 0 10px rgba(61,214,140,0); } }
.ec-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.ec-tile { position: relative; padding: 16px; border-radius: 14px; background: var(--panel-2); border: 1px solid var(--line); overflow: hidden; transition: border-color .5s; }
.ec-tile.active { border-color: rgba(236,86,93,.6); }
.ec-tile small { display: block; font-size: 12.5px; color: var(--soft); }
.ec-tile b { display: block; margin-top: 8px; font-size: clamp(26px, 2.6vw, 34px); line-height: 1; letter-spacing: -.03em; }
.ec-tile em { display: inline-block; margin-top: 8px; padding: 3px 8px; border-radius: 6px; font-style: normal; font-size: 12px; font-weight: 700; background: rgba(61,214,140,.12); color: var(--green); }
.ec-spark { display: block; width: 100%; height: 34px; margin-top: 12px; }
.ec-spark path { fill: none; stroke: var(--coral-l); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ec-dash > a { display: inline-block; margin: 14px 4px 0; color: var(--coral-l); font-weight: 700; text-decoration: none; }
.ec-statement { position: relative; z-index: 1; margin: 44px 0 0; padding: 18px 22px; border-radius: 14px; border: 1px dashed rgba(255,255,255,.18);
  font-size: clamp(1.1rem, 1.9vw, 1.6rem); font-weight: 800; letter-spacing: -.02em; color: var(--soft); }
.ec-statement span { color: #fff; }
@media (min-width: 1024px) { .ec-hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 56px; } }
@media (min-width: 1024px) and (max-height: 860px) {
  .ec-hero { padding: 100px 0 24px; } .ec .ec-h1 { font-size: clamp(2.6rem, 5vw, 4.6rem); } .ec-tile { padding: 12px 14px; } .ec-spark { height: 24px; margin-top: 8px; } .ec-statement { margin-top: 24px; padding: 12px 18px; }
}
@media (min-width: 1024px) and (max-height: 680px) {
  .ec-hero { padding: 88px 0 14px; } .ec-ctas { margin-top: 20px; } .ec-statement { margin-top: 16px; padding: 10px 16px; font-size: 1.15rem; }
}

/* CHALLENGE: alerts. */
.ec-alerts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ec-alert { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; padding: 22px; }
.ec-alert > span { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: rgba(236,86,93,.12); color: var(--coral-l); font-weight: 900; }
.ec-alert h3 { margin: 2px 0 6px; font-size: 20px; letter-spacing: -.02em; }
.ec-alert p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
@media (min-width: 900px) { .ec-alerts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* SERVICES: product cards. */
.ec-products { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ec-prod { display: flex; flex-direction: column; overflow: hidden; color: #fff; text-decoration: none; }
.ec-prod-img { position: relative; height: 120px; display: grid; place-items: center; background: linear-gradient(135deg, #1F2532, #141821); border-bottom: 1px solid var(--line); }
.ec-prod-img span { font-size: 44px; font-weight: 900; letter-spacing: -.04em; color: rgba(255,255,255,.12); }
.ec-prod-img small { position: absolute; left: 12px; top: 12px; padding: 4px 9px; border-radius: 6px; background: var(--coral); color: #fff; font-size: 11.5px; font-weight: 800; letter-spacing: .04em; }
.ec-prod.dark .ec-prod-img { background: linear-gradient(135deg, #EC565D, #A8262E); }
.ec-prod.dark .ec-prod-img span { color: rgba(255,255,255,.35); }
.ec-prod.dark .ec-prod-img small { background: #fff; color: #A8262E; }
.ec-prod-body { display: flex; flex-direction: column; gap: 8px; flex: 1; padding: 18px; }
.ec-prod h3 { margin: 0; font-size: 21px; letter-spacing: -.02em; }
.ec-prod p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--soft); }
.ec-prod em { margin-top: auto; padding-top: 12px; display: flex; justify-content: space-between; align-items: center; font-style: normal; font-weight: 700; }
.ec-prod em i { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; font-style: normal; background: rgba(255,255,255,.08); transition: background-color .3s; }
.ec-prod:hover em i { background: var(--coral); }
@media (min-width: 640px) { .ec-products { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .ec-products { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* JOURNEY: a conversion funnel narrowing stage by stage. */
.ec-funnel { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ec-stage { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-items: center; }
.ec-layer { position: relative; margin: 0 auto; width: var(--w); min-height: 74px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 22px; border-radius: 14px;
  background: linear-gradient(90deg, rgba(236,86,93,var(--a)), rgba(236,86,93,calc(var(--a) * .55))); border: 1px solid rgba(236,86,93,.35); transform-origin: 50% 50%; }
.ec-layer h3 { margin: 0; font-size: clamp(20px, 2vw, 26px); letter-spacing: -.03em; }
.ec-layer small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.75); }
.ec-stage-copy { font-size: 15px; line-height: 1.5; color: var(--soft); text-align: center; }
.ec-stage-copy b { display: block; color: #fff; font-size: 13.5px; margin-top: 4px; }
@media (min-width: 900px) {
  .ec-stage { grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 28px; }
  .ec-stage-copy { text-align: left; }
}
@media (max-width: 599px) { .ec-layer { width: 100%; } }

/* CASE: browser-framed store + tiles. */
.ec-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px; align-items: center; }
.ec-browser { overflow: hidden; }
.ec-browser-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; border-bottom: 1px solid var(--line); }
.ec-browser-bar i { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,.18); }
.ec-browser img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: 0 0; }
.ec-facts { display: flex; flex-wrap: wrap; gap: 8px; margin: 22px 0; padding: 0; }
.ec-facts div { padding: 10px 14px; border-radius: 12px; background: var(--panel); border: 1px solid var(--line); }
.ec-facts dt { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--soft); }
.ec-facts dd { margin: 3px 0 0; font-size: 15px; }
.ec-link { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: var(--coral); text-underline-offset: 5px; }
.ec-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 36px; }
.ec-kpis > div { padding: 18px; }
.ec-kpis b { display: block; font-size: clamp(32px, 3.4vw, 48px); line-height: 1; letter-spacing: -.04em; color: var(--coral-l); }
.ec-kpis span { display: block; margin-top: 8px; font-size: 14px; line-height: 1.45; color: var(--soft); }
@media (min-width: 1024px) { .ec-case { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 56px; } .ec-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* APPROACH: a checkout stepper. */
.ec-stepper { display: flex; gap: 0; margin-bottom: 26px; }
.ec-stepper i { flex: 1; height: 4px; border-radius: 4px; margin-right: 6px; background: rgba(255,255,255,.1); overflow: hidden; }
.ec-stepper i::after { content: ""; display: block; height: 100%; background: var(--coral); transform: scaleX(0); transform-origin: left; transition: transform .9s cubic-bezier(.16,1,.3,1); }
.ec-stepper i.done::after { transform: none; }
.ec-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ec-steps li { padding: 22px; }
.ec-steps small { display: inline-block; padding: 4px 9px; border-radius: 6px; background: rgba(255,255,255,.07); font-size: 12px; font-weight: 700; color: var(--coral-l); }
.ec-steps b { display: block; margin: 12px 0 6px; font-size: 20px; }
.ec-steps p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--soft); }
@media (min-width: 700px) { .ec-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .ec-steps { grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); } }

/* SEGMENTS: customer cards. */
.ec-customers { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ec-cust { display: flex; flex-direction: column; gap: 12px; padding: 24px; }
.ec-cust-top { display: flex; align-items: center; gap: 12px; }
.ec-cust-top span { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(135deg, var(--coral), #A8262E); }
.ec-cust-top svg { width: 24px; height: 24px; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ec-cust-top small { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--soft); }
.ec-cust h3 { margin: 0; font-size: 23px; letter-spacing: -.02em; }
.ec-cust p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
.ec-ad { padding: 14px 16px; border-radius: 12px; background: #fff; color: #111; font-weight: 800; font-size: 16.5px; line-height: 1.35; }
.ec-ad small { display: block; margin-bottom: 4px; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8A8F9C; }
.ec-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
.ec-tags span { padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,.06); font-size: 13px; color: var(--soft); }
@media (min-width: 1024px) { .ec-customers { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RESULTS: dashboard tiles. */
.ec-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ec-chart { margin: 0; padding: 22px;
  --ix-grid: rgba(255,255,255,.07); --ix-axis: #7D8496; --ix-area: rgba(61,214,140,.08); --ix-line: #3DD68C; --ix-dot-fill: #141821; --ix-dot-ring: #fff; --ix-v1: #fff; --ix-v2: #7CF0B8; }
.ec-chart-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
.ec-chart-top b { font-size: 16px; }
.ec-metrics { display: grid; gap: 14px; }
.ec-metric { padding: 22px; display: flex; flex-direction: column; justify-content: center; }
.ec-metric small { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--soft); }
.ec-metric h3 { margin: 6px 0 14px; font-size: 20px; }
.ec-metric-row { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px 16px; }
.ec-metric-row b { font-size: 44px; line-height: 1; letter-spacing: -.04em; }
.ec-metric-row span { padding: 4px 10px; border-radius: 8px; background: rgba(255,255,255,.07); font-size: 13.5px; color: var(--soft); }
.ec-metric .t { height: 6px; margin-top: 16px; border-radius: 6px; background: rgba(255,255,255,.08); overflow: hidden; }
.ec-metric .t i { display: block; height: 100%; border-radius: inherit; background: var(--green); transform-origin: left; }
.ec-quote { margin: 14px 0 0; padding: 26px; }
.ec-quote blockquote { margin: 0 0 14px; font-size: 1.25rem; line-height: 1.45; }
.ec-quote b { color: var(--coral-l); }
.ec-extra { display: inline-block; margin-top: 22px; color: var(--coral-l); font-weight: 700; text-decoration: none; }
@media (min-width: 1024px) { .ec-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } }

/* WHY */
.ec-why { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px; }
.ec-badge { display: inline-block; margin-bottom: 20px; padding: 8px 14px; border-radius: 10px; background: #fff; color: #111; font-size: 13px; font-weight: 800; }
.ec-points { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ec-points > div { padding: 22px; }
.ec-points span { color: var(--green); font-weight: 900; }
.ec-points h3 { margin: 8px 0 6px; font-size: 20px; }
.ec-points p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
@media (min-width: 700px) { .ec-points { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .ec-why { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 56px; } }

/* TOOLS: integrations. MODELS: plans. */
.ec-integrations { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ec-int { padding: 20px; }
.ec-int h3 { display: flex; justify-content: space-between; align-items: center; margin: 0 0 12px; font-size: 15px; }
.ec-int h3 i { font-style: normal; font-size: 12px; font-weight: 700; color: var(--green); }
.ec-int ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.ec-int li { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; background: var(--panel-2); font-size: 14.5px; }
.ec-int li::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--green); }
@media (min-width: 640px) { .ec-integrations { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .ec-integrations { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.ec-plans { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; align-items: stretch; }
.ec-plan { display: flex; flex-direction: column; padding: 28px 24px; }
.ec-plan.featured { background: linear-gradient(180deg, #2A1519, var(--panel)); border-color: rgba(236,86,93,.6); }
.ec-plan .b { align-self: flex-start; margin-bottom: 14px; padding: 5px 11px; border-radius: 8px; background: var(--coral); font-size: 12px; font-weight: 800; }
.ec-plan small { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--soft); }
.ec-plan h3 { margin: 6px 0; font-size: 26px; letter-spacing: -.02em; }
.ec-plan > p { margin: 0 0 18px; font-size: 15.5px; color: var(--soft); }
.ec-plan ul { list-style: none; margin: 0 0 22px; padding: 0; flex: 1; display: grid; gap: 8px; align-content: start; }
.ec-plan li { display: flex; gap: 10px; font-size: 15px; }
.ec-plan li::before { content: "✓"; color: var(--green); font-weight: 900; }
@media (min-width: 1024px) { .ec-plans { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 761px) { .ec-sec { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .ec-sec { padding: 96px 0; } }
@media (prefers-reduced-motion: reduce) { .ec-live i { animation: none; } }
`;

function Head({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string[]; lead?: string }) {
  return (
    <div className="ec-head">
      <div>
        <p className="ec-eyebrow">{eyebrow}</p>
        <BlurReveal as="h2" className="ec-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="ec-lead">{lead}</p> : null}
    </div>
  );
}

// Decorative sparklines for the dashboard tiles: down for costs (▼), up for everything else.
const SPARK_UP = "M2 30 L18 26 L34 28 L50 20 L66 22 L82 14 L98 12 L114 6 L130 4";
const SPARK_DOWN = "M2 4 L18 8 L34 6 L50 14 L66 12 L82 20 L98 22 L114 26 L130 30";
const FUNNEL = [100, 84, 68, 52, 40, 32];

export default function EcommercePage({ data: D }: { data: IndustryPageData }) {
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
        const undo = countUps(root, (el) => (el.closest(".ec-hero") ? 1.1 : 0));

        // Hero: the dashboard boots, tiles fill in and their sparklines draw.
        const hero = gsap.timeline({ delay: 0.15 });
        hero
          .from(".ec-crumbs, .ec-hero .ec-eyebrow, .ec-hero .ec-lead, .ec-ctas", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.07 })
          .from(".ec-dash", { y: 40, opacity: 0, scale: 0.97, duration: 1.1, ease: EASE }, 0.3)
          .from(".ec-tile", { y: 18, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.1 }, 0.6)
          .fromTo(".ec-spark path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", stagger: 0.1 }, 0.9)
          .from(".ec-statement", { opacity: 0, y: 16, duration: 0.9, ease: EASE }, 1.1);

        // The highlighted tile moves round the dashboard while the hero is on screen.
        const tiles = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ec-tile"));
        let k = -1;
        const cycle = gsap
          .timeline({ paused: true, repeat: -1 })
          .call(() => {
            k = (k + 1) % tiles.length;
            tiles.forEach((t, i) => t.classList.toggle("active", i === k));
          })
          .to({}, { duration: 2.2 });
        ScrollTrigger.create({ trigger: ".ec-hero", start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? cycle.play() : cycle.pause()) });

        const rise = (sel: string, trigger: string, y = 30) =>
          gsap.from(sel, { y, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".ec-alert", ".ec-alerts");
        rise(".ec-prod", ".ec-products", 40);
        // Funnel: each layer narrows in from full width, top to bottom.
        gsap.from(".ec-layer", { scaleX: 1.4, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".ec-funnel") });
        gsap.from(".ec-stage-copy", { x: 20, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.15, scrollTrigger: once(".ec-funnel") });
        gsap.from(".ec-browser", { y: 50, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".ec-case") });
        rise(".ec-kpis > div", ".ec-kpis", 24);
        rise(".ec-steps li", ".ec-steps", 30);
        // Checkout stepper: segments complete one by one as the steps come in.
        const segs = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ec-stepper i"));
        ScrollTrigger.create({
          trigger: ".ec-steps",
          start: "top 80%",
          once: true,
          onEnter: () => segs.forEach((s, i) => gsap.delayedCall(0.3 + i * 0.35, () => s.classList.add("done"))),
        });
        rise(".ec-cust", ".ec-customers", 40);
        rise(".ec-points > div", ".ec-points", 24);
        rise(".ec-int", ".ec-integrations", 24);
        rise(".ec-plan", ".ec-plans", 40);

        // Results: the cost line falls month by month and the metric bars fill.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".ec-res", start: "top 78%", toggleActions: "play none none none" } });
        res.from(".ec-chart", { y: 50, opacity: 0, duration: 1, ease: EASE }).from(".ec-metric", { y: 50, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.2);
        addChartFlow(root.querySelector<SVGSVGElement>(".ec-chart .ix-chart"), res, 0.7);
        res.from(".ec-metric .t i", { scaleX: 0, duration: 1.1, ease: "power3.out", stagger: 0.15 }, 1);
        return () => {
          undo();
          tiles.forEach((t) => t.classList.remove("active"));
          segs.forEach((s) => s.classList.add("done"));
        };
      });
      // Without motion the stepper simply shows complete.
      mm.add(REDUCED, () => {
        root.querySelectorAll(".ec-stepper i").forEach((s) => s.classList.add("done"));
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
    <div ref={scope} className="ec">
      <style dangerouslySetInnerHTML={{ __html: CSS + CHART_CSS + SPOTLIGHT_CSS }} />

      {/* HERO */}
      <header className="ec-hero" id="top" aria-labelledby="ec-title">
        <div className="ec-wrap ec-hero-grid">
          <div>
            <nav className="ec-crumbs" aria-label="Breadcrumb">
              {H.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? " / " : ""}
                  {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
            <p className="ec-eyebrow">{H.eyebrow}</p>
            <BlurReveal as="h1" className="ec-h1 display" immediate>
              <span id="ec-title">
                <Title parts={H.title} />
              </span>
            </BlurReveal>
            <p className="ec-lead">{H.lead}</p>
            <div className="ec-ctas">
              <a className="ec-btn red" href={H.ctas[0].href}>
                {H.ctas[0].label} <span aria-hidden="true">→</span>
              </a>
              <a className="ec-btn ghost" href={H.ctas[1].href}>
                {H.ctas[1].label}
              </a>
            </div>
          </div>
          <aside className="ec-panel ec-dash" aria-label={H.snap.title}>
            <div className="ec-dash-top">
              <b>{H.snap.title}</b>
              <span className="ec-live">
                <i aria-hidden="true" />
                {H.snap.tag}
              </span>
            </div>
            <div className="ec-tiles">
              {ok<Kpi>(H.snap.kpis).map((k) => (
                <div key={k.k} className="ec-tile">
                  <small>{k.k}</small>
                  <b className="display">
                    <Count text={k.v} />
                  </b>
                  {k.d ? <em>{k.d}</em> : null}
                  <svg className="ec-spark" viewBox="0 0 132 34" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength={1} d={k.d?.startsWith("▼") ? SPARK_DOWN : SPARK_UP} vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
              ))}
            </div>
            <a href={H.snap.link.href}>{H.snap.link.label}</a>
          </aside>
        </div>
        <div className="ec-wrap">
          <p className="ec-statement">
            {H.statement[0]} <span>{H.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* CHALLENGE: alerts */}
      <section className="ec-sec" aria-labelledby="ec-p">
        <div className="ec-wrap">
          <Head id="ec-p" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          <div className="ec-alerts">
            {D.challenge.items.map((p) => (
              <article key={p.title} className="ec-panel ec-alert sl sl-dark">
                <span aria-hidden="true">!</span>
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES: product cards */}
      <section className="ec-sec alt" aria-labelledby="ec-w">
        <div className="ec-wrap">
          <Head id="ec-w" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
          <div className="ec-products">
            {D.services.items.map((s, i) => (
              <a key={s.title} href={s.href} className={`ec-panel ec-prod sl sl-dark${s.dark ? " dark" : ""}`}>
                <div className="ec-prod-img" aria-hidden="true">
                  <small>{s.tag}</small>
                  <span className="display">{pad(i)}</span>
                </div>
                <div className="ec-prod-body">
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <em>
                    {D.services.more}
                    <i aria-hidden="true">→</i>
                  </em>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY: funnel */}
      <section className="ec-sec" aria-labelledby="ec-j">
        <div className="ec-wrap">
          <Head id="ec-j" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <ol className="ec-funnel" aria-label={D.journey.label}>
            {D.journey.stages.map((s, i) => (
              <li key={s.title} className="ec-stage">
                <div
                  className="ec-layer"
                  style={{ ["--w" as string]: `${FUNNEL[i] ?? 30}%`, ["--a" as string]: String(0.5 - i * 0.09) }}
                >
                  <h3 className="display">{s.title}</h3>
                  <small>Stage {pad(i)}</small>
                </div>
                <div className="ec-stage-copy">
                  {s.body}
                  <b>{s.kpi}</b>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASE */}
      <section className="ec-sec alt" id="case" aria-labelledby="ec-case">
        <div className="ec-wrap">
          <div className="ec-case">
            <div>
              <p className="ec-eyebrow">{D.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="ec-h2 display">
                <span id="ec-case">
                  <Title parts={D.caseStudy.title} />
                </span>
              </BlurReveal>
              <p className="ec-lead">{D.caseStudy.lead}</p>
              <dl className="ec-facts">
                {D.caseStudy.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              {D.caseStudy.link ? (
                <a className="ec-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                  {D.caseStudy.link.label}
                </a>
              ) : null}
            </div>
            <div className="ec-panel ec-browser">
              <div className="ec-browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
            </div>
          </div>
          <div className="ec-kpis">
            {ok<Kpi>(D.caseStudy.kpis).map((k) => (
              <div key={k.k} className="ec-panel">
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
      </section>

      {/* APPROACH: checkout stepper */}
      <section className="ec-sec" aria-labelledby="ec-ap">
        <div className="ec-wrap">
          <div className="ec-head">
            <div>
              <p className="ec-eyebrow">{D.approach.eyebrow}</p>
              <BlurReveal as="h2" className="ec-h2 display">
                <span id="ec-ap">{D.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="ec-lead">{D.approach.lead}</p>
          </div>
          <div className="ec-stepper" aria-hidden="true">
            {D.approach.steps.map((s) => (
              <i key={s.title} />
            ))}
          </div>
          <ol className="ec-steps" style={{ ["--n" as string]: D.approach.steps.length }}>
            {D.approach.steps.map((s) => (
              <li key={s.title} className="ec-panel">
                <small>{s.stage}</small>
                <b className="display">{s.title}</b>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEGMENTS: customers, each with their message as an ad */}
      <section className="ec-sec alt" aria-labelledby="ec-sg">
        <div className="ec-wrap">
          <Head id="ec-sg" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="ec-customers">
            {D.segments.items.map((s) => (
              <article key={s.title} className="ec-panel ec-cust sl sl-dark">
                <div className="ec-cust-top">
                  <span>
                    <SegIcon icon={s.icon} />
                  </span>
                  <small>{s.label}</small>
                </div>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <div className="ec-ad">{s.says}</div>
                <div className="ec-tags">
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
      <section className="ec-sec" aria-labelledby="ec-rs">
        <div className="ec-wrap">
          <Head id="ec-rs" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="ec-res">
            <figure className="ec-panel ec-chart">
              <div className="ec-chart-top">
                <b>{D.results.chart.title}</b>
              </div>
              <LineChart c={D.results.chart} id="ec-c" />
            </figure>
            <div className="ec-metrics">
              {lifts.map((r) => (
                <article key={r.title} className="ec-panel ec-metric">
                  <small>{r.tag}</small>
                  <h3 className="display">{r.title}</h3>
                  <div className="ec-metric-row">
                    <b className="display">
                      <Count text={r.after} />
                    </b>
                    <span>Before: {r.before}</span>
                  </div>
                  <div className="t" aria-hidden="true">
                    <i style={{ width: `${r.afterW}%` }} />
                  </div>
                </article>
              ))}
            </div>
          </div>
          {D.results.quote ? (
            <figure className="ec-panel ec-quote">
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
          {D.results.extra ? (
            <a className="ec-extra" href={D.results.extra.href}>
              {D.results.extra.label} <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>
      </section>

      {/* WHY */}
      <section className="ec-sec alt" aria-labelledby="ec-cr">
        <div className="ec-wrap ec-why">
          <div>
            <span className="ec-badge">{D.why.badge}</span>
            <p className="ec-eyebrow">{D.why.eyebrow}</p>
            <BlurReveal as="h2" className="ec-h2 display">
              <span id="ec-cr">
                <Title parts={D.why.title} />
              </span>
            </BlurReveal>
            <p className="ec-lead">{D.why.lead}</p>
          </div>
          <div className="ec-points">
            {D.why.points.map((p) => (
              <div key={p.title} className="ec-panel">
                <span aria-hidden="true">✓</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS: integrations */}
      <section className="ec-sec" aria-labelledby="ec-tl">
        <div className="ec-wrap">
          <Head id="ec-tl" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          <div className="ec-integrations">
            {D.tools.groups.map((g) => (
              <div key={g.title} className="ec-panel ec-int">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE TO START: plans */}
      <section className="ec-sec alt" id="models" aria-labelledby="ec-m">
        <div className="ec-wrap">
          <Head id="ec-m" eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="ec-plans">
            {D.models.items.map((m) => (
              <article key={m.name} className={`ec-panel ec-plan sl sl-dark${m.featured ? " featured" : ""}`}>
                {m.badge ? <span className="b">{m.badge}</span> : null}
                <small>{m.type}</small>
                <h3 className="display">{m.name}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`ec-btn ${m.featured ? "red" : "ghost"}`} href="#contact">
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
