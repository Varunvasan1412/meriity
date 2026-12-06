"use client";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { vkLawyers } from "@/content/caseStudies";
import type { CaseStudy } from "@/content/caseStudies";
import { CS_CSS, CaseHero, heroIn, About, Challenge, Scoreboard, scoreIn, Outcomes, QuoteBand, NextCase, Head, Count, pad, Compare, compareIn, Devices } from "./shared";

/**
 * VK LAWYERS: "The climb".
 * A search-visibility story, told as a climb: the approach is a staircase whose steps light up one by one as you scroll, and the results open with the traffic curve from March 2024 to the November peak and today, followed by
 * the full before/after scoreboard.
 */
const CSS = `
/* The staircase */
.vk-stairs { position: relative; }
.vk-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; position: relative; z-index: 1; }
.vk-steps li { display: flex; flex-direction: column; gap: 8px; padding: 24px 22px; border-radius: 22px; background: #fff; border: 1px solid #E6E4EA;
  transition: background-color .6s, color .6s, border-color .6s; }
.vk-steps .t { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.vk-steps .t span { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; transition: color .6s; }
.vk-steps .t b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #B9B6C2; }
.vk-steps h3 { margin: 0; font-size: 22px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; }
.vk-steps p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #5A5664; transition: color .6s; }
.vk-steps li.on { background: #0E0E10; border-color: #0E0E10; color: #fff; }
.vk-steps li.on .t span { color: #FF8A8E; }
.vk-steps li.on p { color: #C9C6D1; }
.vk-steps li { position: relative; overflow: hidden; }
.vk-steps li::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 4px; background: #EC565D; transform: scaleX(0); transform-origin: left;
  transition: transform .9s cubic-bezier(.16,1,.3,1); }
.vk-steps li.on::before { transform: none; }
@media (min-width: 1001px) {
  .vk-steps { grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: end; gap: 14px; }
  ${[0, 1, 2, 3, 4].map((i) => `.vk-steps li:nth-child(${i + 1}) { margin-bottom: ${i * 56}px; min-height: ${250}px; }`).join("\n  ")}
}

/* The traffic climb (results) */
.vk-climb { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; margin-bottom: 56px; }
.vk-cv { padding: 26px; border-radius: 26px; background: #17171B; border: 1px solid #2A2A30; }
.vk-cv-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; margin-bottom: 14px; }
.vk-cv-top b { font-size: 16px; }
.vk-cv-top span { font-size: 13px; color: #8F8C99; }
.vk-svg { display: block; width: 100%; height: auto; overflow: visible; }
.vk-svg .g line { stroke: #26262C; }
.vk-svg .area { fill: url(#vk-fill); }
.vk-svg .ln { fill: none; stroke: #EC565D; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.vk-svg .pt circle { fill: #0E0E10; stroke: #EC565D; stroke-width: 4; transform-box: fill-box; transform-origin: center; }
.vk-svg .pt.peak .dot { fill: #EC565D; stroke: #fff; }
.vk-svg .pt .ring { fill: none; stroke: #EC565D; stroke-width: 2; opacity: 0; }
.vk-svg.live .pt .ring { animation: vk-ring 2.2s ease-out infinite; }
@keyframes vk-ring { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(3.4); opacity: 0; } }
.vk-svg .g line { transform-box: fill-box; transform-origin: left center; }
.vk-svg .trav { fill: #fff; opacity: 0; filter: drop-shadow(0 0 8px rgba(255,138,142,.9)); }
.vk-svg.live .trav { opacity: 1; }
.vk-svg .pt .v { font: 900 26px var(--font-display-face), 'Inter Tight', sans-serif; fill: #fff; letter-spacing: -.02em; }
.vk-svg .pt .n { font: 700 12px Inter, system-ui, sans-serif; fill: #FF8A8E; letter-spacing: .08em; text-transform: uppercase; }
.vk-svg .x { font: 600 13px Inter, system-ui, sans-serif; fill: #8F8C99; }
.vk-big { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 10px; padding: 30px 28px; border-radius: 26px; background: #D03C44; color: #fff; }
.vk-big .sheen { position: absolute; top: -20%; bottom: -20%; left: 0; width: 40%; background: linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.28), rgba(255,255,255,0));
  transform: translateX(-120%) skewX(-12deg); pointer-events: none; }
.vk-big b { display: block; }
.vk-big b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(90px, 11vw, 170px); line-height: .85; font-weight: 900; letter-spacing: -.06em; }
.vk-big > span { font-size: 18px; line-height: 1.45; color: #FFE3E4; max-width: 22ch; }
@media (min-width: 1001px) { .vk-climb { grid-template-columns: minmax(0, 1.55fr) minmax(0, .75fr); } }

/* Then vs now (compare) */
.vk-snap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; padding: 72px 20px 28px; min-height: 100%; }
.vk-snap.then { background: #E6E4EA; color: #8F8C99; }
.vk-snap.now { background: #0E0E10; color: #fff; }
.vk-snap > div { padding: 18px 14px; }
.vk-snap small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.vk-snap.now small { color: #8F8C99; }
.vk-snap b { display: block; margin-top: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(40px, 6vw, 88px); line-height: .9; font-weight: 900; letter-spacing: -.05em; }
.vk-snap.then b { color: #B9B6C2; }
.vk-snap.now b { color: #EC565D; }
@media (min-width: 761px) { .vk-snap { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 84px 40px 36px; } .vk-snap > div { padding: 22px 20px; } }

/* Authority web */
.vk-web { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-items: center; }
.vk-web svg { display: block; width: 100%; height: auto; overflow: visible; }
.vk-web .ln { stroke: #2A2A30; stroke-width: 1; transition: stroke .5s, opacity .5s; opacity: .25; }
.vk-web .ln.on { stroke: rgba(236,86,93,.55); opacity: 1; }
.vk-web .dm, .vk-web .lk { transform-box: fill-box; transform-origin: center; transition: transform .6s cubic-bezier(.34,1.56,.64,1), fill .4s, opacity .4s; }
.vk-web .dm { fill: #26262C; transform: scale(.5); }
.vk-web .dm.on { fill: #EC565D; transform: none; }
.vk-web .lk { fill: #fff; opacity: 0; transform: scale(0); }
.vk-web .lk.on { opacity: .85; transform: none; }
.vk-web .hub { fill: #fff; }
.vk-web .hub-t { font: 900 15px var(--font-display-face), 'Inter Tight', sans-serif; fill: #0E0E10; letter-spacing: -.02em; }
.vk-web .pulse { fill: none; stroke: #EC565D; stroke-width: 2; transform-box: fill-box; transform-origin: center; animation: vk-pulse 2.4s ease-out infinite; }
@keyframes vk-pulse { from { transform: scale(1); opacity: .8; } to { transform: scale(2.6); opacity: 0; } }
.vk-stats { display: grid; gap: 12px; }
.vk-stats > div { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 22px 24px; border-radius: 22px; background: #17171B; border: 1px solid #2A2A30; }
.vk-stats small { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #8F8C99; }
.vk-stats small em { display: block; margin-top: 4px; font-style: normal; font-weight: 600; letter-spacing: 0; text-transform: none; font-size: 13.5px; color: #5A5664; }
.vk-stats b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(44px, 4.6vw, 72px); line-height: .9; font-weight: 900; letter-spacing: -.05em; color: #EC565D;
  font-variant-numeric: tabular-nums; }
@media (min-width: 1001px) {
  .vk-web-sec { min-height: 100vh; min-height: 100svh; display: flex; align-items: center; }
  .vk-web-sec > .gm-wrap { width: 100%; }
  .vk-web { grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); gap: 48px; }
  .vk-side .gm-head { display: block; margin-bottom: 24px; }
  .vk-side .gm-h2 { font-size: clamp(2.4rem, 3.6vw, 3.4rem); }
  .vk-side .gm-lead { margin-top: 14px; font-size: 17px; }
  .gm-sec.vk-web-sec { padding: 72px 0 40px; }
  .vk-web svg { height: min(78vh, 600px); }
  .vk-stats { gap: 8px; }
  .vk-stats > div { padding: 12px 20px; }
  .vk-stats b { font-size: clamp(36px, 3.6vw, 56px); }
}
/* THE SITE (device showcase): a laptop with VK's site tilts up from the desk to face you as you scroll (pinned on
   desktop) while three notes point out what changed. */
.vk-dev { position: relative; overflow: hidden; background: radial-gradient(70% 60% at 50% 100%, #1C2A4A 0%, rgba(28,42,74,0) 70%), #0E0E10; color: #fff; }
/* .vk-dev-in { padding: 88px 0 72px; }  that shorthand also wiped .gm-wrap's 16px side padding, so on phones this section ran edge to edge (1 Dec) */
.vk-dev-in { padding-top: 88px; padding-bottom: 72px; }
.vk-dev .gm-head { margin-bottom: 40px; }
.vk-stage { position: relative; perspective: 1600px; perspective-origin: 50% 0%; }
.vk-lap { position: relative; width: min(100%, 920px); margin: 0 auto; transform-origin: 50% 100%; will-change: transform; }
.vk-lid { position: relative; padding: 14px 14px 18px; border-radius: 22px 22px 6px 6px; background: linear-gradient(180deg, #2C2C33, #1A1A1F); border: 1px solid #3A3A42;
  box-shadow: 0 80px 120px -60px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.08); }
.vk-lid::before { content: ""; position: absolute; left: 50%; top: 5px; width: 6px; height: 6px; border-radius: 50%; translate: -50% 0; background: #3A3A42; }
.vk-screen { aspect-ratio: 16 / 10; border-radius: 8px; overflow: hidden; background: #fff; }
.vk-screen img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.vk-glare { position: absolute; inset: 14px 14px 18px; border-radius: 8px; pointer-events: none; background: linear-gradient(115deg, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 40%); }
.vk-base { position: relative; height: 18px; margin: 0 -6%; border-radius: 0 0 22px 22px; background: linear-gradient(180deg, #3A3A42, #1F1F24); }
.vk-base::before { content: ""; position: absolute; left: 50%; top: 0; width: 16%; height: 7px; translate: -50% 0; border-radius: 0 0 10px 10px; background: #17171B; }
.vk-notes { display: grid; gap: 12px; margin-top: 48px; }
.vk-note { display: flex; gap: 14px; align-items: flex-start; padding: 18px 20px; border-radius: 18px; background: rgba(23,23,27,.88); border: 1px solid #2A2A30;
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 30px 60px -30px rgba(0,0,0,.8); }
.vk-note i { flex: none; width: 12px; height: 12px; margin-top: 5px; border-radius: 50%; background: #EC565D; box-shadow: 0 0 0 6px rgba(236,86,93,.2); }
.vk-note small { display: block; font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.vk-note b { display: block; margin-top: 4px; font-size: 17px; line-height: 1.3; }
@media (min-width: 1001px) {
  .vk-dev-in { min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding-top: 72px; padding-bottom: 40px; }
  .vk-lap { width: min(60vw, 860px, calc((100vh - 270px) * 1.5)); }
  .vk-stage .cs-dv-lap { width: min(60vw, 860px, calc((100vh - 270px) * 1.5)); }
  .vk-notes { display: block; margin: 0; }
  .vk-note { position: absolute; z-index: 2; width: 270px; }
  .vk-note:nth-child(1) { left: 0; top: 8%; }
  .vk-note:nth-child(2) { right: 0; top: 34%; }
  .vk-note:nth-child(3) { left: 2%; bottom: 6%; }
}
@media (min-width: 1001px) and (max-height: 760px) { .vk-dev .gm-head { margin-bottom: 20px; } .vk-dev .gm-h2 { font-size: 2.6rem; } }
`;

