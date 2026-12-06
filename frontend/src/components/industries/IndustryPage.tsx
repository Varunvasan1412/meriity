"use client";
import { useRef, type ReactNode } from "react";
import type { IndustryPageData, Kpi } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { SERVICE_CSS } from "@/components/services/serviceStyles";
import ServiceHero from "@/components/services/ServiceHero";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";

/**
 * Industry page template, built from the client's meriity-industry-law-firms.html (26 Nov):
 * I1 Hero · I2 Challenge · I3 Services · I4 Client journey · I5 Case study (+ approach, insight, results) ·
 * I6 Why Meriity · I7 Platforms · I8 Where to start (FAQ, other industries and contact are added by the route).
 * Every industry passes its own content (content/lawFirms.ts is the first), so the other industries can reuse this.
 *
 * Motion is ours (GSAP + CSS, transform and opacity only): headings resolve from blur, cards rise in, numbers count
 * up, the journey stages light up in turn with a light travelling through them, the case-study timeline draws down,
 * the visits chart draws itself, and the bars grow. Card hovers use the shared cursor spotlight (no lifts, no bars).
 */

/** Figures the HTML marks "TBC" stay hidden until the client confirms them. Set true to preview them. */
// const SHOW_TBC = false;  (Law Firms, 26 Nov: placeholders hidden)
// 27 Nov: the client's industry pages show their placeholder figures as in the HTML until confirmed.
const SHOW_TBC = true;
const ok = <T extends { tbc?: boolean }>(list: T[]) => list.filter((x) => SHOW_TBC || !x.tbc);

