"use client";
import { useRef } from "react";
import ServiceHero from "@/components/services/ServiceHero";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { LineChart, addChartFlow, SegIcon } from "../kit";
import { type D, Count, ok, pad, Title, Head, Quote, Extra, Facts, Why, Tools, Models, Shell, useScope, useV2Motion } from "./shared";

/**
 * PROFESSIONAL SERVICES, v2: "The referral network".
 * Site design system, own concept: the hero is a live network, with referral sources pulsing into the firm ·
 * challenges as big-numbered bottlenecks · services in a draggable carousel · the client journey as a loop
 * (retained clients refer the next) with a light orbiting it · the client's own words opening the case ·
 * the approach as a project Gantt chart · client types as cards · results chart and lifts.
 */
const NODES = [
  { t: "Referrals", x: 70, y: 60 },
  { t: "LinkedIn", x: 330, y: 50 },
  { t: "Google", x: 380, y: 170 },
  { t: "AI answers", x: 310, y: 280 },
  { t: "Partners", x: 80, y: 285 },
  { t: "Past clients", x: 30, y: 175 },
];
const HUB = { x: 205, y: 170 };
// Approach Gantt: [start, length] in weeks out of 12.
const GANTT = [
  [0, 3],
  [2, 3],
  [4, 5],
  [8, 4],
];