/* Deterministic layout for the authority web: 31 referring domains on a golden-angle spiral, 81 backlinks
   shared between them in order (link j belongs to domain floor(j * 31 / 81)). */
const DOMAINS = 31;
const LINKS = 81;
const GA = Math.PI * (3 - Math.sqrt(5));
const DOM = Array.from({ length: DOMAINS }, (_, i) => {
  const r = 70 + (i / (DOMAINS - 1)) * 120;
  const a = i * GA - Math.PI / 2;
  return { x: 300 + Math.cos(a) * r * 1.45, y: 210 + Math.sin(a) * r * 0.95 };
});
const LNK = Array.from({ length: LINKS }, (_, j) => {
  const d = DOM[Math.floor((j * DOMAINS) / LINKS)];
  const a = j * 2.4;
  const r = 13 + (j % 3) * 5;
  return { x: d.x + Math.cos(a) * r, y: d.y + Math.sin(a) * r };
});

type VK = typeof vkLawyers;

export default function VkLawyers({ c, next }: { c: VK; next: CaseStudy }) {
  const scope = useScope();
  const pts = c.climb;
  // Chart geometry: x across 80..620, y from the max value.
  const max = 1200;
  const X = (i: number) => 80 + (i * 540) / (pts.length - 1);
  const Y = (v: number) => 250 - (v / max) * 200;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${X(i)} ${Y(p.v)}`).join(" ");
  // Where each point sits along the line (0..1), so the points can pop exactly as the line reaches them.
  const segs = pts.slice(1).map((p, i) => Math.hypot(X(i + 1) - X(i), Y(p.v) - Y(pts[i].v)));
  const total = segs.reduce((a, b) => a + b, 0);
  const at = pts.map((_, i) => segs.slice(0, i).reduce((a, b) => a + b, 0) / total);
  const peakV = Math.max(...pts.map((q) => q.v));

  useV2Motion(scope, (once) => {
    heroIn();
    scoreIn(once);
    compareIn(once);
    // The site: the laptop tilts up to face you and the notes appear one by one (pinned on desktop).
    const big = window.matchMedia("(min-width: 1001px)").matches;
    const dev = gsap.timeline({
      scrollTrigger: big
        ? { trigger: ".vk-dev", start: "top top", end: "+=120%", pin: true, scrub: 0.8 }
        : { trigger: ".vk-dev", start: "top 70%", toggleActions: "play none none none" },
    });
    dev.fromTo(".vk-stage .cs-dv-frame", { rotateX: 52, scale: 0.82, y: 60 }, { rotateX: 0, scale: 1, y: 0, duration: 1.2, ease: big ? "none" : EASE })
      .from(".vk-stage .cs-dv-glare", { opacity: 0, duration: 0.6 }, 0.4)
      .from(".vk-note", { y: 30, opacity: 0, duration: 0.4, stagger: 0.3, ease: big ? "none" : EASE }, 0.7)
      .to({}, { duration: 0.4 });
    // Authority web: domains and links light up with the scroll (pinned on desktop); the three counts follow.
    const doms = gsap.utils.toArray<SVGElement>(".vk-web .dm");
    const lns = gsap.utils.toArray<SVGElement>(".vk-web .ln");
    const lks = gsap.utils.toArray<SVGElement>(".vk-web .lk");
    const outs = gsap.utils.toArray<HTMLElement>(".vk-stats [data-from]");
    const paint = (p: number) => {
      const nl = Math.round(7 + (LINKS - 7) * p);
      const nd = Math.round(4 + (DOMAINS - 4) * p);
      lks.forEach((el, j) => el.classList.toggle("on", j < nl));
      doms.forEach((el, i) => el.classList.toggle("on", i < nd));
      lns.forEach((el, i) => el.classList.toggle("on", i < nd));
      outs.forEach((el) => {
        const a = Number(el.dataset.from);
        const b = Number(el.dataset.to);
        const v = Math.round(a + (b - a) * p);
        el.textContent = p >= 1 && el.dataset.plus ? `${v}+` : String(v);
      });
    };
    paint(0);
    const pin = window.matchMedia("(min-width: 1001px)").matches;
    if (document.querySelector(".vk-web-sec")) ScrollTrigger.create({
      trigger: ".vk-web-sec",
      start: pin ? "top top" : "top 70%",
      end: pin ? "+=110%" : "bottom 60%",
      pin,
      onUpdate: (st) => paint(st.progress),
      onLeave: () => paint(1),
    });
    // Staircase: each step lights in turn as the section scrolls, and the line climbs with it.
    const steps = gsap.utils.toArray<HTMLElement>(".vk-steps li");
    ScrollTrigger.create({
      trigger: ".vk-stairs",
      start: "top 75%",
      end: "bottom 50%",
      onUpdate: (st) => {
        const k = Math.min(steps.length, Math.floor(st.progress * steps.length) + 1);
        steps.forEach((s, i) => s.classList.toggle("on", i < k));
      },
      onLeaveBack: () => steps.forEach((s) => s.classList.remove("on")),
    });
    // Traffic climb: line draws, area fills, points pop with their labels.
    // Results choreography (27 Nov): the chart card opens, the grid draws, the line runs left to right with the
    // area filling behind it, each point pops and counts up the moment the line reaches it, the peak starts to
    // pulse and a light travels the line; meanwhile the coral card rises, counts to 5× and a sheen crosses it.
    const svg = document.querySelector<SVGSVGElement>(".vk-svg");
    const ln = document.querySelector<SVGPathElement>(".vk-svg .ln");
    const trav = document.querySelector<SVGCircleElement>(".vk-svg .trav");
    const D = 2.6;
    const fmt = (n: number) => Math.round(n).toLocaleString("en-AU");
    const tl = gsap.timeline({ scrollTrigger: once(".vk-climb", "top 75%") });
    tl.fromTo(".vk-cv", { clipPath: "inset(0% 0% 100% 0% round 26px)", y: 40 }, { clipPath: "inset(0% 0% 0% 0% round 26px)", y: 0, duration: 1, ease: "power3.out", clearProps: "clipPath,transform" })
      .from(".vk-cv-top > *", { y: 12, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.1 }, 0.3)
      .from(".vk-svg .g line", { scaleX: 0, duration: 0.9, ease: "power3.inOut", stagger: 0.06 }, 0.4)
      .from(".vk-svg .x", { y: 10, opacity: 0, duration: 0.5, ease: EASE, stagger: 0.1 }, 0.6)
      .fromTo(".vk-svg .ln", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: D, ease: "none" }, 0.9)
      .fromTo(".vk-svg .area", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: D, ease: "none" }, 0.9);
    gsap.utils.toArray<SVGGElement>(".vk-svg .pt").forEach((g) => {
      const t0 = 0.9 + D * Number(g.dataset.at || 0);
      const v = Number(g.dataset.v || 0);
      const label = g.dataset.label || "";
      const txt = g.querySelector<SVGTextElement>(".v");
      const o = { n: 0 };
      if (txt) txt.textContent = "0";
      tl.from(g.querySelector(".dot"), { scale: 0, duration: 0.6, ease: "back.out(2.4)" }, t0)
        .from(g.querySelectorAll(".v, .n"), { y: 10, opacity: 0, duration: 0.5, ease: EASE, stagger: 0.08 }, t0)
        .to(o, { n: v, duration: 1.1, ease: "power3.out", onUpdate: () => txt && (txt.textContent = o.n >= v ? label : fmt(o.n)) }, t0);
    });
    tl.call(() => svg?.classList.add("live"), undefined, 0.9 + D);
    // The light that travels the line (loops while the chart is on screen).
    if (ln && trav) {
      const L = ln.getTotalLength();
      const p = { t: 0 };
      const run = gsap.to(p, {
        t: 1,
        duration: 3.6,
        ease: "power1.inOut",
        repeat: -1,
        paused: true,
        onUpdate: () => {
          const pt = ln.getPointAtLength(p.t * L);
          trav.setAttribute("cx", pt.x.toFixed(1));
          trav.setAttribute("cy", pt.y.toFixed(1));
        },
      });
      tl.call(() => run.play(), undefined, 0.9 + D);
      ScrollTrigger.create({ trigger: ".vk-cv", start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive && svg?.classList.contains("live") ? run.play() : run.pause()) });
    }
    // The coral card.
    const five = document.querySelector<HTMLElement>(".vk-five");
    const fiveFinal = five?.dataset.final || ""; // from the data attribute: in dev, React runs this twice
    const fiveN = Number(fiveFinal.replace(/[^\d.]/g, "")) || 0;
    const fo = { n: 0 };
    if (five) five.textContent = "0×";
    tl.fromTo(".vk-big", { clipPath: "inset(100% 0% 0% 0% round 26px)" }, { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.1, ease: "power3.inOut", clearProps: "clipPath" }, 0.5)
      .from(".vk-big b", { yPercent: 40, opacity: 0, duration: 0.9, ease: EASE }, 1.1)
      .to(fo, { n: fiveN, duration: 1.4, ease: "power2.out", onUpdate: () => five && (five.textContent = fo.n >= fiveN ? fiveFinal : `${Math.round(fo.n)}×`) }, 1.1)
      .from(".vk-big > span:last-child", { y: 16, opacity: 0, duration: 0.7, ease: EASE }, 1.5)
      .to(".vk-big .sheen", { x: "380%", duration: 1.3, ease: "power2.inOut" }, 2.4);
  });

  return (
    <Shell scope={scope} css={CS_CSS + CSS} cls="cs vk">
      <CaseHero c={c} />
      <About c={c} />
      <Challenge c={c} />

      {/* APPROACH: the staircase */}
      <section className="gm-sec" aria-labelledby="vk-ap-title">
        <div className="gm-wrap">
          <Head id="vk-ap-title" eyebrow={c.approach.eyebrow} title={c.approach.title} lead={c.approach.lead} />
          <div className="vk-stairs">
            <ol className="vk-steps">
              {c.approach.steps.map((s, i) => (
                <li key={s.title}>
                  <div className="t">
                    <span>{s.tag}</span>
                    <b>{pad(i)}</b>
                  </div>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Removed 27 Nov (client feedback): "Then vs now" compare slider and the authority web. Kept for reference.
      {/ * THEN VS NOW * /}
      <section className="gm-sec grey" aria-labelledby="vk-cmp-title">
        <div className="gm-wrap">
          <Head id="vk-cmp-title" eyebrow="Then vs now" title={["March 2024.", "And today."]} lead="Same firm, same expertise. Drag across to see what changed when search could finally find it." />
          <Compare
            label="Compare VK Lawyers' search figures in March 2024 and today"
            tags={["March 2024", "Today"]}
            before={
              <div className="vk-snap then">
                {c.results.metrics.map((m) => (
                  <div key={m.k}>
                    <small>{m.k}</small>
                    <b>{m.before}</b>
                  </div>
                ))}
              </div>
            }
            after={
              <div className="vk-snap now">
                {c.results.metrics.map((m) => (
                  <div key={m.k}>
                    <small>{m.k}</small>
                    <b>{m.after}</b>
                  </div>
                ))}
              </div>
            }
          />
        </div>
      </section>

      {/ * AUTHORITY WEB * /}
      <section className="gm-sec dark vk-web-sec" aria-labelledby="vk-web-title">
        <div className="gm-wrap">
          <div className="vk-web">
            <svg viewBox="0 0 600 420" role="img" aria-label="Backlinks grew from 7 to 81 and referring domains from 4 to 31">
              {DOM.map((d, i) => (
                <line key={`l${i}`} className="ln" x1="300" y1="210" x2={d.x.toFixed(1)} y2={d.y.toFixed(1)} />
              ))}
              {LNK.map((l, j) => (
                <circle key={`k${j}`} className="lk" cx={l.x.toFixed(1)} cy={l.y.toFixed(1)} r="2.6" />
              ))}
              {DOM.map((d, i) => (
                <circle key={`d${i}`} className="dm" cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="7" />
              ))}
              <circle className="pulse v2-loop" cx="300" cy="210" r="34" />
              <circle className="hub" cx="300" cy="210" r="34" />
              <text className="hub-t" x="300" y="215" textAnchor="middle">
                VK
              </text>
            </svg>
            <div className="vk-side">
            <Head id="vk-web-title" light eyebrow="Authority" title={["Trust, built", "one link at a time."]} lead="Every dot is a backlink; every red node a site that now points to VK Lawyers." />
            <div className="vk-stats">
              <div>
                <small>Backlinks<em>from 7</em></small>
                <b data-from="7" data-to="81">81</b>
              </div>
              <div>
                <small>Referring domains<em>from 4</em></small>
                <b data-from="4" data-to="31">31</b>
              </div>
              <div>
                <small>Domain authority<em>from 2</em></small>
                <b data-from="2" data-to="8">8</b>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      */}
      {/* THE SITE: device showcase */}
      <section className="vk-dev" aria-labelledby="vk-dev-title">
        <div className="gm-wrap vk-dev-in">
          <Head id="vk-dev-title" light eyebrow="The work" title={["The site that", "search can now find."]} lead="Technical foundations, useful legal content and earned authority, all behind one fast, clear website." />
          <div className="vk-stage">
            {/* Dark laptop (first version) replaced 27 Nov by the shared silver Devices: laptop / tablet / phone by screen size.
            <div className="vk-lap">
              <div className="vk-lid">
                <div className="vk-screen">
                  {/ * eslint-disable-next-line @next/next/no-img-element * /}
                  <img src={c.hero.image} alt={c.hero.imageAlt} loading="lazy" />
                </div>
                <span className="vk-glare" aria-hidden="true" />
              </div>
              <div className="vk-base" aria-hidden="true" />
            </div>
            */}
            <Devices shots={{ desktop: c.hero.image, tablet: "/case-studies/vk-tablet.jpg", mobile: "/case-studies/vk-mobile.jpg" }} alt={c.hero.imageAlt} />
            <div className="vk-notes">
              <div className="vk-note">
                <i aria-hidden="true" />
                <div>
                  <small>On-page & technical SEO</small>
                  <b>Crawlable, clearly structured service pages</b>
                </div>
              </div>
              <div className="vk-note">
                <i aria-hidden="true" />
                <div>
                  <small>Useful legal content</small>
                  <b>224+ keywords ranking, up from 10</b>
                </div>
              </div>
              <div className="vk-note">
                <i aria-hidden="true" />
                <div>
                  <small>Backlink outreach</small>
                  <b>81 backlinks from 31 sites, up from 7 from 4</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="gm-sec dark" id="results" aria-labelledby="vk-rs-title">
        <div className="gm-wrap">
          <Head id="vk-rs-title" light eyebrow={c.results.eyebrow} title={c.results.title} lead={c.results.lead} />
          <div className="vk-climb">
            <figure className="vk-cv" style={{ margin: 0 }}>
              <div className="vk-cv-top">
                <b>Monthly website visits</b>
                <span>Reported points: start, peak and today</span>
              </div>
              <svg className="vk-svg" viewBox="0 0 700 290" role="img" aria-label="Monthly website visits: 232 in March 2024, a peak of 1,143 in November 2024 and 692+ today">
                <defs>
                  <linearGradient id="vk-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#EC565D" stopOpacity=".35" />
                    <stop offset="1" stopColor="#EC565D" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="g">
                  {[50, 100, 150, 200, 250].map((y) => (
                    <line key={y} x1="40" x2="660" y1={y} y2={y} />
                  ))}
                </g>
                <path className="area" d={`${line} L${X(pts.length - 1)} 250 L${X(0)} 250 Z`} />
                <path className="ln" pathLength={1} d={line} />
                <circle className="trav" r="6" cx={X(0)} cy={Y(pts[0].v)} />
                {pts.map((p, i) => (
                  <g key={p.t} className={`pt${p.v === peakV ? " peak" : ""}`} data-at={at[i]} data-v={p.v} data-label={p.label}>
                    {p.v === peakV ? <circle className="ring v2-loop" cx={X(i)} cy={Y(p.v)} r="9" /> : null}
                    <circle className="dot" cx={X(i)} cy={Y(p.v)} r="9" />
                    <text className="v" x={X(i)} y={Y(p.v) - 34} textAnchor="middle">
                      {p.label}
                    </text>
                    <text className="n" x={X(i)} y={Y(p.v) - 18} textAnchor="middle">
                      {p.note}
                    </text>
                    <text className="x" x={X(i)} y="280" textAnchor="middle">
                      {p.t}
                    </text>
                  </g>
                ))}
              </svg>
            </figure>
            <div className="vk-big">
              <span className="sheen" aria-hidden="true" />
              <b className="display">
                {/* Counted by this page's own timeline (in step with the card's reveal), not by the shared count-up. */}
                <span className="vk-five" data-final={c.headline.v}>
                  {c.headline.v}
                </span>
              </b>
              <span>Organic traffic, from 101 to 524+ visits a month.</span>
            </div>
          </div>
          <Scoreboard c={c} />
          <div style={{ marginTop: 40 }}>
            <Outcomes items={c.results.outcomes} />
          </div>
        </div>
      </section>

      <QuoteBand c={c} />
      <NextCase next={next} />
    </Shell>
  );
}