const CSS = `
.ip .gm-model:hover { translate: none; }

/* Hero: "Case in focus" glass card beside the copy. */
.ip-snap { margin: 0; border-radius: 26px; padding: 22px; color: #fff; background: rgba(14,14,16,.78); border: 1px solid rgba(255,255,255,.16);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.ip-snap-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 18px; }
.ip-snap-top b { font-size: 17px; }
.ip-snap-top span { font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: #B9B6C2; border: 1px solid #3A3A42; border-radius: 999px; padding: 6px 10px; }
.ip-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.ip-kpis > div { background: rgba(26,26,30,.9); border-radius: 14px; padding: 14px 16px; }
.ip-kpis > div:last-child:nth-child(odd) { grid-column: span 2; }
.ip-kpis small { display: block; font-size: 12px; line-height: 1.3; color: #B9B6C2; }
.ip-kpis b { display: block; margin-top: 6px; font-size: clamp(28px, 3vw, 38px); line-height: 1; font-weight: 900; letter-spacing: -.03em; }
.ip-kpis em { font-style: normal; font-size: 13px; font-weight: 700; color: #7FD39A; }
.ip-snap-link { display: inline-block; margin-top: 16px; color: #fff; font-weight: 600; font-size: 15px; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 4px; }
@media (min-width: 641px) { .ip-snap { padding: 30px; } }

/* I3 Services: five cards. */
.ip-isv { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ip-isv a { display: flex; flex-direction: column; gap: 10px; min-width: 0; border-radius: 22px; padding: 26px 22px; background: #F2F2F3; color: #111; text-decoration: none; }
.ip-isv a.dark { background: #0E0E10; color: #fff; }
.ip-isv-tag { align-self: flex-start; padding: 5px 10px; border-radius: 999px; background: #fff; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ip-isv a.dark .ip-isv-tag { background: #D03C44; color: #fff; }
.ip-isv h3 { margin: 4px 0 0; font-size: 22px; line-height: 1.1; letter-spacing: -.02em; }
.ip-isv p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.ip-isv a.dark p { color: #C9C6D1; }
.ip-isv em { margin-top: auto; padding-top: 6px; font-style: normal; font-weight: 700; font-size: 15px; color: #C4323A; }
.ip-isv a.dark em { color: #FF8A8E; }
.ip-isv em span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
.ip-isv a:hover em span { translate: 4px 0; }
@media (min-width: 641px) { .ip-isv { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .ip-isv { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* I4 Client journey: four chevron stages, lit in turn, with a light travelling through. */
.ip-fun { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.ip-fs { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 28px 26px; border-radius: 20px; color: #fff; overflow: hidden; }
.ip-fs:nth-child(1) { background: #2A2A30; }
.ip-fs:nth-child(2) { background: #1F1F24; }
.ip-fs:nth-child(3) { background: #141417; }
.ip-fs:nth-child(4) { background: #D03C44; }
.ip-fs::after { content: ""; position: absolute; inset: 0; background: radial-gradient(90% 80% at 30% 20%, rgba(255,255,255,.14), transparent 70%);
  opacity: 0; transition: opacity .6s cubic-bezier(.16,1,.3,1); pointer-events: none; }
.ip-fs.on::after { opacity: 1; }
.ip-fs-n { font-size: 13px; font-weight: 800; letter-spacing: .1em; color: #FF8A8E; }
.ip-fs:nth-child(4) .ip-fs-n { color: #FFE3E4; }
.ip-fs h3 { margin: 0; font-size: clamp(24px, 2.2vw, 30px); letter-spacing: -.03em; }
.ip-fs p { margin: 0; font-size: 15px; line-height: 1.5; color: #C9C6D1; }
.ip-fs:nth-child(4) p { color: #FFF2F2; }
.ip-fs b { margin-top: auto; padding-top: 8px; font-size: 13px; font-weight: 700; }
.ip-flow { display: none; }
@media (min-width: 641px) { .ip-fun { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1001px) {
  .ip-fun { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; }
  .ip-fs { min-height: 300px; padding: 40px 44px 40px 56px; border-radius: 0;
    clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%, 28px 50%); }
  .ip-fs:nth-child(1) { padding-left: 36px; border-radius: 24px 0 0 24px; clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%); }
  .ip-fs:nth-child(4) { border-radius: 0 24px 24px 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 28px 50%); }
  /* Lights travelling left to right through the four stages (each row spans the whole funnel). */
  .ip-flow { display: block; position: absolute; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; border-radius: 24px; }
  .ip-flow i { position: absolute; left: 0; width: 100%; height: 9px; transform: translateX(-2%); animation: ip-flow 7.2s linear infinite; opacity: 0; }
  .ip-flow i::before { content: ""; position: absolute; left: 0; top: 0; width: 9px; height: 9px; border-radius: 50%; background: #fff; box-shadow: 0 0 12px rgba(255,255,255,.8); }
  .ip-flow i:nth-child(1) { top: 22%; }
  .ip-flow i:nth-child(2) { top: 38%; animation-delay: 1.2s; }
  .ip-flow i:nth-child(3) { top: 54%; animation-delay: 2.4s; }
  .ip-flow i:nth-child(4) { top: 30%; animation-delay: 3.6s; }
  .ip-flow i:nth-child(5) { top: 62%; animation-delay: 4.8s; }
  .ip-flow i:nth-child(6) { top: 46%; animation-delay: 6s; }
}
@keyframes ip-flow { 0% { transform: translateX(-2%); opacity: 0; } 8% { opacity: .9; } 88% { opacity: .9; } 100% { transform: translateX(100%); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .ip-flow { display: none !important; } }

/* I5 Case study (dark). */
.ip-case-top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ip-facts { margin: 28px 0; }
.ip-facts div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 12px 0; border-top: 1px solid #2A2A30; }
.ip-facts dt { font-size: 13px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8F8C99; }
.ip-facts dd { margin: 0; font-size: 16px; color: #fff; }
.ip-case-link { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 5px; transition: color .3s; }
.ip-case-link:hover { color: #FF8A8E; }
/* The firm's site in a slim browser frame. */
.ip-shot { margin: 0; border-radius: 22px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; box-shadow: 0 40px 80px -40px rgba(0,0,0,.7); }
.ip-shot-bar { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid #2A2A30; }
.ip-shot-bar i { width: 10px; height: 10px; border-radius: 50%; background: #3A3A42; }
.ip-shot-img { aspect-ratio: 16 / 10; overflow: hidden; }
.ip-shot-img img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.ip-shot.is-photo .ip-shot-img { aspect-ratio: 4 / 3; }
.ip-shot.is-photo .ip-shot-img img { object-position: center; }
.ip-cs-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 48px; }
.ip-cs-kpis > div { background: #17171B; border: 1px solid #2A2A30; border-radius: 22px; padding: 22px; }
.ip-cs-kpis b { display: block; font-size: clamp(36px, 4vw, 56px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #EC565D; }
.ip-cs-kpis > div > span { display: block; margin-top: 12px; font-size: 15px; line-height: 1.45; color: #C9C6D1; }
@media (min-width: 641px) { .ip-facts div { grid-template-columns: 120px minmax(0, 1fr); gap: 16px; } .ip-cs-kpis > div { padding: 28px; } }
@media (min-width: 1001px) {
  .ip-case-top { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 56px; }
  .ip-cs-kpis { grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: 16px; margin-top: 56px; }
}

/* Approach: challenge copy beside a timeline that draws down. */
.ip-two { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: start; }
.ip-two .gm-h2.small { font-size: clamp(2rem, 3.4vw, 2.75rem); }
.ip-steps { position: relative; margin: 0; padding: 0; list-style: none; }
.ip-steps-line { position: absolute; left: 11px; top: 14px; bottom: 14px; width: 2px; background: #EC565D; transform-origin: top; }
.ip-steps li { position: relative; padding: 0 0 28px 48px; }
.ip-steps li:last-child { padding-bottom: 0; }
.ip-steps li::before { content: ""; position: absolute; left: 0; top: 4px; width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 4px solid #EC565D; box-sizing: border-box; }
.ip-steps span { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ip-steps b { display: block; margin: 6px 0; font-size: 24px; letter-spacing: -.02em; }
.ip-steps p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
@media (min-width: 1001px) { .ip-two { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 64px; } }

/* Segments (the insight). */
.ip-segs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ip-seg { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 30px; border-radius: 24px; background: #fff; }
.ip-seg-ic { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 14px; background: #0E0E10; color: #fff; }
.ip-seg-ic svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ip-seg-k { margin: 8px 0 0; font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ip-seg h3 { margin: 0; font-size: 26px; line-height: 1.1; letter-spacing: -.02em; }
.ip-seg > p:not(.ip-seg-k) { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.ip-seg blockquote { margin: 8px 0; padding: 14px 16px; border-left: 3px solid #EC565D; background: #F2F2F3; border-radius: 0 10px 10px 0; font-size: 18px; font-weight: 800; }
.ip-seg .gm-plats { margin-top: auto; padding-top: 8px; }
@media (min-width: 1001px) { .ip-segs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Results: visits chart, lift card, quote. */
.ip-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; align-items: stretch; }
.ip-chart-card { margin: 0; display: flex; flex-direction: column; border-radius: 26px; padding: 26px; background: #0E0E10; color: #fff; }
.ip-chart-card .ip-snap-top span { border-color: #3A3A42; }
.ip-chart { width: 100%; height: auto; margin-top: 8px; }
.ip-chart .grid line { stroke: #2A2A30; stroke-width: 1; }
.ip-chart text { font-family: Inter, system-ui, sans-serif; font-size: 13px; fill: #8F8C99; }
.ip-chart .yl text { text-anchor: end; }
.ip-chart .xl text { text-anchor: middle; }
.ip-chart .area { fill: rgba(236,86,93,.12); }
.ip-chart .cline { fill: none; stroke: #EC565D; stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
.ip-chart .pts circle { fill: #0E0E10; stroke: #EC565D; stroke-width: 3; }
.ip-chart .pts .last { fill: #EC565D; stroke: #fff; }
.ip-chart .ip-guide { fill: none; stroke: none; }
.ip-chart .ip-tip, .ip-chart .ip-flowdot { opacity: 0; pointer-events: none; }
.ip-chart .v1, .ip-chart .v2 { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; fill: #fff; }
.ip-chart .v2 { fill: #FF8A8E; text-anchor: end; }
.ip-lifts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ip-lifts .gm-lift-card { height: 100%; justify-content: center; }
.ip-quote { margin-top: 20px; }
.ip-extra { margin: 24px 0 0; font-size: 17px; }
.ip-extra a { color: #101010; font-weight: 700; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 5px; transition: color .3s; }
.ip-extra a:hover { color: #C4323A; }
/* The highlight underline is drawn as a background so it can grow in from the left. */
.ip-quote mark { box-shadow: none; background: linear-gradient(rgba(236,86,93,.75), rgba(236,86,93,.75)) no-repeat 0 100% / 100% .12em; }
@media (min-width: 1001px) { .ip-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } .ip-chart-card { padding: 32px; } }

/* Other industries. */
.ip-oind { display: flex; flex-wrap: wrap; gap: 12px; }
.ip-oind a { display: flex; gap: 10px; align-items: center; padding: 14px 20px; border-radius: 999px; background: #F2F2F3; color: #101010; text-decoration: none;
  font-size: 17px; font-weight: 800; transition: background-color .3s, color .3s; }
.ip-oind a:hover { background: #0E0E10; color: #fff; }
.ip-oind a span { color: #C4323A; display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
.ip-oind a:hover span { translate: 4px 0; }
@media (min-width: 761px) { .ip-oind a { padding: 16px 22px; font-size: 18px; } }
`;

