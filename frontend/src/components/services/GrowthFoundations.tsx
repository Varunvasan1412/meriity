"use client";
import { Fragment, useRef } from "react";
import { growthFoundations as G } from "@/content/growthFoundations";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import ServiceHero from "./ServiceHero";
import { SERVICE_CSS } from "./serviceStyles";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/**
 * Growth Foundations page, built from the client's meriity-growth-foundations.html (26 Nov) on the shared
 * service-page system. Page-specific pieces: the foundations health check in the hero, the shaky / solid towers,
 * the connected data trail and the "in isolation vs holistically" system maps.
 *
 * Smoothness rules (see components/motion/perf.ts): transform + opacity motion only, hover lifts on `translate`,
 * cycles run outside React and only on screen, looping CSS pauses off-screen.
 */
const GF_CSS = `
/* Hero: foundations health check (sits where the photo goes on other service pages) */
.gf-hc { background: rgba(255,255,255,.04); border: 1px solid #2E2E35; border-radius: 22px; padding: 18px; color: #fff; box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.gf-hc-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.gf-hc-top b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 17px; }
.gf-tag { font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; color: #B9B6C2; border: 1px solid #3A3A42; border-radius: 999px; padding: 5px 9px; }
.gf-hc-body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; justify-items: center; }
.gf-ring { position: relative; width: 120px; height: 120px; flex: none; }
.gf-ring svg { width: 100%; height: 100%; display: block; }
.gf-ring circle { fill: none; stroke-width: 10; }
.gf-ring .bg { stroke: #26262C; }
.gf-ring .fg { stroke: #2F8F4E; stroke-linecap: round; transition: stroke-dasharray .6s ease, stroke .6s; }
.gf-ring .fg.low { stroke: #D03C44; }
.gf-ring .fg.mid { stroke: #E8A13A; }
.gf-ring div { position: absolute; inset: 0; display: flex; align-items: baseline; justify-content: center; padding-top: 38px; }
.gf-ring b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 38px; font-weight: 900; font-variant-numeric: tabular-nums; }
.gf-ring span { font-size: 15px; color: #B9B6C2; }
.gf-hc-list { list-style: none; margin: 0; padding: 0; width: 100%; }
.gf-hc-list li { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 7px 0; border-top: 1px solid #26262C; font-size: 14px; }
.gf-hc-list li:first-child { border-top: 0; }
.gf-hc-list em { font-style: normal; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #1C2B22; color: #7FD39A; white-space: nowrap; transition: background-color .4s, color .4s; }
.gf-hc-list li.bad em { background: #3A1E21; color: #FF8A8E; }

/* Shaky vs solid towers */
.gf-towers { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gf-tower { margin: 0; min-width: 0; border-radius: 26px; padding: 22px; background: #F2F2F3; }
.gf-tower.solid { background: #0E0E10; color: #fff; }
.gf-stage { position: relative; height: 250px; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; overflow: hidden; }
.gf-tw-top { display: flex; flex-direction: column; gap: 6px; align-items: center; transform-origin: 50% 100%; }
.gf-tw-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
.gf-tw-top span, .gf-tw-base span { display: flex; align-items: center; justify-content: center; height: 38px; padding: 0 8px; border-radius: 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 11px; font-weight: 800; white-space: nowrap; }
.gf-tw-top span { background: #fff; border: 1px solid #D9D7DE; color: #111; }
.solid .gf-tw-top span { background: #1F1F24; border-color: #2E2E35; color: #fff; }
.gf-tw-base { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin-top: 6px; width: 100%; }
.gf-tw-base span { flex: 1 1 40%; background: #0E0E10; color: #fff; }
.solid .gf-tw-base span { background: #D03C44; }
.gf-tw-base .weak { background: #B9B6C2; color: #111; }
.gf-tw-base .miss { background: transparent; border: 2px dashed #A9A6B2; color: #6B6874; }
.gf-ground { width: 92%; height: 6px; border-radius: 3px; background: #C9C6D1; margin-top: 6px; }
.solid .gf-ground { background: #3A3A42; }
.shaky .gf-tw-row:first-child { transform: rotate(-4deg) translateX(-10px); }
.shaky .gf-tw-row:nth-child(2) { transform: rotate(2deg) translateX(8px); }
.shaky .gf-tw-top { transform: rotate(-3deg); animation: gfWobble 2.6s ease-in-out infinite; }
@keyframes gfWobble { 0%, 100% { transform: rotate(-3deg); } 50% { transform: rotate(3deg); } }
.gf-drip { position: absolute; top: 56%; left: var(--x); font-style: normal; font-size: 12px; font-weight: 700; color: #C4323A; background: #fff; border: 1px solid #F0C9CB;
  border-radius: 999px; padding: 4px 10px; white-space: nowrap; opacity: 0; transform: translate(-50%, -30px); animation: gfDrip 4.2s var(--d) ease-in infinite; }
@keyframes gfDrip { 0% { opacity: 0; transform: translate(-50%, -30px); } 15%, 70% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, 90px); } }
.gf-rise { position: absolute; right: 8%; top: 8%; font-style: normal; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; font-weight: 900; color: #7FD39A; animation: gfRise 2.4s ease-in-out infinite; }
@keyframes gfRise { 0%, 100% { transform: translateY(6px); opacity: .6; } 50% { transform: translateY(-6px); opacity: 1; } }
/* Solid tower: each channel lights up in turn (an outline that fades in and out: no layout, small repaints). */
.solid .gf-tw-top span { outline: 2px solid rgba(236,86,93,0); outline-offset: 0; animation: gfGlow 5s infinite; }
@keyframes gfGlow { 0%, 20%, 100% { outline-color: rgba(236,86,93,0); } 8% { outline-color: rgba(236,86,93,1); } }
.solid .gf-tw-row:first-child span:nth-child(2) { animation-delay: 1s; }
.solid .gf-tw-row:nth-child(2) span:nth-child(1) { animation-delay: 2s; }
.solid .gf-tw-row:nth-child(2) span:nth-child(2) { animation-delay: 3s; }
.solid .gf-tw-row:nth-child(2) span:nth-child(3) { animation-delay: 4s; }
.gf-tower figcaption { margin-top: 24px; padding-top: 20px; border-top: 1px solid #D9D7DE; }
.solid figcaption { border-color: #2E2E35; }
.gf-tower figcaption b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 24px; font-weight: 900; letter-spacing: -.5px; color: #C4323A; }
.solid figcaption b { color: #7FD39A; }
.gf-tower figcaption span { display: block; margin-top: 6px; font-size: 16px; line-height: 1.55; color: #5A5664; }
.solid figcaption span { color: #C9C6D1; }

/* Six layers: shared stack cards, three across on wide screens */
.gf-stack { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }

/* Connected data trail */
.gf-df { position: relative; background: #fff; border-radius: 26px; padding: 28px 18px; }
.gf-df-track { display: none; position: absolute; z-index: 0; top: 70px; height: 3px; background: repeating-linear-gradient(90deg, #D9D7DE 0 10px, transparent 10px 16px); }
.gf-df-run { position: absolute; inset: 0; transform: translateX(0); transition: transform .9s cubic-bezier(.65,0,.35,1); }
.gf-df-run i { position: absolute; left: 0; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: #EC565D; box-shadow: 0 0 0 6px rgba(236,86,93,.2); }
.gf-df-nodes { position: relative; z-index: 1; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 36px 14px; }
.gf-df-nodes li { display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }
.gf-df-n { display: flex; width: 54px; height: 54px; border-radius: 50%; background: #0E0E10; color: #fff; align-items: center; justify-content: center; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-weight: 800; font-size: 15px; border: 4px solid #fff; box-shadow: 0 0 0 1px #D9D7DE; transition: background-color .4s, transform .4s; }
.gf-df-nodes li.on .gf-df-n { background: #D03C44; transform: scale(1.12); }
.gf-df-nodes h3 { margin: 16px 0 6px; font-size: 21px; font-weight: 900; letter-spacing: -.4px; }
.gf-df-tools { margin: 0; font-size: 13px; line-height: 1.45; color: #5A5664; min-height: 38px; }
.gf-df-data { margin: 12px 0 0; padding: 7px 11px; border-radius: 8px; background: #F2F2F3; font-size: 12px; font-weight: 700; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; transition: background-color .4s, color .4s; }
.gf-df-nodes li.on .gf-df-data { background: #0E0E10; color: #fff; }
.gf-df-out { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 20px; }
.gf-df-out div { background: #0E0E10; color: #fff; border-radius: 20px; padding: 24px 26px; }
.gf-df-out b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 900; letter-spacing: -.3px; }
.gf-df-out span { display: block; margin-top: 6px; font-size: 15px; color: #C9C6D1; }

/* Holistic vs isolation (on the navy credential band) */
.gf-hol-sec .gm-head .gm-lead { color: #D5DBE8; }
.gf-hol { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; margin-bottom: 48px; }
.gf-hol-card { margin: 0; min-width: 0; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); border-radius: 26px; padding: 24px; }
.gf-hol-card.good { background: #fff; color: #111; border-color: #fff; }
.gf-hol-k { margin: 0 0 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C7CFE0; }
.gf-hol-card.good .gf-hol-k { color: #C4323A; }
.gf-hol-card svg { width: 100%; height: auto; display: block; }
.gf-hol-card text { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 11px; font-weight: 800; text-anchor: middle; }
.gf-hol-card .nd circle { fill: #1C3D73; stroke: #5C79A8; stroke-width: 1.5; }
.gf-hol-card .nd text { fill: #fff; }
.gf-hol-card.good .nd circle { fill: #0E0E10; stroke: #0E0E10; }
.gf-hol-card .brk { stroke: #7F93B8; stroke-width: 2; stroke-dasharray: 5 6; fill: none; animation: gfFlicker 2.4s infinite; }
@keyframes gfFlicker { 50% { opacity: .35; } }
.gf-hol-card .x { fill: #FF8A8E; font-size: 18px; }
.gf-hol-card .ok { fill: none; stroke: #EC565D; stroke-width: 2.5; }
.gf-hol-card .ok.thin { stroke: #D9D7DE; stroke-width: 1.5; }
.gf-hol-card .core circle { fill: #D03C44; }
.gf-hol-card .core text { fill: #fff; font-size: 12px; }
.gf-hol-card figcaption { margin-top: 12px; font-size: 16px; font-weight: 600; color: #D5DBE8; }
.gf-hol-card.good figcaption { color: #111; }
.gf-hol-points { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 24px; }

@media (min-width: 541px) {
  .gf-hc-body { grid-template-columns: 120px minmax(0, 1fr); justify-items: stretch; align-items: center; }
  .gf-df-nodes { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 641px) {
  .gf-hc { padding: 24px; border-radius: 26px; }
  .gf-stack { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gf-tower { padding: 36px 36px 30px; border-radius: 28px; }
  .gf-stage { height: 300px; }
  .gf-tw-top span, .gf-tw-base span { height: 46px; padding: 0 16px; font-size: 14px; }
  .gf-tw-row, .gf-tw-base { flex-wrap: nowrap; gap: 6px; }
  .gf-tw-base { width: auto; }
  .gf-tw-base span { flex: none; min-width: 96px; }
  .gf-df { padding: 44px 32px 32px; border-radius: 28px; }
  .gf-hol-card { padding: 30px; }
}
@media (min-width: 761px) {
  .gf-df-out { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1001px) {
  .gf-towers, .gf-hol { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gf-stack { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gf-hol-points { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gf-hol-points li { border-top: 1px solid rgba(255,255,255,.3) !important; }
  /* Data trail: six across, joined by a dotted line, a dot travelling to whichever step is lit. */
  .gf-df-nodes { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .gf-df-track { display: block; left: calc(32px + (100% - 64px) / 12); right: calc(32px + (100% - 64px) / 12); }
  /* (was :has() on the lit node; Chrome didn't restyle it reliably) */
  .gf-df-nodes[data-on="0"] + .gf-df-track .gf-df-run { transform: translateX(0); transition: none; }
  .gf-df-nodes[data-on="1"] + .gf-df-track .gf-df-run { transform: translateX(20%); }
  .gf-df-nodes[data-on="2"] + .gf-df-track .gf-df-run { transform: translateX(40%); }
  .gf-df-nodes[data-on="3"] + .gf-df-track .gf-df-run { transform: translateX(60%); }
  .gf-df-nodes[data-on="4"] + .gf-df-track .gf-df-run { transform: translateX(80%); }
  .gf-df-nodes[data-on="5"] + .gf-df-track .gf-df-run { transform: translateX(100%); }
}
/* Laptops and up: the health check sits beside the copy and follows the screen height so the hero fits. */
@media (min-width: 1024px) {
  .gf-hc { padding: clamp(16px, 2.6vh, 26px); }
  .gf-hc-top { margin-bottom: clamp(8px, 1.8vh, 18px); }
  .gf-hc-body { grid-template-columns: clamp(96px, 17vh, 130px) minmax(0, 1fr); gap: clamp(14px, 2.4vh, 22px); }
  .gf-ring { width: clamp(96px, 17vh, 130px); height: clamp(96px, 17vh, 130px); }
  .gf-ring div { padding-top: clamp(28px, 5.6vh, 42px); }
  .gf-ring b { font-size: clamp(30px, 5.2vh, 40px); }
  .gf-hc-list li { padding: clamp(4px, .85vh, 7px) 0; font-size: clamp(12.5px, 1.9vh, 14px); }
}
@media (prefers-reduced-motion: reduce) {
  .shaky .gf-tw-top, .gf-drip, .gf-rise, .solid .gf-tw-top span, .gf-hol-card .brk { animation: none !important; }
  .gf-drip { opacity: 1; transform: translate(-50%, 0); top: auto; bottom: 66px; }
  .gf-drip:nth-of-type(2) { bottom: 108px; }
}
`;