const CSS = `
/* Hero network */
.ps2-net { display: block; width: 100%; height: auto; overflow: visible; }
.ps2-net .e { stroke: rgba(255,255,255,.16); stroke-width: 1.5; stroke-dasharray: 3 5; }
.ps2-net .nd circle { fill: #1A1A1E; stroke: rgba(255,255,255,.3); stroke-width: 1.5; }
.ps2-net .nd text { font: 700 12px Inter, system-ui, sans-serif; fill: #D6D3E0; text-anchor: middle; }
.ps2-net .hub circle.c { fill: #D03C44; }
.ps2-net .hub circle.r { fill: none; stroke: #EC565D; stroke-width: 2; transform-origin: ${HUB.x}px ${HUB.y}px; animation: ps2-ring 2.4s ease-out infinite; }
.ps2-net .hub text { font: 900 14px var(--font-display-face), 'Inter Tight', sans-serif; fill: #fff; text-anchor: middle; }
.ps2-net .pk { fill: #FF8A8E; }
@keyframes ps2-ring { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.9); opacity: 0; } }
.ps2-hk { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; margin-top: 10px; border-radius: 14px; overflow: hidden; background: rgba(255,255,255,.1); }
.ps2-hk > div { padding: 12px; background: #141417; }
.ps2-hk small { display: block; font-size: 11.5px; line-height: 1.3; color: #B9B6C2; }
.ps2-hk b { display: block; margin-top: 4px; font-size: clamp(20px, 2vw, 26px); font-weight: 900; letter-spacing: -.03em; line-height: 1; }
@media (max-width: 520px) { .ps2-hk { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* Bottlenecks: solid numbers in a fixed column so every row lines up. */
.ps2-bn { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ps2-bn article { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 6px 22px; align-items: start; padding: 30px 28px; border-radius: 24px; background: #F2F2F3; }
.ps2-bn .big { grid-row: 1 / span 2; display: grid; place-items: center; width: 96px; height: 96px; border-radius: 22px; background: #0E0E10; color: #fff;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; line-height: 1; font-weight: 900; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.ps2-bn article:nth-child(4n+1) .big { background: #D03C44; }
.ps2-bn h3 { margin: 4px 0 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; line-height: 1.08; }
.ps2-bn p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; max-width: 46ch; }
@media (max-width: 520px) { .ps2-bn article { grid-template-columns: 64px minmax(0, 1fr); padding: 24px 20px; } .ps2-bn .big { width: 64px; height: 64px; font-size: 28px; border-radius: 16px; } }
@media (min-width: 900px) { .ps2-bn { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } }

/* Carousel */
.ps2-car-top { display: flex; justify-content: flex-end; gap: 10px; margin: -24px 0 20px; }
.ps2-car-top button { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid #111; background: transparent; color: #111; font-size: 20px; cursor: pointer;
  transition: background-color .3s, color .3s; }
.ps2-car-top button:hover { background: #111; color: #fff; }
.ps2-car { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 0 4px; padding-bottom: 8px; scrollbar-width: none; overscroll-behavior-x: contain; }
.ps2-car::-webkit-scrollbar { display: none; }
.ps2-car a { flex: 0 0 min(84%, 380px); scroll-snap-align: start; display: flex; flex-direction: column; gap: 12px; min-height: 380px; padding: 30px 28px; border-radius: 26px;
  background: #F2F2F3; color: #111; text-decoration: none; }
.ps2-car a.dark { background: #0E0E10; color: #fff; }
.ps2-car .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 72px; line-height: .8; font-weight: 900; letter-spacing: -.05em; color: #E2E0E6; }
.ps2-car a.dark .n { color: #26262C; }
.ps2-car .tag { align-self: flex-start; margin-top: auto; padding: 5px 10px; border-radius: 999px; background: #fff; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ps2-car a.dark .tag { background: #D03C44; color: #fff; }
.ps2-car h3 { margin: 0; font-size: 30px; line-height: 1.02; font-weight: 900; letter-spacing: -.03em; }
.ps2-car p { margin: 0; font-size: 16px; line-height: 1.5; color: #5A5664; }
.ps2-car a.dark p { color: #C9C6D1; }
.ps2-car em { font-style: normal; font-weight: 700; color: #C4323A; }
.ps2-car a.dark em { color: #FF8A8E; }
.ps2-car em span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
.ps2-car a:hover em span { translate: 5px 0; }

/* Loop */
.ps2-loop { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ps2-ring { display: none; }
.ps2-lp { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 8px; padding: 26px; border-radius: 22px; background: #17171B; border: 1px solid #2A2A30; }
.ps2-lp .n { font-size: 13px; font-weight: 800; letter-spacing: .1em; color: #FF8A8E; }
.ps2-lp h3 { margin: 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; }
.ps2-lp p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #C9C6D1; }
.ps2-lp b { margin-top: 6px; font-size: 13px; color: #8F8C99; }
/* Phones/tablets (no orbit): the last stage stays coral. */
@media (max-width: 1000px) {
  .ps2-lp.l3 { background: #D03C44; border-color: #D03C44; }
  .ps2-lp.l3 .n, .ps2-lp.l3 p, .ps2-lp.l3 b { color: #FFE3E4; }
}
.ps2-mid { display: none; }
@media (min-width: 1001px) {
  .ps2-loop { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 160px 280px; padding: 20px 0; }
  .ps2-lp { min-height: 200px; }
  .ps2-ring { display: block; position: absolute; left: 50%; top: 50%; width: 440px; height: 440px; translate: -50% -50%; }
  .ps2-ring svg { width: 100%; height: 100%; overflow: visible; }
  .ps2-ring circle.o { fill: none; stroke: #3A3A42; stroke-width: 2; stroke-dasharray: 6 8; }
  .ps2-orb { position: absolute; inset: 0; animation: ps2-orbit 9s linear infinite; }
  .ps2-orb::before { content: ""; position: absolute; left: 50%; top: -9px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: #fff;
    box-shadow: 0 0 0 6px rgba(236,86,93,.35), 0 0 24px rgba(255,138,142,.9); }
  .ps2-mid { display: grid; place-items: center; position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: 200px; text-align: center; z-index: 2; }
  .ps2-mid b { display: block; font-size: 30px; line-height: 1; font-weight: 900; letter-spacing: -.03em; }
  .ps2-mid span { display: block; margin-top: 8px; font-size: 13px; color: #8F8C99; }
  /* Order cards clockwise: 1 TL, 2 TR, 3 BR, 4 BL */
  .ps2-lp.l0 { order: 1; } .ps2-lp.l1 { order: 2; } .ps2-lp.l2 { order: 4; } .ps2-lp.l3 { order: 3; }
  /* Each box turns coral while the orbiting light passes it. The light starts at 12 o'clock and goes clockwise in 9s;
     each box covers about 76 degrees of the ring around its corner (TR 45deg, BR 135deg, BL 225deg, TL 315deg), so its
     coral window starts 38deg before its corner. Negative delays keep all four in phase with the orbit. */
  .ps2-lp { animation: ps2-lit 9s linear infinite; }
  .ps2-lp .n { animation: ps2-lit-n 9s linear infinite; animation-delay: inherit; }
  .ps2-lp p, .ps2-lp b { animation: ps2-lit-p 9s linear infinite; animation-delay: inherit; }
  .ps2-lp.l1 { animation-delay: -8.825s; }
  .ps2-lp.l2 { animation-delay: -6.575s; }
  .ps2-lp.l3 { animation-delay: -4.325s; }
  .ps2-lp.l0 { animation-delay: -2.075s; }
}
@keyframes ps2-orbit { to { transform: rotate(360deg); } }
@keyframes ps2-lit {
  0% { background-color: #17171B; border-color: #2A2A30; box-shadow: 0 0 0 0 rgba(236,86,93,0); }
  2.5%, 19% { background-color: #D03C44; border-color: #D03C44; box-shadow: 0 24px 60px -24px rgba(236,86,93,.7); }
  23%, 100% { background-color: #17171B; border-color: #2A2A30; box-shadow: 0 0 0 0 rgba(236,86,93,0); }
}
@keyframes ps2-lit-n { 0%, 23%, 100% { color: #FF8A8E; } 2.5%, 19% { color: #fff; } }
@keyframes ps2-lit-p { 0%, 23%, 100% { color: #A9A6B3; } 2.5%, 19% { color: #FFE3E4; } }

/* Case: words first */
.ps2-q { margin: 0 0 56px; }
.ps2-q blockquote { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(28px, 3.6vw, 52px); line-height: 1.12; font-weight: 700; letter-spacing: -.03em; color: #fff; }
.ps2-q blockquote mark { color: #fff; background: linear-gradient(rgba(236,86,93,.8), rgba(236,86,93,.8)) no-repeat 0 92% / 100% .14em; }
.ps2-q figcaption { display: flex; align-items: center; gap: 14px; margin-top: 28px; }
.ps2-q figcaption img { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; }
.ps2-q figcaption b { display: block; font-size: 18px; }
.ps2-q figcaption span { font-size: 15px; color: #B9B6C2; }
.ps2-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ps2-shot { margin: 0; border-radius: 22px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; box-shadow: 0 40px 80px -40px rgba(0,0,0,.7); }
.ps2-shot .bar { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid #2A2A30; }
.ps2-shot .bar i { width: 10px; height: 10px; border-radius: 50%; background: #3A3A42; }
.ps2-shot .img { aspect-ratio: 16 / 10; overflow: hidden; }
.ps2-shot img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.ps2-ck { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 48px; }
.ps2-ck > div { padding: 24px; border-radius: 22px; border: 1px solid #2A2A30; }
.ps2-ck b { display: block; font-size: clamp(36px, 4vw, 56px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #EC565D; }
.ps2-ck > div > span { display: block; margin-top: 10px; font-size: 15px; color: #C9C6D1; }
@media (min-width: 1001px) { .ps2-case { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 64px; } .ps2-ck { grid-template-columns: repeat(4, minmax(0, 1fr)); } .ps2-q { max-width: 1100px; } }

/* Gantt */
.ps2-gantt { border-radius: 26px; background: #F2F2F3; padding: 22px; }
.ps2-gh, .ps2-gr { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.ps2-gh { display: none; }
.ps2-gr { padding: 18px 0; border-top: 1px solid #DEDCE3; }
.ps2-gr:first-of-type { border-top: 0; }
.ps2-gr .s { font-size: 12.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ps2-gr h3 { margin: 4px 0 4px; font-size: 22px; font-weight: 900; letter-spacing: -.02em; }
.ps2-gr p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.ps2-track { position: relative; height: 40px; border-radius: 10px; background: repeating-linear-gradient(90deg, transparent 0 calc(100% / 12 - 1px), #DEDCE3 calc(100% / 12 - 1px) calc(100% / 12)); }
.ps2-track i { position: absolute; top: 6px; bottom: 6px; left: calc(var(--s) / 12 * 100%); width: calc(var(--l) / 12 * 100%); border-radius: 8px; background: #0E0E10; transform-origin: left;
  display: flex; align-items: center; padding: 0 12px; color: #fff; font-style: normal; font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; }
.ps2-gr:last-of-type .ps2-track i { background: #D03C44; }
@media (min-width: 1001px) {
  .ps2-gantt { padding: 32px 36px; }
  .ps2-gh, .ps2-gr { grid-template-columns: 360px minmax(0, 1fr); gap: 32px; align-items: center; }
  .ps2-gh { display: grid; padding-bottom: 12px; font-size: 12px; font-weight: 700; color: #8F8C99; }
  .ps2-gh div { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .ps2-track { height: 48px; }
}

/* Client types */
.ps2-ct { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ps2-ct article { display: flex; flex-direction: column; gap: 12px; padding: 30px; border-radius: 24px; background: #fff; }
.ps2-ct article:nth-child(2) { background: #0E0E10; color: #fff; }
.ps2-ct article:nth-child(2) p.b { color: #C9C6D1; }
.ps2-ct .says { margin: 0 0 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(24px, 2.2vw, 30px); line-height: 1.12; font-weight: 800; letter-spacing: -.02em; }
.ps2-ct .who { display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid #E6E4EA; }
.ps2-ct article:nth-child(2) .who { border-color: #2A2A30; }
.ps2-ct .ic { display: grid; place-items: center; flex: 0 0 auto; width: 44px; height: 44px; border-radius: 12px; background: #D03C44; color: #fff; }
.ps2-ct .ic svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ps2-ct h3 { margin: 0; font-size: 20px; font-weight: 900; letter-spacing: -.02em; }
.ps2-ct p.b { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.ps2-ct .v2-plats { margin-top: auto; padding-top: 6px; }
@media (min-width: 1001px) { .ps2-ct { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Results */
.ps2-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ps2-cc { margin: 0; padding: 26px; border-radius: 26px; background: #0E0E10; color: #fff; }
@media (min-width: 1001px) { .ps2-cc { padding: 36px 40px; } }
/* Scoreboard: each result as a before → after pair of big numbers. */
.ps2-score { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; border-top: 2px solid #111; }
.ps2-sc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 30px 0; border-bottom: 1px solid #DEDCE3; }
.ps2-sc .t { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.ps2-sc h3 { margin: 6px 0 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; }
.ps2-sc .pair { display: flex; align-items: center; gap: clamp(14px, 2.4vw, 32px); }
.ps2-sc .v { display: grid; gap: 4px; }
.ps2-sc .v small { font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #8F8C99; }
.ps2-sc .v b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(44px, 6vw, 88px); line-height: .9; font-weight: 900; letter-spacing: -.05em;
  font-variant-numeric: tabular-nums; }
.ps2-sc .v.old b { color: #B9B6C2; text-decoration: line-through; text-decoration-thickness: 3px; text-decoration-color: rgba(236,86,93,.6); }
.ps2-sc .v.new b { color: #EC565D; }
.ps2-sc .arr { flex: 0 0 auto; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #0E0E10; color: #fff; font-size: 22px; }
.ps2-res .ps2-cc { margin-top: 28px; }
@media (min-width: 1001px) { .ps2-sc { grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 40px; padding: 36px 0; } }
`;