const Title = ({ parts }: { parts: string[] }) => (
  <>
    {parts[0]}
    {parts[1] ? (
      <>
        {" "}
        <span className="red">{parts[1]}</span>
      </>
    ) : null}
  </>
);
/** Splits "−44%", "$1,380", "4.9★", "2.1×" into prefix, number and suffix (commas and decimals remembered). */
const parseNum = (text: string) => {
  const m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  return { pre: m[1], n: Number(raw.replace(/,/g, "")), dec: (raw.split(".")[1] || "").length, comma: raw.includes(","), post: m[3] };
};
const fmtNum = (n: number, dec: number, comma: boolean) =>
  comma ? n.toLocaleString("en-AU", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : n.toFixed(dec);
/** The number counts up from 0 (prefix, suffix, decimals and thousands commas kept). */
const Count = ({ text }: { text: string }) => {
  const p = parseNum(text);
  if (!p) return <>{text}</>;
  const shown = fmtNum(p.n, p.dec, p.comma);
  return (
    <>
      {p.pre}
      <span className="ip-count" data-value={p.n} data-dec={p.dec} data-comma={p.comma ? "1" : ""}>
        {shown}
      </span>
      {p.post}
    </>
  );
};
const pad = (i: number) => String(i + 1).padStart(2, "0");

function Head({ eyebrow, title, lead, light, id }: { eyebrow: string; title: string[]; lead?: string; light?: boolean; id: string }) {
  return (
    <div className="gm-head">
      <div>
        <p className={`gm-eyebrow${light ? " light" : ""}`}>{eyebrow}</p>
        <BlurReveal as="h2" className="gm-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="gm-lead">{lead}</p> : null}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const SEG_ICONS: Record<string, ReactNode> = {
  urgent: (
    <svg viewBox="0 0 24 24">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <circle cx="12" cy="12" r="5" />
    </svg>
  ),
  research: (
    <svg viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  compare: (
    <svg viewBox="0 0 24 24">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
};

/** Hero card: "Case in focus" with the client's headline numbers. */
function Snap({ d }: { d: IndustryPageData["hero"]["snap"] }) {
  return (
    <aside className="ip-snap" aria-label={d.title}>
      <div className="ip-snap-top">
        <b>{d.title}</b>
        <span>{d.tag}</span>
      </div>
      <div className="ip-kpis">
        {ok<Kpi>(d.kpis).map((k) => (
          <div key={k.k}>
            <small>{k.k}</small>
            <b>
              <Count text={k.v} />
            </b>
            {k.d ? <em>{k.d}</em> : null}
          </div>
        ))}
      </div>
      <a className="ip-snap-link" href={d.link.href}>
        {d.link.label}
      </a>
    </aside>
  );
}

/** Results chart, month by month, drawn from the HTML's own SVG geometry (works for rising and falling lines). */
function VisitsChart({ c }: { c: IndustryPageData["results"]["chart"] }) {
  const pts = c.points;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const last = pts[pts.length - 1];
  const p1 = parseNum(c.v1.t);
  const p2 = parseNum(c.v2.t);
  return (
    <figure className="ip-chart-card">
      <div className="ip-snap-top">
        <b>{c.title}</b>
      </div>
      <svg className="ip-chart" viewBox="0 0 600 260" role="img" aria-label={c.label}>
        <defs>
          <radialGradient id="ip-glow">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset=".35" stopColor="#FF8A8E" stopOpacity=".9" />
            <stop offset="1" stopColor="#EC565D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="grid">
          {c.grid.map((y) => (
            <line key={y} x1="40" y1={y} x2="580" y2={y} />
          ))}
        </g>
        <g className="yl">
          {c.yl.map((t) => (
            <text key={t.y} x="30" y={t.y}>
              {t.t}
            </text>
          ))}
        </g>
        <path className="area" d={`${line} L${last.x} 220 L${pts[0].x} 220 Z`} />
        <path className="cline" pathLength={1} d={line} />
        {/* Same line, invisible, used to measure positions for the travelling lights. */}
        <path className="ip-guide" d={line} />
        <g className="pts">
          {pts.map((p, i) => (
            <circle key={i} className={i === pts.length - 1 ? "last" : undefined} cx={p.x} cy={p.y} r={i === pts.length - 1 ? 8 : 6} />
          ))}
        </g>
        {/* The bright tip that leads the line while it draws, then a light that keeps flowing along it. */}
        <circle className="ip-tip" r="14" fill="url(#ip-glow)" cx={pts[0].x} cy={pts[0].y} />
        <circle className="ip-flowdot" r="10" fill="url(#ip-glow)" cx={pts[0].x} cy={pts[0].y} />
        <g className="xl">
          {c.months.map((m, i) => (
            <text key={i} x={m.x} y="248">
              {m.t}
            </text>
          ))}
        </g>
        <text className="v1" x={c.v1.x} y={c.v1.y}>
          {c.v1.t}
        </text>
        <text className="v2" x={c.v2.x} y={c.v2.y}>
          {p1 && p2 ? (
            <>
              {p2.pre}
              <tspan className="ip-vcount" data-from={p1.n} data-value={p2.n} data-dec={p2.dec} data-comma={p2.comma ? "1" : ""}>
                {fmtNum(p2.n, p2.dec, p2.comma)}
              </tspan>
              {p2.post}
            </>
          ) : (
            c.v2.t
          )}
        </text>
      </svg>
    </figure>
  );
}

/** Law Firms "The tools we work in" (1 Dec): case files, so it no longer matches Healthcare's layout. */
const DOCKET_CSS = `
.tl-docket { display: grid; grid-template-columns: minmax(0, 1fr); gap: 46px 18px; padding-top: 30px; }
.tl-file { position: relative; }
.tl-file .tab { position: absolute; left: 0; top: -30px; display: grid; place-items: center; min-width: 54px; height: 31px; padding: 0 16px; border-radius: 12px 12px 0 0;
  background: #14305E; color: #fff; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 900; letter-spacing: .08em; }
.tl-file .body { position: relative; isolation: isolate; overflow: hidden; height: 100%; padding: 24px 24px 22px; border-radius: 0 18px 18px 18px; background: #fff; border: 1px solid #DEDCE3; }
.tl-file .body::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #14305E; transform: translateY(101%); transition: transform .6s cubic-bezier(.16,1,.3,1); }
.tl-file h3 { margin: 0 0 14px; padding-bottom: 12px; border-bottom: 1px solid #E4E2E8; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 900; letter-spacing: -.02em; color: #111; transition: color .4s, border-color .4s; }
.tl-file ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 9px; }
.tl-file li { display: flex; align-items: baseline; gap: 10px; font-size: 16px; font-weight: 600; color: #3A3641; transition: color .4s; }
.tl-file li::before { content: "\\00A7"; font-family: Georgia, serif; font-weight: 700; color: #C4323A; transition: color .4s; }
@media (hover: hover) {
  .tl-file:hover .body::before { transform: none; }
  .tl-file:hover h3 { color: #fff; border-color: rgba(255,255,255,.16); }
  .tl-file:hover li { color: #DCE3F0; }
  .tl-file:hover li::before { color: #FF8A8E; }
  .tl-file:hover .tab { background: #D03C44; }
}
@media (min-width: 641px) { .tl-docket { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .tl-docket { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
`;

export default function IndustryPage({ data: D }: { data: IndustryPageData }) {
  const scope = useRef<HTMLDivElement>(null);
  useCycleClass(scope, ".ip-fun", ".ip-fs", 1700);
  usePauseOffscreen(scope, ".ip-flow");
  useSpotlight(scope);
  const caseKpis = ok<Kpi>(D.caseStudy.kpis);
  const lifts = ok(D.results.lifts);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        gsap.utils.toArray<HTMLElement>(".ip-count").forEach((el) => {
          const end = Number(el.dataset.value || 0);
          const dec = Number(el.dataset.dec || 0);
          const comma = !!el.dataset.comma;
          const final = el.textContent;
          const o = { v: 0 };
          el.textContent = fmtNum(0, dec, comma);
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power3.out",
            delay: el.closest(".ip-snap") ? 0.9 : 0,
            scrollTrigger: once(el, "top 92%"),
            onUpdate: () => {
              el.textContent = o.v === end ? final : fmtNum(o.v, dec, comma);
            },
          });
        });

        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".gm-pain", ".gm-pains");
        rise(".ip-isv > a", ".ip-isv", 40);
        rise(".ip-fs", ".ip-fun", 30);
        rise(".ip-facts div, .ip-case-link", ".ip-facts", 20);
        rise(".ip-cs-kpis > div", ".ip-cs-kpis", 30);
        rise(".ip-seg", ".ip-segs", 40);
        // (results cards now animate in their own timeline below)
        // rise(".gm-lift-card", ".ip-lifts", 40);
        // rise(".ip-quote", ".ip-quote", 40);
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-tools > div", ".gm-tools", 24);
        rise(".tl-file", ".tl-docket", 24);
        rise(".gm-model", ".gm-models", 50);

        // Case study: the site eases in from a slight zoom inside its frame.
        gsap.from(".ip-shot", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".ip-shot") });
        gsap.from(".ip-shot-img img", { scale: 1.08, duration: 1.8, ease: EASE, scrollTrigger: once(".ip-shot") });

        // Approach timeline: the coral line draws down, then each step follows.
        gsap.from(".ip-steps-line", { scaleY: 0, duration: 1.6, ease: "power2.out", scrollTrigger: once(".ip-steps") });
        gsap.from(".ip-steps li", { x: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.18, delay: 0.15, scrollTrigger: once(".ip-steps") });

        // Previous version: separate triggers on the chart and each lift card (the user saw no motion here).
        // RESULTS: one sequence, started when the results block is well in view:
        // the chart card rises, its grid draws across, the line draws itself from month 1 to month 6, the area
        // fills, the points pop and the end value counts up; then the lift card rises, its bars grow and the
        // "with Meriity" number counts; finally the quote rises and its highlight underlines itself.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".ip-res", start: "top 78%", toggleActions: "play none none none" } });
        res
          .from(".ip-chart-card", { y: 60, opacity: 0, duration: 1, ease: EASE })
          .from(".ip-chart .grid line", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.9, ease: "power3.out", stagger: 0.08 }, 0.35)
          .from(".ip-chart .yl text", { opacity: 0, duration: 0.6, stagger: 0.05 }, 0.5)
          .from(".gm-lift-card", { y: 60, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.2)
          .from(".ip-lifts .gm-bar i", { scaleX: 0, transformOrigin: "0% 50%", duration: 1.4, ease: "power3.out", stagger: 0.3 }, 0.8);

        // The line flows month by month: a bright tip leads it, each month's point pops and its label appears as
        // the tip reaches it, the area fills behind, and the visits figure climbs with it.
        const guide = scope.current?.querySelector<SVGPathElement>(".ip-guide");
        const tip = scope.current?.querySelector<SVGCircleElement>(".ip-tip");
        const flow = scope.current?.querySelector<SVGCircleElement>(".ip-flowdot");
        const dots = gsap.utils.toArray<SVGCircleElement>(".ip-chart .pts circle");
        const months = gsap.utils.toArray<SVGTextElement>(".ip-chart .xl text");
        const v2 = scope.current?.querySelector<SVGTSpanElement>(".ip-vcount");
        if (guide && tip && flow) {
          const total = guide.getTotalLength();
          const place = (el: SVGCircleElement, t: number) => {
            const p = guide.getPointAtLength(total * t);
            el.setAttribute("cx", p.x.toFixed(1));
            el.setAttribute("cy", p.y.toFixed(1));
          };
          // Where each month sits along the line (0–1), so its point pops exactly when the tip arrives.
          const at = dots.map((d) => {
            const cx = Number(d.getAttribute("cx"));
            let lo = 0;
            let hi = 1;
            for (let k = 0; k < 18; k++) {
              const m = (lo + hi) / 2;
              if (guide.getPointAtLength(total * m).x < cx) lo = m;
              else hi = m;
            }
            return hi;
          });
          const DRAW = 2.4;
          const START = 0.7;
          gsap.set(dots, { scale: 0, transformOrigin: "50% 50%" });
          gsap.set(months, { opacity: 0, y: 6 });
          gsap.set(".ip-chart .area, .ip-chart .v1, .ip-chart .v2", { opacity: 0 });
          const from = Number(v2?.dataset.from || 0);
          const end = Number(v2?.dataset.value || 0);
          const vdec = Number(v2?.dataset.dec || 0);
          const vcomma = !!v2?.dataset.comma;
          const prog = { t: 0 };
          res
            .fromTo(".ip-chart .cline", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: DRAW, ease: "none" }, START)
            .set(tip, { opacity: 1 }, START)
            .to(
              prog,
              {
                t: 1,
                duration: DRAW,
                ease: "none",
                onUpdate: () => {
                  place(tip, prog.t);
                  if (v2) v2.textContent = fmtNum(from + (end - from) * prog.t, vdec, vcomma);
                },
              },
              START,
            )
            .to(".ip-chart .v1", { opacity: 1, duration: 0.5 }, START)
            .to(".ip-chart .v2", { opacity: 1, duration: 0.5 }, START + 0.2)
            .to(".ip-chart .area", { opacity: 1, duration: 1.2, ease: "power1.out" }, START + 0.6)
            .to(tip, { opacity: 0, duration: 0.4 }, START + DRAW);
          at.forEach((t, i) => {
            res.to(dots[i], { scale: 1, duration: 0.5, ease: "back.out(2.6)" }, START + DRAW * t - 0.05);
            if (months[i]) res.to(months[i], { opacity: 1, y: 0, duration: 0.45, ease: EASE }, START + DRAW * t);
          });
          // After the draw: a soft light keeps flowing along the line (paused while the chart is off screen).
          const fp = { t: 0 };
          const flowTl = gsap
            .timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
            .set(flow, { opacity: 0 })
            .to(flow, { opacity: 1, duration: 0.3 }, 0)
            .to(fp, { t: 1, duration: 2.8, ease: "power1.inOut", onUpdate: () => place(flow, fp.t) }, 0)
            .to(flow, { opacity: 0, duration: 0.4 }, 2.4)
            .to(".ip-chart .pts .last", { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" }, 2.7);
          res.call(() => {
            flowTl.play();
          });
          ScrollTrigger.create({
            trigger: ".ip-chart",
            start: "top bottom",
            end: "bottom top",
            onToggle: (st) => (st.isActive && res.progress() === 1 ? flowTl.play() : flowTl.pause()),
          });
        }

        if (scope.current?.querySelector(".ip-quote")) {
          gsap.from(".ip-quote", { y: 50, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".ip-quote", "top 88%") });
          gsap.fromTo(".ip-quote mark", { backgroundSize: "0% .12em" }, { backgroundSize: "100% .12em", duration: 1.2, ease: "power2.out", delay: 0.6, scrollTrigger: once(".ip-quote", "top 88%") });
        }

        return () =>
          gsap.utils.toArray<HTMLElement>(".ip-count").forEach((el) => {
            el.textContent = fmtNum(Number(el.dataset.value || 0), Number(el.dataset.dec || 0), !!el.dataset.comma);
          });
      });
      const stopRefresh = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(".ip img"));
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="gm ip">
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CSS + PAUSE_OFFSCREEN_CSS + SPOTLIGHT_CSS }} />

      {/* I1. HERO: photo behind (darkened) and the "Case in focus" card beside the copy. */}
      <ServiceHero data={D.hero} aside={<Snap d={D.hero.snap} />} />

      {/* I2. THE CHALLENGE */}
      <section className="gm-sec" aria-labelledby="ip-p-title">
        <div className="gm-wrap">
          <Head id="ip-p-title" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          <div className="gm-pains">
            {D.challenge.items.map((p, i) => (
              <div key={p.title} className="gm-pain">
                <span className="gm-pn">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I3. WHAT WE DO FOR THIS INDUSTRY */}
      <section className="gm-band" aria-labelledby="ip-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="ip-w-title" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
            <div className="ip-isv">
              {D.services.items.map((s) => (
                <a key={s.title} href={s.href} className={`sl${"dark" in s && s.dark ? " dark sl-dark" : ""}`}>
                  <span className="ip-isv-tag">{s.tag}</span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <em>
                    {D.services.more} <span aria-hidden="true">→</span>
                  </em>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I4. CLIENT JOURNEY */}
      <section className="gm-sec grey" aria-labelledby="ip-j-title">
        <div className="gm-wrap">
          <Head id="ip-j-title" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <div className="ip-fun" aria-label={D.journey.label}>
            {D.journey.stages.map((s, i) => (
              <div key={s.title} className="ip-fs">
                <span className="ip-fs-n">{pad(i)}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </div>
            ))}
            <div className="ip-flow" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </section>

      {/* I5. CASE STUDY */}
      <section className="gm-sec dark" id="case" aria-labelledby="ip-case-title">
        <div className="gm-wrap">
          <div className="ip-case-top">
            <div>
              <p className="gm-eyebrow light">{D.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ip-case-title">
                  <Title parts={D.caseStudy.title} />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {D.caseStudy.lead}
              </p>
              <dl className="ip-facts">
                {D.caseStudy.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              {D.caseStudy.link ? (
                <a className="ip-case-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                  {D.caseStudy.link.label}
                </a>
              ) : null}
            </div>
            {/* A website screenshot sits in a slim browser frame; a photo is shown on its own. */}
            <figure className={`ip-shot${D.caseStudy.imageKind === "photo" ? " is-photo" : ""}`}>
              {D.caseStudy.imageKind === "site" ? (
                <div className="ip-shot-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              ) : null}
              <div className="ip-shot-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
              </div>
            </figure>
          </div>
          <div className="ip-cs-kpis" style={{ ["--n" as string]: caseKpis.length }}>
            {caseKpis.map((k) => (
              <div key={k.k}>
                <b>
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

      {/* Case study: the challenge and how we approached it. */}
      <section className="gm-sec" aria-labelledby="ip-ap-title">
        <div className="gm-wrap ip-two">
          <div>
            <p className="gm-eyebrow">{D.approach.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 small display">
              <span id="ip-ap-title">{D.approach.title}</span>
            </BlurReveal>
            <p className="gm-lead" style={{ marginTop: 16 }}>
              {D.approach.lead}
            </p>
          </div>
          <div className="ip-steps-wrap" style={{ position: "relative" }}>
            <span className="ip-steps-line" aria-hidden="true" />
            <ol className="ip-steps">
              {D.approach.steps.map((s) => (
                <li key={s.title}>
                  <span>{s.stage}</span>
                  <b className="display">{s.title}</b>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The insight: three kinds of client. */}
      <section className="gm-sec grey" aria-labelledby="ip-sg-title">
        <div className="gm-wrap">
          <Head id="ip-sg-title" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="ip-segs">
            {D.segments.items.map((s) => (
              <article key={s.title} className="ip-seg sl">
                <span className="ip-seg-ic" aria-hidden="true">
                  {/* {SEG_ICONS[s.icon]}  (first version: three fixed icons) — each industry now brings its own from the HTML */}
                  <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: s.icon }} />
                </span>
                <p className="ip-seg-k">{s.label}</p>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <blockquote>{s.says}</blockquote>
                <div className="gm-plats">
                  {s.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The results */}
      <section className="gm-sec" aria-labelledby="ip-rs-title">
        <div className="gm-wrap">
          <Head id="ip-rs-title" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="ip-res">
            <VisitsChart c={D.results.chart} />
            <div className="ip-lifts">
              {lifts.map((r) => (
                <article key={r.title} className="gm-lift-card">
                  <p className="gm-tag">{r.tag}</p>
                  <h3 className="display">{r.title}</h3>
                  <div className="gm-bar-row">
                    <div className="gm-bar-label">
                      <span>Before</span>
                      <b>
                        <Count text={r.before} />
                      </b>
                    </div>
                    <div className="gm-bar">
                      <i style={{ width: `${r.beforeW}%` }} />
                    </div>
                  </div>
                  <div className="gm-bar-row after">
                    <div className="gm-bar-label">
                      <span>With Meriity</span>
                      <b>
                        <Count text={r.after} />
                      </b>
                    </div>
                    <div className="gm-bar">
                      <i style={{ width: `${r.afterW}%` }} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {/* Only a real testimonial is shown (the HTML's "testimonial to be added" boxes are left out). */}
          {D.results.quote
            ? ((Q) => (
            <figure className="gm-quote ip-quote">
              <span className="gm-qmark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                {Q.before}
                <mark>{Q.highlight}</mark>
                {Q.after}
              </blockquote>
              <figcaption>
                <span className="gm-face">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {Q.photo ? <img src={Q.photo} alt="" loading="lazy" /> : null}
                </span>
                <div>
                  <b>{Q.name}</b>
                  <span>{Q.role}</span>
                </div>
              </figcaption>
            </figure>
              ))(D.results.quote)
            : null}
          {D.results.extra ? (
            <p className="ip-extra">
              <a href={D.results.extra.href} target="_blank" rel="noopener noreferrer">
                {D.results.extra.label} <span aria-hidden="true">↗</span>
              </a>
            </p>
          ) : null}
        </div>
      </section>

      {/* I6. WHY MERIITY */}
      <section className="gm-cred" aria-labelledby="ip-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {D.why.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {D.why.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="ip-cr-title">
                <Title parts={D.why.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{D.why.lead}</p>
          </div>
          <ul className="gm-cred-points">
            {D.why.points.map((p, i) => (
              <li key={p.title}>
                <span>{pad(i)}</span>
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* I7. PLATFORMS */}
      <section className="gm-sec grey" aria-labelledby="ip-tl-title">
        <div className="gm-wrap">
          <Head id="ip-tl-title" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          {/* Before 1 Dec, the plain chip grid that Healthcare also used:
          <div className="gm-tools">
            {D.tools.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <div className="gm-plats">
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div> */}
          {/* Now: case files. Each group is a folder with a lettered tab; the navy fill rises on hover. */}
          <style dangerouslySetInnerHTML={{ __html: DOCKET_CSS }} />
          <div className="tl-docket">
            {D.tools.groups.map((g, i) => (
              <div key={g.title} className="tl-file">
                <span className="tab" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
                <div className="body">
                  <h3>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I8. WHERE TO START */}
      <section className="gm-sec dark" id="models" aria-labelledby="ip-m-title">
        <div className="gm-wrap">
          <Head id="ip-m-title" light eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="gm-models">
            {D.models.items.map((m) => (
              <article key={m.name} className={`gm-model sl sl-dark${"featured" in m && m.featured ? " featured" : ""}`}>
                {"badge" in m && m.badge ? <span className="gm-badge">{m.badge}</span> : null}
                <p className="gm-m-name">{m.name}</p>
                <p className="gm-m-type">{m.type}</p>
                <p className="gm-m-desc">{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`gm-btn ${"featured" in m && m.featured ? "red" : "ghost"}`} href="#contact">
                  {m.cta}
                  {"featured" in m && m.featured ? (
                    <span className="gm-arr" aria-hidden="true">
                      →
                    </span>
                  ) : null}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** I10. Other industries (placed after the FAQ by the route, as in the HTML). */
export function OtherIndustries({ data: D }: { data: IndustryPageData }) {
  return (
    <section className="gm gm-sec" aria-labelledby="ip-oi-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 28 }}>
          <h2 className="gm-h2 small display" id="ip-oi-title">
            {D.others.title}
          </h2>
        </div>
        <div className="ip-oind">
          {D.others.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label} <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
