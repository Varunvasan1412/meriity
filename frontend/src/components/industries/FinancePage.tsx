"use client";
import { useRef } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { refreshAfterImages } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, Title, pad, ok, countUps, SegIcon, LineChart, CHART_CSS, addChartFlow, type Kpi } from "./kit";

/**
 * FINANCE & WEALTH MANAGEMENT: "The portfolio."
 * A deep-navy, private-bank design: a growth curve drawing itself behind the hero headline, a holdings statement,
 * a ticker tape of results, a "trust ladder" journey that climbs step by step, a gold-ruled case statement and an
 * allocation bar for the results. Content: the client's meriity-industry-financial-services.html, every section kept.
 */
const CSS = `
.fn { --navy: #0B1A33; --navy-2: #10264A; --line: rgba(255,255,255,.12); --soft: #A9B6CC; --gold: #D9B26F; --coral: #EC565D; --coral-l: #FF8A8E;
  color: #fff; background: var(--navy); }
.fn-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.fn-eyebrow { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 18px; font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--gold); }
.fn-eyebrow::before { content: ""; width: 28px; height: 1px; background: var(--gold); }
.fn .fn-h2 { margin: 0; font-size: clamp(2.2rem, 4.4vw, 3.8rem); line-height: 1; letter-spacing: -.04em; color: #fff; }
.fn .ix-red { color: var(--coral-l); }
.fn-lead { margin: 18px 0 0; max-width: 58ch; font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.6; color: var(--soft); }
.fn-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; margin-bottom: 48px; }
@media (min-width: 1024px) { .fn-head { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); align-items: end; gap: 56px; } .fn-head .fn-lead { margin: 0; } }
.fn-sec { padding: 96px 0; border-top: 1px solid var(--line); }
.fn-sec.alt { background: var(--navy-2); }
.fn-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 999px; font-weight: 700; font-size: 17px;
  text-decoration: none; transition: background-color .3s, color .3s, border-color .3s; }
.fn-btn.red { background: #D03C44; color: #fff; }
.fn-btn.red:hover { background: #B8323A; }
.fn-btn.ghost { border: 1px solid rgba(255,255,255,.35); color: #fff; }
.fn-btn.ghost:hover { border-color: #fff; background: rgba(255,255,255,.08); }
.fn-btn span { transition: translate .45s cubic-bezier(.16,1,.3,1); }
.fn-btn:hover span { translate: 4px 0; }

/* HERO: a growth curve behind the headline + a holdings statement. */
.fn-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 120px 0 0; overflow: hidden;
  background: radial-gradient(90% 70% at 85% 10%, rgba(217,178,111,.16), transparent 60%), radial-gradient(70% 60% at 0% 100%, rgba(236,86,93,.12), transparent 60%), var(--navy); }
.fn-curve { position: absolute; inset: auto 0 64px 0; height: 62%; width: 100%; pointer-events: none; }
.fn-curve .g line { stroke: rgba(255,255,255,.06); stroke-width: 1; }
.fn-curve .c { fill: none; stroke: url(#fn-stroke); stroke-width: 3; stroke-linecap: round; }
.fn-curve .a { fill: url(#fn-fill); }
.fn-hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.fn-crumbs { margin-bottom: 18px; font-size: 13px; color: var(--soft); }
.fn-crumbs a { color: #fff; text-decoration: none; }
.fn .fn-h1 { margin: 0; font-size: clamp(2.9rem, 6.2vw, 5.8rem); line-height: .95; letter-spacing: -.045em; }
.fn-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.fn-hold { position: relative; border-radius: 20px; padding: 24px; background: rgba(11,26,51,.72); border: 1px solid rgba(217,178,111,.35); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.fn-hold-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.fn-hold-top b { font-size: 15px; }
.fn-hold-top span { padding: 5px 10px; border-radius: 999px; border: 1px solid rgba(217,178,111,.5); color: var(--gold); font-size: 12px; font-weight: 700; white-space: nowrap; }
.fn-hold ul { list-style: none; margin: 0; padding: 0; }
.fn-hold li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 16px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.fn-hold li small { font-size: 14px; color: var(--soft); }
.fn-hold li b { font-size: clamp(24px, 2.4vw, 30px); line-height: 1; }
.fn-hold li em { grid-column: 1 / -1; font-style: normal; font-size: 12.5px; color: #7FD8A8; }
.fn-hold li em.down { color: var(--coral-l); }
.fn-hold > a { display: inline-block; margin-top: 16px; color: var(--gold); font-weight: 700; text-decoration: none; }
.fn-tape { position: relative; z-index: 1; margin-top: 48px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: rgba(0,0,0,.18); overflow: hidden; }
.fn-tape-in { display: flex; width: max-content; animation: fn-tape 38s linear infinite; }
.fn-tape-in > div { display: flex; }
.fn-tape span { display: inline-flex; align-items: center; gap: 10px; padding: 16px 28px; white-space: nowrap; font-size: 15px; color: var(--soft); border-right: 1px solid var(--line); }
.fn-tape span b { color: #fff; }
.fn-tape span i { font-style: normal; color: var(--gold); }
@keyframes fn-tape { to { transform: translate3d(-50%, 0, 0); } }
.fn-statement { margin: 0; padding: 20px 0; font-size: clamp(1.1rem, 1.8vw, 1.6rem); font-weight: 800; letter-spacing: -.02em; color: var(--soft); position: relative; z-index: 1; }
.fn-statement span { color: #fff; }
@media (min-width: 1024px) { .fn-hero-grid { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: 64px; } }
@media (min-width: 1024px) and (max-height: 860px) {
  .fn-hero { padding-top: 104px; } .fn .fn-h1 { font-size: clamp(2.6rem, 5vw, 4.6rem); } .fn-hold li { padding: 10px 0; } .fn-tape { margin-top: 28px; } .fn-tape span { padding: 12px 24px; }
}
@media (min-width: 1024px) and (max-height: 760px) {
  .fn-hero { padding-top: 90px; } .fn .fn-h1 { font-size: clamp(2.4rem, 4.4vw, 4rem); } .fn-lead { margin-top: 12px; } .fn-ctas { margin-top: 20px; }
  .fn-hold { padding: 18px; } .fn-hold li { padding: 8px 0; } .fn-tape { margin-top: 20px; } .fn-tape span { padding: 10px 22px; } .fn-statement { padding: 12px 0; }
}

/* CHALLENGE: risk disclosures. */
.fn-risks { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fn-risk { display: grid; grid-template-columns: 46px minmax(0, 1fr); gap: 16px; padding: 24px; border-radius: 16px; background: rgba(255,255,255,.035); border: 1px solid var(--line); }
.fn-risk > span { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(236,86,93,.5); color: var(--coral-l); font-weight: 800; font-size: 14px; }
.fn-risk h3 { margin: 4px 0 6px; font-size: 21px; letter-spacing: -.02em; }
.fn-risk p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
@media (min-width: 900px) { .fn-risks { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* SERVICES: an allocation. */
.fn-alloc { display: flex; height: 12px; border-radius: 999px; overflow: hidden; margin-bottom: 28px; gap: 3px; }
.fn-alloc i { flex: 1; background: rgba(255,255,255,.18); transform-origin: left; }
.fn-alloc i:nth-child(1) { background: var(--coral); } .fn-alloc i:nth-child(2) { background: var(--gold); } .fn-alloc i:nth-child(3) { background: #7C93BC; }
.fn-alloc i:nth-child(4) { background: #4C6894; } .fn-alloc i:nth-child(5) { background: #C9D3E3; }
.fn-assets { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fn-asset { display: flex; flex-direction: column; gap: 10px; min-height: 250px; padding: 24px; border-radius: 18px; background: rgba(255,255,255,.04); border: 1px solid var(--line); color: #fff; text-decoration: none; }
.fn-asset.dark { background: #fff; color: var(--navy); }
.fn-asset small { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--soft); }
.fn-asset small::before { content: ""; width: 10px; height: 10px; border-radius: 3px; background: var(--c, var(--coral)); }
.fn-asset.dark small { color: #5B6680; }
.fn-asset h3 { margin: 6px 0 0; font-size: 23px; letter-spacing: -.02em; }
.fn-asset p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--soft); }
.fn-asset.dark p { color: #4B5670; }
.fn-asset em { margin-top: auto; font-style: normal; font-weight: 700; color: var(--gold); }
.fn-asset.dark em { color: #C4323A; }
@media (min-width: 640px) { .fn-assets { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .fn-assets { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* JOURNEY: a trust ladder; the rungs climb and light in turn. */
.fn-ladder { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; align-items: end; }
.fn-rung { position: relative; padding: 24px; border-radius: 18px; background: rgba(255,255,255,.04); border: 1px solid var(--line); transition: border-color .5s, background-color .5s; }
.fn-rung.active { border-color: rgba(217,178,111,.7); background: rgba(217,178,111,.08); }
.fn-rung small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-rung h3 { margin: 8px 0; font-size: 26px; letter-spacing: -.03em; }
.fn-rung p { margin: 0 0 16px; font-size: 15.5px; line-height: 1.5; color: var(--soft); }
.fn-rung b { display: block; padding-top: 14px; border-top: 1px solid var(--line); font-size: 14px; }
.fn-bar { position: absolute; left: 24px; right: 24px; top: 0; height: 2px; background: var(--gold); transform: scaleX(0); transform-origin: left; transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
.fn-rung.active .fn-bar { transform: none; }
@media (min-width: 700px) { .fn-ladder { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) {
  .fn-ladder { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .fn-rung:nth-child(1) { margin-top: 96px; } .fn-rung:nth-child(2) { margin-top: 64px; } .fn-rung:nth-child(3) { margin-top: 32px; }
}

/* CASE: a statement with a browser-framed screenshot. */
.fn-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.fn-browser { border-radius: 14px; overflow: hidden; background: #fff; border: 1px solid rgba(217,178,111,.4); box-shadow: 0 60px 100px -60px rgba(0,0,0,.8); }
.fn-browser-bar { display: flex; gap: 6px; align-items: center; padding: 10px 14px; background: #EEF1F6; }
.fn-browser-bar i { width: 10px; height: 10px; border-radius: 50%; background: #C9D0DC; }
.fn-browser img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: 0 0; }
.fn-facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; margin: 26px 0; background: var(--line); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; }
.fn-facts div { padding: 14px 16px; background: var(--navy); }
.fn-facts dt { font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-facts dd { margin: 4px 0 0; font-size: 15.5px; }
.fn-link { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: var(--gold); text-underline-offset: 5px; }
.fn-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 48px; border-top: 1px solid var(--gold); }
.fn-kpis > div { padding: 22px 16px 0 0; }
.fn-kpis b { display: block; font-size: clamp(36px, 4vw, 58px); line-height: 1; letter-spacing: -.04em; color: var(--gold); }
.fn-kpis span { display: block; margin-top: 10px; font-size: 14.5px; line-height: 1.45; color: var(--soft); }
@media (min-width: 1024px) { .fn-case { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 64px; } .fn-kpis { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* APPROACH: a horizontal timeline. */
.fn-time { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; position: relative; }
.fn-time li { position: relative; padding-left: 30px; }
.fn-time li::before { content: ""; position: absolute; left: 0; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: var(--navy); border: 2px solid var(--gold); }
.fn-time li::after { content: ""; position: absolute; left: 6px; top: 24px; bottom: -22px; width: 1px; background: var(--line); }
.fn-time li:last-child::after { display: none; }
.fn-time small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-time b { display: block; margin: 6px 0; font-size: 21px; }
.fn-time p { margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--soft); }
@media (min-width: 1024px) {
  .fn-time { grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: 28px; padding-top: 34px; }
  .fn-time li { padding-left: 0; }
  .fn-time li::before { top: -34px; }
  .fn-time li::after { left: 18px; right: -28px; top: -28px; bottom: auto; width: auto; height: 1px; }
}

/* SEGMENTS: client profiles. */
.fn-profiles { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.fn-prof { display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 20px; background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.02)); border: 1px solid var(--line); }
.fn-prof-ic { width: 52px; height: 52px; border-radius: 14px; display: grid; place-items: center; background: rgba(217,178,111,.12); border: 1px solid rgba(217,178,111,.35); }
.fn-prof-ic svg { width: 26px; height: 26px; fill: none; stroke: var(--gold); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.fn-prof small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--soft); }
.fn-prof h3 { margin: 0; font-size: 24px; letter-spacing: -.02em; }
.fn-prof p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
.fn-prof blockquote { margin: 4px 0; padding-left: 14px; border-left: 2px solid var(--coral); font-size: 17px; font-weight: 700; line-height: 1.4; }
.fn-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
.fn-tags span { padding: 5px 11px; border-radius: 999px; border: 1px solid var(--line); font-size: 13px; color: var(--soft); }
@media (min-width: 1024px) { .fn-profiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RESULTS: a performance chart and before/after allocation bars. */
.fn-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.fn-chart { margin: 0; padding: 26px; border-radius: 20px; background: #081428; border: 1px solid var(--line);
  --ix-grid: rgba(255,255,255,.08); --ix-axis: #7F8CA6; --ix-area: rgba(217,178,111,.12); --ix-line: #D9B26F; --ix-dot-fill: #081428; --ix-dot-ring: #fff; --ix-v1: #fff; --ix-v2: #F2D49B; }
.fn-chart-top { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.fn-chart-top b { font-size: 16px; }
.fn-chart-top span { font-size: 12px; color: var(--soft); }
.fn-lifts { display: grid; gap: 16px; }
.fn-lift { padding: 24px; border-radius: 20px; background: rgba(255,255,255,.04); border: 1px solid var(--line); display: flex; flex-direction: column; justify-content: center; }
.fn-lift small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-lift h3 { margin: 6px 0 18px; font-size: 21px; }
.fn-ab { display: grid; grid-template-columns: 92px minmax(0, 1fr) auto; align-items: center; gap: 10px 14px; font-size: 13.5px; color: var(--soft); }
.fn-ab .t { height: 10px; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }
.fn-ab .t i { display: block; height: 100%; border-radius: inherit; background: #6E7F9F; transform-origin: left; }
.fn-ab .t.now i { background: linear-gradient(90deg, var(--gold), #F2D49B); }
.fn-ab b { color: #fff; font-size: 17px; }
.fn-ab b.now { color: var(--gold); font-size: 22px; }
.fn-extra { display: inline-block; margin-top: 22px; color: var(--gold); font-weight: 700; text-decoration: none; }
.fn-quote { margin: 18px 0 0; padding: 28px; border-radius: 20px; border: 1px solid rgba(217,178,111,.35); }
.fn-quote blockquote { margin: 0 0 14px; font-size: 1.3rem; line-height: 1.45; }
.fn-quote b { color: var(--gold); }
@media (min-width: 1024px) { .fn-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } }

/* WHY: gold seal + principles. */
.fn-why { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: start; }
.fn-seal { display: inline-grid; place-items: center; width: 150px; height: 150px; border-radius: 50%; border: 1px solid var(--gold); text-align: center; padding: 18px;
  font-size: 13px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--gold); outline: 1px dashed rgba(217,178,111,.45); outline-offset: 6px; margin: 8px 0 28px 8px; }
.fn-principles { display: grid; gap: 14px; }
.fn-principles > div { display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; padding: 22px; border-radius: 16px; background: rgba(255,255,255,.04); border: 1px solid var(--line); }
.fn-principles span { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--gold); color: var(--navy); font-weight: 900; }
.fn-principles h3 { margin: 2px 0 6px; font-size: 21px; }
.fn-principles p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--soft); }
@media (min-width: 1024px) { .fn-why { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 64px; } }

/* TOOLS + MODELS */
.fn-tools { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fn-tool { padding: 22px; border-radius: 16px; border: 1px solid var(--line); background: rgba(255,255,255,.03); }
.fn-tool h3 { margin: 0 0 12px; font-size: 14px; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-tool ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.fn-tool li { padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,.07); font-size: 14px; }
@media (min-width: 640px) { .fn-tools { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .fn-tools { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.fn-models { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: stretch; }
.fn-model { display: flex; flex-direction: column; padding: 30px 26px; border-radius: 22px; background: rgba(255,255,255,.04); border: 1px solid var(--line); }
.fn-model.featured { background: #fff; color: var(--navy); border-color: #fff; }
.fn-model .b { align-self: flex-start; margin-bottom: 14px; padding: 5px 11px; border-radius: 999px; background: var(--gold); color: var(--navy); font-size: 12px; font-weight: 800; }
.fn-model small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--gold); }
.fn-model.featured small { color: #9C7838; }
.fn-model h3 { margin: 6px 0; font-size: 27px; letter-spacing: -.02em; }
.fn-model > p { margin: 0 0 18px; font-size: 15.5px; color: var(--soft); }
.fn-model.featured > p { color: #4B5670; }
.fn-model ul { list-style: none; margin: 0 0 22px; padding: 0; flex: 1; }
.fn-model li { position: relative; padding: 9px 0 9px 26px; border-top: 1px solid var(--line); font-size: 15px; }
.fn-model.featured li { border-color: #E3E7EF; }
.fn-model li::before { content: ""; position: absolute; left: 2px; top: 15px; width: 10px; height: 6px; border-left: 2px solid var(--gold); border-bottom: 2px solid var(--gold); transform: rotate(-45deg); }
.fn-model .fn-btn.ghost { color: #fff; }
@media (min-width: 1024px) { .fn-models { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 761px) { .fn-sec { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .fn-sec { padding: 96px 0; } }
/* Keep the tape still for reduced motion and while off screen. */
@media (prefers-reduced-motion: reduce) { .fn-tape-in { animation: none; } }
.fn-tape.is-off .fn-tape-in { animation-play-state: paused; }
`;