export default function Professional({ data: d }: { data: D }) {
  const scope = useScope();
  const car = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => {
    const el = car.current;
    if (!el) return;
    const card = el.querySelector("a");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 360) + 16), behavior: "smooth" });
  };

  useV2Motion(scope, (once) => {
    gsap.from(".ps2-net .e", { strokeDashoffset: 60, opacity: 0, duration: 1.2, ease: "power2.out", stagger: 0.08, delay: 0.8 });
    gsap.from(".ps2-net .nd", { scale: 0, transformOrigin: "50% 50%", opacity: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.08, delay: 0.9 });
    gsap.from(".ps2-bn .big", { scale: 0.6, opacity: 0, duration: 1.2, ease: EASE, stagger: 0.12, scrollTrigger: once(".ps2-bn") });
    gsap.from(".ps2-car a", { x: 80, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".ps2-car") });
    gsap.from(".ps2-lp", { scale: 0.9, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.18, clearProps: "transform,opacity", scrollTrigger: once(".ps2-loop") });
    gsap.from(".ps2-ring", { rotate: -90, opacity: 0, duration: 1.6, ease: EASE, scrollTrigger: once(".ps2-loop") });
    gsap.from(".ps2-q blockquote", { y: 40, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".ps2-q") });
    gsap.fromTo(".ps2-q mark", { backgroundSize: "0% .14em" }, { backgroundSize: "100% .14em", duration: 1.3, ease: "power2.out", delay: 0.6, scrollTrigger: once(".ps2-q") });
    gsap.from(".ps2-shot", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".ps2-shot") });
    gsap.from(".ps2-track i", { scaleX: 0, duration: 1, ease: "power3.out", stagger: 0.3, scrollTrigger: once(".ps2-gantt") });
    const res = gsap.timeline({ scrollTrigger: once(".ps2-cc", "top 78%") });
    res.from(".ps2-cc", { y: 60, opacity: 0, duration: 1, ease: EASE });
    gsap.from(".ps2-sc .arr", { x: -24, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.2, delay: 0.3, scrollTrigger: once(".ps2-score") });
    addChartFlow(scope.current?.querySelector<SVGSVGElement>(".ps2-cc .ix-chart") ?? null, res);
  });

  const snap = d.hero.snap;
  const q = d.results.quote;
  return (
    <Shell scope={scope} css={CSS} cls="ps2">
      <ServiceHero
        data={d.hero}
        aside={
          <aside className="v2-glass" aria-label={snap.title}>
            <div className="v2-glass-top">
              <b>{snap.title}</b>
              <span className="v2-pill">
                <i className="v2-live v2-loop" aria-hidden="true" /> {snap.tag}
              </span>
            </div>
            <svg className="ps2-net v2-loop" viewBox="0 0 410 330" aria-hidden="true">
              {NODES.map((n, i) => (
                <path key={n.t} id={`ps2-e${i}`} className="e" d={`M${n.x} ${n.y} L${HUB.x} ${HUB.y}`} />
              ))}
              {NODES.map((n, i) => (
                <circle key={n.t} className="pk" r="4">
                  <animateMotion dur={`${2.2 + (i % 3) * 0.5}s`} begin={`${i * 0.45}s`} repeatCount="indefinite">
                    <mpath href={`#ps2-e${i}`} />
                  </animateMotion>
                </circle>
              ))}
              {NODES.map((n) => (
                <g key={n.t} className="nd">
                  <circle cx={n.x} cy={n.y} r="9" />
                  <text x={n.x} y={n.y + 26}>
                    {n.t}
                  </text>
                </g>
              ))}
              <g className="hub">
                <circle className="r" cx={HUB.x} cy={HUB.y} r="34" />
                <circle className="c" cx={HUB.x} cy={HUB.y} r="34" />
                <text x={HUB.x} y={HUB.y + 5}>
                  Your firm
                </text>
              </g>
            </svg>
            <div className="ps2-hk">
              {ok(snap.kpis).map((k) => (
                <div key={k.k}>
                  <small>{k.k}</small>
                  <b>
                    <Count text={k.v} />
                  </b>
                </div>
              ))}
            </div>
            <a className="v2-link" style={{ marginTop: 16, fontSize: 15 }} href={snap.link.href}>
              {snap.link.label}
            </a>
          </aside>
        }
      />

      {/* Challenge: bottlenecks */}
      <section className="gm-sec" aria-labelledby="ps2-p">
        <div className="gm-wrap">
          <Head id="ps2-p" eyebrow={d.challenge.eyebrow} title={d.challenge.title} lead={d.challenge.lead} />
          <div className="ps2-bn">
            {d.challenge.items.map((p, i) => (
              <article key={p.title}>
                <span className="big" aria-hidden="true">
                  {pad(i)}
                </span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services: carousel */}
      <section className="gm-band" aria-labelledby="ps2-w">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="ps2-w" eyebrow={d.services.eyebrow} title={d.services.title} lead={d.services.lead} />
            <div className="ps2-car-top">
              <button type="button" aria-label="Previous service" onClick={() => slide(-1)}>
                ←
              </button>
              <button type="button" aria-label="Next service" onClick={() => slide(1)}>
                →
              </button>
            </div>
            <div className="ps2-car" ref={car}>
              {d.services.items.map((s, i) => (
                <a key={s.title} href={s.href} className={`sl${s.dark ? " dark sl-dark" : ""}`}>
                  <span className="n" aria-hidden="true">
                    {pad(i)}
                  </span>
                  <span className="tag">{s.tag}</span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <em>
                    {d.services.more} <span aria-hidden="true">→</span>
                  </em>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey: the referral loop */}
      <section className="gm-sec dark" aria-labelledby="ps2-j">
        <div className="gm-wrap">
          <Head id="ps2-j" light eyebrow={d.journey.eyebrow} title={d.journey.title} lead={d.journey.lead} />
          <div className="ps2-loop v2-loop" aria-label={d.journey.label}>
            <div className="ps2-ring" aria-hidden="true">
              <svg viewBox="0 0 440 440">
                <circle className="o" cx="220" cy="220" r="219" />
              </svg>
              <div className="ps2-orb v2-loop" />
            </div>
            {d.journey.stages.map((s, i) => (
              <div key={s.title} className={`ps2-lp l${i} sl sl-dark`}>
                <span className="n">{pad(i)}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </div>
            ))}
            <div className="ps2-mid" aria-hidden="true">
              <div>
                <b>Every client brings the next.</b>
                <span>The loop that compounds</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case: their words first */}
      <section className="gm-sec dark" id="case" aria-labelledby="ps2-c" style={{ borderTop: "1px solid #1F1F24" }}>
        <div className="gm-wrap">
          {q ? (
            <figure className="ps2-q">
              <p className="gm-eyebrow light">In their words</p>
              <blockquote>
                &ldquo;{q.before}
                <mark>{q.highlight}</mark>
                {q.after}&rdquo;
              </blockquote>
              <figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {q.photo ? <img src={q.photo} alt="" loading="lazy" /> : null}
                <div>
                  <b>{q.name}</b>
                  <span>{q.role}</span>
                </div>
              </figcaption>
            </figure>
          ) : null}
          <div className="ps2-case">
            <div>
              <p className="gm-eyebrow light">{d.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ps2-c">
                  <Title parts={d.caseStudy.title} red="red" />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {d.caseStudy.lead}
              </p>
              <Facts d={d.caseStudy} />
            </div>
            <figure className="ps2-shot">
              {d.caseStudy.imageKind === "site" ? (
                <div className="bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              ) : null}
              <div className="img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.caseStudy.image} alt={d.caseStudy.imageAlt} loading="lazy" />
              </div>
            </figure>
          </div>
          <div className="ps2-ck" data-rise="30">
            {ok(d.caseStudy.kpis).map((k) => (
              <div key={k.k}>
                <b>
                  <Count text={k.v} />
                </b>
                <span>
                  {k.k}
                  {k.d ? (
                    <>
                      <br />
                      {k.d}
                    </>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach: Gantt */}
      <section className="gm-sec" aria-labelledby="ps2-a">
        <div className="gm-wrap">
          <div className="gm-head">
            <div>
              <p className="gm-eyebrow">{d.approach.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 small display">
                <span id="ps2-a">{d.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="gm-lead">{d.approach.lead}</p>
          </div>
          <div className="ps2-gantt">
            <div className="ps2-gh" aria-hidden="true">
              <span>Stage</span>
              <div>
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i}>W{i + 1}</span>
                ))}
              </div>
            </div>
            {d.approach.steps.map((s, i) => {
              const [st, ln] = GANTT[i % 4];
              return (
                <div key={s.title} className="ps2-gr">
                  <div>
                    <span className="s">{s.stage}</span>
                    <h3 className="display">{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                  <div className="ps2-track" aria-hidden="true">
                    <i style={{ ["--s" as string]: st, ["--l" as string]: ln }}>{s.title}</i>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Segments: who you serve */}
      <section className="gm-sec grey" aria-labelledby="ps2-s">
        <div className="gm-wrap">
          <Head id="ps2-s" eyebrow={d.segments.eyebrow} title={d.segments.title} lead={d.segments.lead} />
          <div className="ps2-ct" data-rise="40">
            {d.segments.items.map((s, i) => (
              <article key={s.title} className={`sl${i === 1 ? " sl-dark" : ""}`}>
                <p className="v2-k" style={{ margin: 0 }}>
                  {s.label}
                </p>
                <p className="says">{s.says}</p>
                <p className="b">{s.body}</p>
                <div className="who">
                  <span className="ic" aria-hidden="true">
                    <SegIcon icon={s.icon} />
                  </span>
                  <h3 className="display">{s.title}</h3>
                </div>
                <div className={`v2-plats${i === 1 ? " v2-dark" : ""}`}>
                  {s.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="gm-sec" aria-labelledby="ps2-r">
        <div className="gm-wrap">
          <Head id="ps2-r" eyebrow={d.results.eyebrow} title={d.results.title} lead={d.results.lead} />
          <div className="ps2-res">
            <div className="ps2-score" data-rise="24">
              {ok(d.results.lifts).map((r) => (
                <article key={r.title} className="ps2-sc">
                  <div>
                    <span className="t">{r.tag}</span>
                    <h3 className="display">{r.title}</h3>
                  </div>
                  <div className="pair">
                    <span className="v old">
                      <small>Before</small>
                      <b>{r.before}</b>
                    </span>
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                    <span className="v new">
                      <small>With Meriity</small>
                      <b>
                        <Count text={r.after} />
                      </b>
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <figure className="ps2-cc">
              <div className="v2-glass-top">
                <b>{d.results.chart.title}</b>
              </div>
              <LineChart c={d.results.chart} id="ps2-chart" />
            </figure>
          </div>
          {/* The client's quote already opens the case study above. */}
          {q ? null : <Quote q={q} />}
          <Extra e={d.results.extra} />
        </div>
      </section>

      <Why d={d.why} />
      <Tools d={d.tools} variant="cols" />
      <Models d={d.models} />
    </Shell>
  );
}