const Arrow = () => (
  <span className="gm-arr" aria-hidden="true">
    →
  </span>
);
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

/** Hero panel: every check starts broken, then gets fixed one by one while the score climbs; on a loop. */
function HealthCheck() {
  const H = G.check;
  return (
    <aside className="gf-hc" id="check" aria-label={H.label}>
      <div className="gf-hc-top">
        <b>{H.title}</b>
        <span className="gf-tag">{H.tag}</span>
      </div>
      <div className="gf-hc-body">
        <div className="gf-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="bg" cx="60" cy="60" r="52" />
            <circle className="fg" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${H.score * 10} 100`} transform="rotate(-90 60 60)" />
          </svg>
          <div>
            <b className="gf-score">{H.score}</b>
            <span>/10</span>
          </div>
        </div>
        <ul className="gf-hc-list">
          {H.items.map((it) => (
            <li key={it.k} data-ok={it.ok} data-bad={it.bad}>
              <span>{it.k}</span>
              <em>{it.ok}</em>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function GrowthFoundations() {
  const scope = useRef<HTMLDivElement>(null);
  useCycleClass(scope, ".gf-df-nodes", "li", 1300);
  useCycleClass(scope, ".gm-steps", "li", 1700);
  usePauseOffscreen(scope, ".gf-towers, .gf-hol");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        // Health check loop (pauses while the hero is off screen).
        const lis = gsap.utils.toArray<HTMLLIElement>(".gf-hc-list li");
        const score = document.querySelector<HTMLElement>(".gf-score");
        const fg = document.querySelector<SVGCircleElement>(".gf-ring .fg");
        if (lis.length && score && fg) {
          const setScore = (v: number) => {
            score.textContent = String(v);
            fg.setAttribute("stroke-dasharray", `${v * 10} 100`);
            fg.classList.toggle("low", v < 5);
            fg.classList.toggle("mid", v >= 5 && v < 8);
          };
          const breakAll = () => {
            lis.forEach((li) => {
              li.classList.add("bad");
              const em = li.querySelector("em");
              if (em) em.textContent = li.dataset.bad || "";
            });
            setScore(3);
          };
          const fix = (i: number) => {
            const li = lis[i];
            li.classList.remove("bad");
            const em = li.querySelector("em");
            if (em) em.textContent = li.dataset.ok || "";
            setScore(3 + Math.round(((i + 1) * 6) / lis.length));
          };
          const tl = gsap.timeline({
            repeat: -1,
            scrollTrigger: { trigger: ".gf-hc", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
          });
          tl.call(breakAll);
          lis.forEach((_, i) => tl.call(() => fix(i), undefined, 1.2 + i * 0.75));
          tl.to({}, { duration: 4 });
          return () => {
            lis.forEach((_, i) => fix(i));
            setScore(G.check.score);
          };
        }
      });

      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        // System maps: the connected version draws its links in.
        gsap.fromTo(".gf-hol-card.good .ok", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.08, scrollTrigger: once(".gf-hol") });
        gsap.from(".gf-hol-card.good .core", { scale: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(1.8)", delay: 0.6, scrollTrigger: once(".gf-hol") });

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".gf-tower", ".gf-towers", 50);
        rise(".gm-stack-card", ".gf-stack");
        rise(".gf-df", ".gf-df", 40);
        rise(".gf-df-out > div", ".gf-df-out", 24);
        rise(".gf-hol-card", ".gf-hol", 50);
        rise(".gf-hol-points li", ".gf-hol-points", 24);
        rise(".gm-steps li", ".gm-steps");
        rise(".gm-model", ".gm-models", 50);
        rise(".gm-fit-col", ".gm-fit", 40);
        rise(".gm-chips span", ".gm-chips", 16);
      });
      const stopRefresh = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(".gm img"));
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  const T = G.towers;
  const H = G.holistic;
  const nodes = H.nodes;
  return (
    <div ref={scope} className="gm">
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + GF_CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* G1. HERO (shared): copy beside the foundations health check */}
      <ServiceHero data={G.hero} aside={<HealthCheck />} />

      {/* G2. SHAKY VS SOLID */}
      <section className="gm-sec" aria-labelledby="gf-tw-title">
        <div className="gm-wrap">
          <Head id="gf-tw-title" eyebrow={T.eyebrow} title={T.title} lead={T.lead} />
          <div className="gf-towers">
            <figure className="gf-tower shaky">
              <div className="gf-stage" aria-hidden="true">
                <div className="gf-tw-top">
                  {T.top.map((row) => (
                    <div key={row.join()} className="gf-tw-row">
                      {row.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="gf-tw-base">
                  {T.shaky.base.map((b) => (
                    <span key={b.t} className={b.kind}>
                      {b.t}
                    </span>
                  ))}
                </div>
                <div className="gf-ground" />
                {T.shaky.drips.map((d) => (
                  <i key={d.t} className="gf-drip" style={{ ["--x" as string]: d.x, ["--d" as string]: `${d.d}s` }}>
                    {d.t}
                  </i>
                ))}
              </div>
              <figcaption>
                <b>{T.shaky.title}</b>
                <span>{T.shaky.body}</span>
              </figcaption>
            </figure>
            <figure className="gf-tower solid">
              <div className="gf-stage" aria-hidden="true">
                <div className="gf-tw-top">
                  {T.top.map((row) => (
                    <div key={row.join()} className="gf-tw-row">
                      {row.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="gf-tw-base">
                  {T.solid.base.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
                <div className="gf-ground" />
                <i className="gf-rise">↑</i>
              </div>
              <figcaption>
                <b>{T.solid.title}</b>
                <span>{T.solid.body}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* G3. THE ESSENTIALS */}
      <section className="gm-band" aria-labelledby="gf-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="gf-w-title" eyebrow={G.layers.eyebrow} title={G.layers.title} lead={G.layers.lead} />
            <div className="gf-stack">
              {G.layers.items.map((s) => (
                <div key={s.title} className="gm-stack-card">
                  <span className="gm-sn">{s.tag}</span>
                  <h3 className="display">{s.title}</h3>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G4. HOW DATA WORKS TOGETHER */}
      <section className="gm-sec grey" aria-labelledby="gf-df-title">
        <div className="gm-wrap">
          <Head id="gf-df-title" eyebrow={G.data.eyebrow} title={G.data.title} lead={G.data.lead} />
          <div className="gf-df">
            {/* "on" (and data-on on the list) is toggled by useCycleClass, outside React; the dot follows data-on in CSS */}
            <ol className="gf-df-nodes">
              {G.data.nodes.map((n, i) => (
                <li key={n.title}>
                  <span className="gf-df-n">{pad(i)}</span>
                  <h3 className="display">{n.title}</h3>
                  <p className="gf-df-tools">{n.tools}</p>
                  <p className="gf-df-data">{n.data}</p>
                </li>
              ))}
            </ol>
            <div className="gf-df-track" aria-hidden="true">
              <div className="gf-df-run">
                <i />
              </div>
            </div>
          </div>
          <div className="gf-df-out">
            {G.data.outcomes.map((o) => (
              <div key={o.k}>
                <b>{o.k}</b>
                <span>{o.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G5. HOLISTIC, NOT IN ISOLATION */}
      <section className="gm-cred gf-hol-sec" aria-labelledby="gf-hol-title">
        <div className="gm-wrap">
          <Head id="gf-hol-title" light eyebrow={H.eyebrow} title={H.title} lead={H.lead} />
          <div className="gf-hol">
            <figure className="gf-hol-card">
              <p className="gf-hol-k">{H.isolation.k}</p>
              <svg viewBox="0 0 320 230" aria-hidden="true">
                <path className="brk" d="M88 62 L136 58" />
                <path className="brk" d="M196 56 L232 52" />
                <path className="brk" d="M70 90 L74 140" />
                <path className="brk" d="M250 84 L246 136" />
                <path className="brk" d="M104 176 L214 172" />
                <text className="x" x="112" y="56">
                  ×
                </text>
                <text className="x" x="214" y="50">
                  ×
                </text>
                <text className="x" x="60" y="118">
                  ×
                </text>
                <text className="x" x="256" y="114">
                  ×
                </text>
                <text className="x" x="160" y="170">
                  ×
                </text>
                {nodes.map((n) => (
                  <g key={n.t} className="nd">
                    <circle cx={n.x} cy={n.y} r="26" />
                    <text x={n.x} y={n.y + 4}>
                      {n.t}
                    </text>
                  </g>
                ))}
              </svg>
              <figcaption>{H.isolation.caption}</figcaption>
            </figure>
            <figure className="gf-hol-card good">
              <p className="gf-hol-k">{H.together.k}</p>
              <svg viewBox="0 0 320 230" aria-hidden="true">
                {nodes.map((n) => (
                  <path key={n.t} className="ok" pathLength={1} strokeDasharray="1" d={`M160 115 L${n.x} ${n.y}`} />
                ))}
                <path className="ok thin" pathLength={1} strokeDasharray="1" d="M60 62 L166 56 L260 58 L242 166 L78 172 Z" />
                {nodes.map((n) => (
                  <g key={n.t} className="nd">
                    <circle cx={n.x} cy={n.y} r="26" />
                    <text x={n.x} y={n.y + 4}>
                      {n.t}
                    </text>
                  </g>
                ))}
                <g className="core">
                  <circle cx="160" cy="115" r="30" />
                  <text x="160" y="112">
                    One
                  </text>
                  <text x="160" y="126">
                    plan
                  </text>
                </g>
              </svg>
              <figcaption>{H.together.caption}</figcaption>
            </figure>
          </div>
          <ul className="gm-cred-points gf-hol-points">
            {H.points.map((p, i) => (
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

      {/* G6. HOW IT WORKS */}
      <section className="gm-sec" aria-labelledby="gf-h-title">
        <div className="gm-wrap">
          <Head id="gf-h-title" eyebrow={G.steps.eyebrow} title={G.steps.title} lead={G.steps.lead} />
          {/* "on" is toggled by useCycleClass, outside React */}
          <ol className="gm-steps">
            {G.steps.items.map((s) => (
              <li key={s.title} className={"dark" in s && s.dark ? "dark" : undefined}>
                <span className="gm-when">{s.when}</span>
                <span className="gm-stage">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* G7. ENGAGEMENT MODELS */}
      <section className="gm-sec dark" id="models" aria-labelledby="gf-m-title">
        <div className="gm-wrap">
          <Head id="gf-m-title" light eyebrow={G.models.eyebrow} title={G.models.title} lead={G.models.lead} />
          <div className="gm-models">
            {G.models.items.map((m) => (
              <article key={m.name} className={`gm-model${"featured" in m && m.featured ? " featured" : ""}`}>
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
                  {"featured" in m && m.featured ? <Arrow /> : null}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G8. WHO IT'S FOR */}
      <section className="gm-sec" aria-labelledby="gf-f-title">
        <div className="gm-wrap">
          <div className="gm-head" style={{ marginBottom: 36 }}>
            <div>
              <p className="gm-eyebrow">{G.fit.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="gf-f-title">
                  <Title parts={G.fit.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <div className="gm-fit">
            <div className="gm-fit-col yes">
              <h3 className="display">{G.fit.yesTitle}</h3>
              <ul>
                {G.fit.yes.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="gm-fit-col no">
              <h3 className="display">{G.fit.noTitle}</h3>
              <ul>
                {G.fit.no.map((n) => (
                  <li key={n.text}>
                    {n.text}
                    {"link" in n && n.link ? (
                      <Fragment>
                        <a href={n.link.href}>{n.link.label}</a>
                        {n.after}
                      </Fragment>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gm-chips">
            {G.fit.industries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** G10. Where to go next: after the FAQ, before Contact (as in the HTML). */
export function GrowthFoundationsRelated() {
  return (
    <section className="gm gm-sec" aria-labelledby="gf-rel-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 32 }}>
          <h2 className="gm-h2 small display" id="gf-rel-title">
            {G.related.title}
          </h2>
        </div>
        <div className="gm-related">
          {G.related.items.map((r) => (
            <a key={r.title} href={r.href}>
              <span>{r.tag}</span>
              <b>{r.title}</b>
              <em>{r.body}</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