function Head({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string[]; lead?: string }) {
  return (
    <div className="fn-head">
      <div>
        <p className="fn-eyebrow">{eyebrow}</p>
        <BlurReveal as="h2" className="fn-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="fn-lead">{lead}</p> : null}
    </div>
  );
}

const ASSET_COLORS = ["#EC565D", "#D9B26F", "#7C93BC", "#4C6894", "#C9D3E3"];

export default function FinancePage({ data: D }: { data: IndustryPageData }) {
  const scope = useRef<HTMLDivElement>(null);
  useSpotlight(scope);
  const H = D.hero;
  const kpis = ok<Kpi>(H.snap.kpis);
  const lifts = ok(D.results.lifts);
  const tape = [...kpis, ...ok<Kpi>(D.caseStudy.kpis)];

  useGSAP(
    () => {
      const root = scope.current!;
      // The ticker tape only runs while it's on screen.
      const tapeEl = root.querySelector(".fn-tape");
      const st = tapeEl
        ? ScrollTrigger.create({ trigger: tapeEl, start: "top bottom", end: "bottom top", onToggle: (s) => tapeEl.classList.toggle("is-off", !s.isActive) })
        : null;
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        const undo = countUps(root, (el) => (el.closest(".fn-hero") ? 1.2 : 0));

        // Hero: the growth curve draws itself, the area rises, then the holdings statement fills in.
        const hero = gsap.timeline({ delay: 0.15 });
        hero
          .fromTo(".fn-curve .c", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut" })
          .from(".fn-curve .a", { opacity: 0, duration: 1.6 }, 0.9)
          .from(".fn-crumbs, .fn-hero .fn-eyebrow, .fn-hero .fn-lead, .fn-ctas", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.07 }, 0.1)
          .from(".fn-hold", { x: 40, opacity: 0, duration: 1.1, ease: EASE }, 0.5)
          .from(".fn-hold li", { y: 14, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.12 }, 0.9)
          .from(".fn-tape, .fn-statement", { opacity: 0, duration: 0.9 }, 1.2);

        const rise = (sel: string, trigger: string, y = 30) =>
          gsap.from(sel, { y, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".fn-risk", ".fn-risks");
        gsap.from(".fn-alloc i", { scaleX: 0, duration: 1, ease: "power3.out", stagger: 0.1, scrollTrigger: once(".fn-alloc") });
        rise(".fn-asset", ".fn-assets", 40);
        rise(".fn-rung", ".fn-ladder", 60);
        gsap.from(".fn-browser", { y: 60, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".fn-case") });
        gsap.from(".fn-kpis > div", { y: 24, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.1, scrollTrigger: once(".fn-kpis") });
        gsap.from(".fn-time li", { y: 24, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.14, scrollTrigger: once(".fn-time") });
        rise(".fn-prof", ".fn-profiles", 40);
        gsap.from(".fn-seal", { rotate: -90, scale: 0.6, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".fn-seal") });
        rise(".fn-principles > div", ".fn-principles", 24);
        rise(".fn-tool", ".fn-tools", 24);
        rise(".fn-model", ".fn-models", 40);

        // Journey: the rungs light one after another, climbing, on a loop while on screen.
        const rungs = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".fn-rung"));
        let k = -1;
        const loop = gsap
          .timeline({ paused: true, repeat: -1 })
          .call(() => {
            k = (k + 1) % rungs.length;
            rungs.forEach((r, i) => r.classList.toggle("active", i === k));
          })
          .to({}, { duration: 1.8 });
        ScrollTrigger.create({ trigger: ".fn-ladder", start: "top 80%", end: "bottom top", onToggle: (s) => (s.isActive ? loop.play() : loop.pause()) });

        // Results: the chart flows month by month, then the before/after bars fill.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".fn-res", start: "top 78%", toggleActions: "play none none none" } });
        res.from(".fn-chart", { y: 50, opacity: 0, duration: 1, ease: EASE }).from(".fn-lift", { y: 50, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.2);
        addChartFlow(root.querySelector<SVGSVGElement>(".fn-chart .ix-chart"), res, 0.7);
        res.from(".fn-ab .t i", { scaleX: 0, duration: 1.1, ease: "power3.out", stagger: 0.12 }, 1);
        return () => {
          undo();
          rungs.forEach((r) => r.classList.remove("active"));
        };
      });
      const stop = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(root.querySelectorAll("img")));
      return () => {
        stop();
        st?.kill();
        mm.revert();
      };
    },
    { scope },
  );

  // A smooth, rising curve for the hero backdrop (decorative).
  const curve = "M0 300 C 120 290, 200 280, 300 250 S 480 230, 560 190 S 720 150, 800 120 S 960 60, 1000 40";

  return (
    <div ref={scope} className="fn">
      <style dangerouslySetInnerHTML={{ __html: CSS + CHART_CSS + SPOTLIGHT_CSS }} />

      {/* HERO */}
      <header className="fn-hero" id="top" aria-labelledby="fn-title">
        <svg className="fn-curve" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="fn-stroke" x1="0" x2="1">
              <stop offset="0" stopColor="#D9B26F" stopOpacity=".15" />
              <stop offset=".7" stopColor="#D9B26F" stopOpacity=".7" />
              <stop offset="1" stopColor="#FF8A8E" />
            </linearGradient>
            <linearGradient id="fn-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#D9B26F" stopOpacity=".16" />
              <stop offset="1" stopColor="#D9B26F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="g">
            {[64, 128, 192, 256].map((y) => (
              <line key={y} x1="0" x2="1000" y1={y} y2={y} />
            ))}
          </g>
          <path className="a" d={`${curve} L1000 320 L0 320 Z`} />
          <path className="c" pathLength={1} d={curve} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="fn-wrap fn-hero-grid">
          <div>
            <nav className="fn-crumbs" aria-label="Breadcrumb">
              {H.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? " / " : ""}
                  {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
            <p className="fn-eyebrow">{H.eyebrow}</p>
            <BlurReveal as="h1" className="fn-h1 display" immediate>
              <span id="fn-title">
                <Title parts={H.title} />
              </span>
            </BlurReveal>
            <p className="fn-lead">{H.lead}</p>
            <div className="fn-ctas">
              <a className="fn-btn red" href={H.ctas[0].href}>
                {H.ctas[0].label} <span aria-hidden="true">→</span>
              </a>
              <a className="fn-btn ghost" href={H.ctas[1].href}>
                {H.ctas[1].label}
              </a>
            </div>
          </div>
          <aside className="fn-hold" aria-label={H.snap.title}>
            <div className="fn-hold-top">
              <b>{H.snap.title}</b>
              <span>{H.snap.tag}</span>
            </div>
            <ul>
              {kpis.map((k) => (
                <li key={k.k}>
                  <small>{k.k}</small>
                  <b className="display">
                    <Count text={k.v} />
                  </b>
                  {k.d ? <em className={k.d.startsWith("▼") ? "down" : undefined}>{k.d}</em> : null}
                </li>
              ))}
            </ul>
            <a href={H.snap.link.href}>{H.snap.link.label}</a>
          </aside>
        </div>
        <div className="fn-tape" aria-hidden="true">
          <div className="fn-tape-in">
            {[0, 1].map((n) => (
              <div key={n}>
                {tape.map((k, i) => (
                  <span key={`${k.k}-${i}`}>
                    <i>●</i> {k.k} <b>{k.v}</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="fn-wrap">
          <p className="fn-statement">
            {H.statement[0]} <span>{H.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* CHALLENGE */}
      <section className="fn-sec" aria-labelledby="fn-p">
        <div className="fn-wrap">
          <Head id="fn-p" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          <div className="fn-risks">
            {D.challenge.items.map((p, i) => (
              <article key={p.title} className="fn-risk sl sl-dark">
                <span>{pad(i)}</span>
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES: allocation */}
      <section className="fn-sec alt" aria-labelledby="fn-w">
        <div className="fn-wrap">
          <Head id="fn-w" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
          <div className="fn-alloc" aria-hidden="true">
            {D.services.items.map((s) => (
              <i key={s.title} />
            ))}
          </div>
          <div className="fn-assets">
            {D.services.items.map((s, i) => (
              <a
                key={s.title}
                href={s.href}
                className={`fn-asset sl${s.dark ? " dark" : " sl-dark"}`}
                style={{ ["--c" as string]: ASSET_COLORS[i % ASSET_COLORS.length] }}
              >
                <small>{s.tag}</small>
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

      {/* JOURNEY: trust ladder */}
      <section className="fn-sec" aria-labelledby="fn-j">
        <div className="fn-wrap">
          <Head id="fn-j" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <ol className="fn-ladder" aria-label={D.journey.label}>
            {D.journey.stages.map((s, i) => (
              <li key={s.title} className="fn-rung">
                <span className="fn-bar" aria-hidden="true" />
                <small>Step {pad(i)}</small>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASE */}
      <section className="fn-sec alt" id="case" aria-labelledby="fn-case">
        <div className="fn-wrap">
          <div className="fn-case">
            <div>
              <p className="fn-eyebrow">{D.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="fn-h2 display">
                <span id="fn-case">
                  <Title parts={D.caseStudy.title} />
                </span>
              </BlurReveal>
              <p className="fn-lead">{D.caseStudy.lead}</p>
              <dl className="fn-facts">
                {D.caseStudy.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              {D.caseStudy.link ? (
                <a className="fn-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                  {D.caseStudy.link.label}
                </a>
              ) : null}
            </div>
            <div className="fn-browser">
              <div className="fn-browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
            </div>
          </div>
          <div className="fn-kpis">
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
      </section>

      {/* APPROACH: timeline */}
      <section className="fn-sec" aria-labelledby="fn-ap">
        <div className="fn-wrap">
          <div className="fn-head">
            <div>
              <p className="fn-eyebrow">{D.approach.eyebrow}</p>
              <BlurReveal as="h2" className="fn-h2 display">
                <span id="fn-ap">{D.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="fn-lead">{D.approach.lead}</p>
          </div>
          <ol className="fn-time" style={{ ["--n" as string]: D.approach.steps.length }}>
            {D.approach.steps.map((s) => (
              <li key={s.title}>
                <small>{s.stage}</small>
                <b className="display">{s.title}</b>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEGMENTS: client profiles */}
      <section className="fn-sec alt" aria-labelledby="fn-sg">
        <div className="fn-wrap">
          <Head id="fn-sg" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="fn-profiles">
            {D.segments.items.map((s) => (
              <article key={s.title} className="fn-prof sl sl-dark">
                <span className="fn-prof-ic">
                  <SegIcon icon={s.icon} />
                </span>
                <small>{s.label}</small>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <blockquote>{s.says}</blockquote>
                <div className="fn-tags">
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
      <section className="fn-sec" aria-labelledby="fn-rs">
        <div className="fn-wrap">
          <Head id="fn-rs" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="fn-res">
            <figure className="fn-chart">
              <div className="fn-chart-top">
                <b>{D.results.chart.title}</b>
              </div>
              <LineChart c={D.results.chart} id="fn-c" />
            </figure>
            <div className="fn-lifts">
              {lifts.map((r) => (
                <article key={r.title} className="fn-lift">
                  <small>{r.tag}</small>
                  <h3 className="display">{r.title}</h3>
                  <div className="fn-ab">
                    <span>Before</span>
                    <span className="t">
                      <i style={{ width: `${r.beforeW}%` }} />
                    </span>
                    <b>{r.before}</b>
                    <span>With Meriity</span>
                    <span className="t now">
                      <i style={{ width: `${r.afterW}%` }} />
                    </span>
                    <b className="now display">
                      <Count text={r.after} />
                    </b>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {D.results.quote ? (
            <figure className="fn-quote">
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
            <a className="fn-extra" href={D.results.extra.href}>
              {D.results.extra.label} <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>
      </section>

      {/* WHY */}
      <section className="fn-sec alt" aria-labelledby="fn-cr">
        <div className="fn-wrap fn-why">
          <div>
            <span className="fn-seal">{D.why.badge}</span>
            <p className="fn-eyebrow">{D.why.eyebrow}</p>
            <BlurReveal as="h2" className="fn-h2 display">
              <span id="fn-cr">
                <Title parts={D.why.title} />
              </span>
            </BlurReveal>
            <p className="fn-lead">{D.why.lead}</p>
          </div>
          <div className="fn-principles">
            {D.why.points.map((p) => (
              <div key={p.title}>
                <span aria-hidden="true">✓</span>
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="fn-sec" aria-labelledby="fn-tl">
        <div className="fn-wrap">
          <Head id="fn-tl" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          <div className="fn-tools">
            {D.tools.groups.map((g) => (
              <div key={g.title} className="fn-tool">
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

      {/* WHERE TO START */}
      <section className="fn-sec alt" id="models" aria-labelledby="fn-m">
        <div className="fn-wrap">
          <Head id="fn-m" eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="fn-models">
            {D.models.items.map((m) => (
              <article key={m.name} className={`fn-model sl${m.featured ? " featured" : " sl-dark"}`}>
                {m.badge ? <span className="b">{m.badge}</span> : null}
                <small>{m.type}</small>
                <h3 className="display">{m.name}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`fn-btn ${m.featured ? "red" : "ghost"}`} href="#contact">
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
