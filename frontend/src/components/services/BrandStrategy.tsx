"use client";
import { useRef, type ReactNode } from "react";
import { brandStrategy as B } from "@/content/brandStrategy";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import ServiceHero from "./ServiceHero";
import { SERVICE_CSS } from "./serviceStyles";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/**
 * Brand Strategy service page, built from the client's meriity-brand-strategy.html (26 Nov) on the shared
 * service-page system (same look and motion as Growth Marketing and Fractional CMO).
 * Page-specific pieces: the feature banner, the positioning map ("The shift") and the brand system bento.
 */
const BS_CSS = `
/* Feature banner (dark-to-white split, as in the HTML) */
.bs-feature { background: linear-gradient(180deg, #0E0E10 0 55%, #fff 55% 100%); }
.bs-feature-img { position: relative; aspect-ratio: 4 / 3; border-radius: 22px; overflow: hidden; background: #1A1A1E; box-shadow: 0 40px 80px -40px rgba(0,0,0,.5); }
.bs-feature-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 55%; display: block; }
.bs-feature + .gm-sec { padding-top: 72px; }

/* Positioning map */
.bs-map { position: relative; width: 100%; margin: 0; aspect-ratio: 1 / .82; background: #0E0E10; border-radius: 24px; overflow: hidden; color: #fff; isolation: isolate; }
.bs-map::before { content: ""; position: absolute; inset: 0; z-index: -1; opacity: .5;
  background-image: linear-gradient(#1C1C21 1px, transparent 1px), linear-gradient(90deg, #1C1C21 1px, transparent 1px); background-size: 10% 12.2%; }
.bs-map .ax { position: absolute; background: #34343C; }
.bs-map .ax.x { left: 7%; right: 7%; top: 48%; height: 1px; }
.bs-map .ax.y { top: 9%; bottom: 13%; left: 50%; width: 1px; }
.bs-map .lb { position: absolute; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #8F8C99; white-space: nowrap; }
.bs-map .lb.t { top: 3.5%; left: 50%; transform: translateX(-50%); }
.bs-map .lb.b { bottom: 8%; left: 50%; transform: translateX(-50%); }
.bs-map .lb.l { left: 3%; top: 50.5%; }
.bs-map .lb.r { right: 3%; top: 50.5%; }
.bs-map .zone { position: absolute; left: 66%; top: 11%; width: 26%; aspect-ratio: 1; border-radius: 50%; border: 1.5px dashed #EC565D; background: radial-gradient(circle, rgba(236,86,93,.14), transparent 70%); }
.bs-map .zone::after { content: ""; position: absolute; inset: -1.5px; border-radius: 50%; border: 1.5px solid #EC565D; opacity: 0; animation: bsZone 3s ease-out infinite; }
@keyframes bsZone { 0% { transform: scale(1); opacity: .55; } 100% { transform: scale(1.3); opacity: 0; } }
.bs-map .zone em { position: absolute; top: calc(100% + 8px); left: 50%; transform: translateX(-50%); white-space: nowrap; font-style: normal; font-size: 10px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #FF8A8E; }
.bs-map .dot { position: absolute; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: #5A5664; animation: bsDrift 4s ease-in-out infinite; }
.bs-map .dot:nth-of-type(2n) { animation-duration: 5s; animation-delay: -1.2s; }
.bs-map .dot:nth-of-type(3n) { animation-duration: 6s; animation-delay: -2.4s; }
@keyframes bsDrift { 0%, 100% { translate: 0 0; } 50% { translate: 3px -4px; } }
.bs-map svg.trail { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.bs-map svg.trail path { fill: none; stroke: #EC565D; stroke-width: 1.5; stroke-dasharray: 5 6; opacity: .6; }
.bs-map .you { position: absolute; left: 79%; top: 26%; z-index: 2; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: #EC565D; box-shadow: 0 0 0 7px rgba(236,86,93,.22); }
.bs-map .you em { position: absolute; left: 50%; bottom: calc(100% + 10px); transform: translateX(-50%); font-style: normal; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; background: #fff; color: #111; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
.bs-map figcaption { position: absolute; left: 5%; bottom: 3%; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-size: 10px; color: #8F8C99; }
.bs-map .kd, .bs-map .ky { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #5A5664; margin-left: 4px; }
.bs-map .ky { background: #EC565D; }

/* What's included */
.bs-inc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
/* Hover moves use the separate "translate" / "scale" properties, never "transform": GSAP animates "transform" on these
   for the scroll reveals, and a CSS transition on the same property restarted on every frame of the reveal (stutter). */
.bs-inc-card { background: #F2F2F3; border-radius: 24px; padding: 30px 28px; transition: translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.bs-inc-card:hover { translate: 0 -4px; box-shadow: 0 24px 40px -28px rgba(0,0,0,.3); }
.bs-ic { width: 44px; height: 44px; padding: 9px; border-radius: 12px; background: #111; stroke: #FF8A8E; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.bs-inc-card h3 { margin: 20px 0 10px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.7px; }
.bs-inc-card p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }

/* Brand system bento */
.bs-bento { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(120px, 34vw, 170px); gap: 10px; }
.bs-tile { position: relative; margin: 0; border-radius: 18px; overflow: hidden; background: #F2F2F3; isolation: isolate; }
.bs-tile.lg { grid-column: span 2; grid-row: span 2; }
.bs-tile.w { grid-column: span 2; }
.bs-tile > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: scale 1.1s cubic-bezier(.16,1,.3,1); }
.bs-tile:hover > img { scale: 1.05; }
/* Labels: solid instead of a backdrop blur (seven blurred layers over photos were costly while scrolling). */
.bs-tile figcaption { position: absolute; left: 10px; bottom: 10px; z-index: 2; display: flex; flex-direction: column; padding: 7px 12px; border-radius: 12px; background: rgba(255,255,255,.96); color: #111; max-width: calc(100% - 20px); }
.bs-tile figcaption b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; }
.bs-tile figcaption span { display: none; font-size: 12px; color: #5A5664; }
/* Logo tile: an invented sample brand, drawn in CSS */
.bs-logo { background: #14213D; color: #fff; display: flex; align-items: center; justify-content: center; }
.bs-mark { display: flex; align-items: center; gap: 7px; transform: translateY(-14px); max-width: calc(100% - 16px); }
.bs-mark i { position: relative; width: 24px; height: 24px; border-radius: 50%; background: #EC565D; flex: none; }
.bs-mark i::after { content: ""; position: absolute; inset: 6px 6px 6px 12px; background: #14213D; border-radius: 0 50% 50% 0; }
.bs-mark span { display: flex; flex-direction: column; line-height: 1; }
.bs-mark b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 16px; font-weight: 900; letter-spacing: -.5px; }
.bs-mark small { margin-top: 3px; font-size: 7px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; color: #E9DFCF; }
/* Colour tile */
/* Phones: swatches in a 2 × 2 grid (four columns were too narrow); four across from 641px. */
.bs-colour { display: grid; grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(2, 1fr); }
.bs-colour > div { position: relative; display: flex; flex-direction: column; justify-content: flex-start; padding: 8px 8px; font-size: 9px; line-height: 1.3; min-width: 0; overflow: hidden; }
.bs-colour > div b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 11px; font-weight: 800; }
.bs-colour > div span { opacity: .75; font-variant-numeric: tabular-nums; }
.bs-colour .dark { color: #fff; }
/* On phones the label would sit over a swatch; the swatches already say what the tile is. */
.bs-colour figcaption { display: none; }

@media (min-width: 641px) {
  .bs-inc { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bs-feature-img { border-radius: 32px; }
  .bs-map { border-radius: 28px; }
  .bs-map .lb, .bs-map .zone em, .bs-map figcaption { font-size: 12px; }
  .bs-map .lb { letter-spacing: 1.4px; }
  .bs-map .dot { width: 14px; height: 14px; margin: -7px 0 0 -7px; }
  .bs-map .you { width: 24px; height: 24px; margin: -12px 0 0 -12px; box-shadow: 0 0 0 8px rgba(236,86,93,.22); }
  .bs-map .you em { font-size: 14px; bottom: calc(100% + 12px); }
  .bs-bento { gap: 14px; grid-auto-rows: clamp(150px, 22vw, 200px); }
  .bs-tile { border-radius: 22px; }
  .bs-tile figcaption { left: 14px; bottom: 14px; padding: 9px 14px; }
  .bs-tile figcaption b { font-size: 14px; }
  .bs-tile figcaption span { display: block; }
  .bs-colour { grid-template-columns: repeat(4, 1fr); grid-template-rows: none; }
  .bs-colour figcaption { display: flex; }
  .bs-mark { gap: 14px; transform: translateY(-14px); }
  .bs-mark i { width: 46px; height: 46px; }
  .bs-mark i::after { inset: 12px 12px 12px 23px; }
  .bs-mark b { font-size: 28px; }
  .bs-mark small { font-size: 10px; }
  .bs-colour > div { padding: 14px 10px; font-size: 11px; }
  .bs-colour > div b { font-size: 13px; }
}
@media (min-width: 761px) { .bs-feature + .gm-sec { padding-top: 96px; } }
@media (min-width: 901px) {
  .bs-feature-img { aspect-ratio: 21 / 8; }
  .bs-bento { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: clamp(170px, 15vw, 240px); gap: 16px; }
}
@media (min-width: 1001px) { .bs-inc { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
/* Short, wide screens (14" laptops, zoomed browsers): keep the map from towering over its copy. */
/* (was max-height: 78vh + margin-left: auto, which collapsed the figure to zero width) */
@media (min-width: 1001px) and (max-height: 760px) { .bs-map { width: 100%; max-width: calc(80vh / .78); margin-left: auto; aspect-ratio: 1 / .78; } }
@media (prefers-reduced-motion: reduce) {
  .bs-map .zone::after, .bs-map .dot { animation: none; }
  .bs-tile > img { transition: none; }
}
`;

const ICONS: Record<string, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  message: <path d="M4 6h16M4 12h10M4 18h7" />,
  identity: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />,
  doc: <path d="M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};

// The "You" marker travels along this curve: from the crowded corner, up and over to the "Clear choice" zone.
const FROM = { x: 31, y: 69 };
const VIA = { x: 46, y: 26 };
const TO = { x: 79, y: 26 };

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
/** "250+": the number counts up from 0, suffix kept. */
const Count = ({ text }: { text: string }) => {
  const m = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="gm-count" data-value={m[2]}>
        {m[2]}
      </span>
      {m[3]}
    </>
  );
};
const pad = (i: number) => String(i + 1).padStart(2, "0");
const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 < 150;
};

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

// Replaced by useCycleClass (components/motion/perf.ts): the React-state version re-rendered the whole page every tick.
// /** Cycles an index every `ms` (things that light up in turn); stays off with reduced motion. */
// function useCycle(n: number, ms: number) {
//   const [i, setI] = useState(-1);
//   useEffect(() => {
//     if (window.matchMedia(REDUCED).matches) return;
//     const id = window.setInterval(() => setI((k) => (k + 1) % n), ms);
//     return () => window.clearInterval(id);
//   }, [n, ms]);
//   return i;
// }

export default function BrandStrategy() {
  const scope = useRef<HTMLDivElement>(null);
  // const stepOn = useCycle(B.steps.items.length, 1700);
  useCycleClass(scope, ".gm-steps", "li", 1700);
  usePauseOffscreen(scope, ".bs-map");
  const M = B.shift.map;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        // Feature banner opens from an inset frame as it arrives, picture settling inside.
        gsap.from(".bs-feature-img", { clipPath: "inset(10% 5% 10% 5% round 48px)", duration: 1.5, ease: EASE, scrollTrigger: once(".bs-feature", "top 88%") });
        gsap.from(".bs-feature-img img", { scale: 1.12, duration: 1.8, ease: EASE, scrollTrigger: once(".bs-feature", "top 88%") });

        // Positioning map: axes draw, competitors drop in, then "You" travels the curve into the clear-choice zone.
        const you = document.querySelector<HTMLElement>(".bs-map .you");
        const trail = document.querySelector<SVGPathElement>(".bs-map .trail path");
        if (you && trail) {
          const len = trail.getTotalLength();
          gsap.set(trail, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
          // The marker rests at TO (its CSS position); during the move it is offset from there with a transform,
          // so the browser never has to re-lay out the page. (Was: animating left/top every frame.)
          // gsap.set(you, { left: `${FROM.x}%`, top: `${FROM.y}%` });
          const map = you.parentElement as HTMLElement;
          const place = (t: number) => {
            const u = 1 - t;
            const x = u * u * FROM.x + 2 * u * t * VIA.x + t * t * TO.x;
            const y = u * u * FROM.y + 2 * u * t * VIA.y + t * t * TO.y;
            gsap.set(you, { x: ((x - TO.x) / 100) * map.offsetWidth, y: ((y - TO.y) / 100) * map.offsetHeight });
          };
          place(0);
          const p = { t: 0 };
          const tl = gsap.timeline({ scrollTrigger: once(".bs-map", "top 75%") });
          tl.from(".bs-map .ax.x", { scaleX: 0, duration: 0.9, ease: EASE })
            .from(".bs-map .ax.y", { scaleY: 0, duration: 0.9, ease: EASE }, "<")
            .from(".bs-map .lb", { opacity: 0, y: 6, duration: 0.6, stagger: 0.06, ease: EASE }, "-=0.5")
            .from(".bs-map .dot", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2)" }, "-=0.3")
            .from(".bs-map .you", { scale: 0, duration: 0.5, ease: "back.out(2)" }, "-=0.2")
            .from(".bs-map .zone", { scale: 0.6, opacity: 0, duration: 0.8, ease: EASE }, "<")
            .to(p, {
              t: 1,
              duration: 2.2,
              ease: "power3.inOut",
              onUpdate: () => place(p.t),
              // onUpdate: () => { ...you.style.left / you.style.top = curve point... },
            })
            .to(trail, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut" }, "<")
            // Once the trail is drawn, give it back its dashes.
            .set(trail, { strokeDasharray: "5 6", strokeDashoffset: 0 });
        }
        gsap.from(".gm-ana-list li", { x: -24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1, scrollTrigger: once(".gm-ana-list") });

        // Numbers count up when they come into view.
        gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
          const raw = el.dataset.value || "0";
          const end = Number(raw);
          const dec = (raw.split(".")[1] || "").length;
          const o = { v: 0 };
          el.textContent = (0).toFixed(dec);
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: once(el, "top 90%"),
            onUpdate: () => {
              el.textContent = o.v.toFixed(dec);
            },
          });
        });

        // Brand system: tiles rise in one after another, picture settling inside.
        // (Was a clip-path inset reveal: clip-path repaints the whole tile, photo included, on every frame,
        // seven large tiles at once, which is what made this section stutter. Now transform + opacity only,
        // which the GPU handles without repainting.)
        // gsap.from(".bs-tile", { clipPath: "inset(12% 12% 12% 12% round 32px)", opacity: 0, duration: 1.2, ease: EASE, stagger: 0.09, clearProps: "clipPath", scrollTrigger: once(".bs-bento", "top 80%") });
        const bento = gsap.timeline({ scrollTrigger: once(".bs-bento", "top 85%") });
        bento
          .from(".bs-tile", { y: 48, scale: 0.96, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" })
          .from(".bs-tile > img", { scale: 1.14, duration: 1.5, ease: EASE, stagger: 0.07, clearProps: "transform" }, 0)
          .from(".bs-colour > div", { yPercent: 100, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform" }, 0.3)
          .from(".bs-mark", { opacity: 0, scale: 0.85, duration: 1, ease: "back.out(1.6)", clearProps: "transform,opacity" }, 0.25)
          .from(".bs-tile figcaption", { y: 16, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" }, 0.45);

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform", scrollTrigger: once(trigger) });
        rise(".gm-pain", ".gm-pains");
        rise(".bs-inc-card", ".bs-inc");
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-steps li", ".gm-steps");
        rise(".gm-model", ".gm-models", 50);
        rise(".gm-cmp-wrap", ".gm-cmp-wrap", 40);
        rise(".gm-case, .gm-quote", ".gm-proof", 40);
        rise(".gm-fit-col", ".gm-fit", 40);
        rise(".gm-chips span", ".gm-chips", 16);
        gsap.from(".gm-cred-photo", { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.4, ease: EASE, scrollTrigger: once(".gm-cred-photo") });

        return () =>
          gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
      });
      // const refresh = () => ScrollTrigger.refresh();
      // gsap.utils.toArray<HTMLImageElement>(".gm img").forEach((im) => !im.complete && im.addEventListener("load", refresh, { once: true }));
      const stopRefresh = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(".gm img"));
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="gm">
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + BS_CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* S1. HERO (shared): copy beside the photo panel, "At a glance" strip underneath */}
      <ServiceHero data={B.hero} />

      {/* S1b. FEATURE IMAGE */}
      <div className="bs-feature">
        <div className="gm-wrap">
          <div className="bs-feature-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={B.feature.image} alt={B.feature.alt} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      {/* S2. THE PROBLEM */}
      <section className="gm-sec" aria-labelledby="bs-p-title">
        <div className="gm-wrap">
          <Head id="bs-p-title" eyebrow={B.problem.eyebrow} title={B.problem.title} lead={B.problem.lead} />
          <div className="gm-pains">
            {B.problem.items.map((p, i) => (
              <div key={p.title} className="gm-pain">
                <span className="gm-pn">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S2b. THE SHIFT: positioning map */}
      <section className="gm-sec" style={{ paddingTop: 0 }} aria-labelledby="bs-pm-title">
        <div className="gm-wrap gm-ana">
          <div>
            <p className="gm-eyebrow">{B.shift.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="bs-pm-title">
                <Title parts={B.shift.title} />
              </span>
            </BlurReveal>
            <p className="gm-lead" style={{ marginTop: 20 }}>
              {B.shift.lead}
            </p>
            <ul className="gm-ana-list">
              {B.shift.points.map((p) => (
                <li key={p.k}>
                  <b>{p.k}</b>
                  <span>{p.v}</span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="bs-map" aria-label={M.label}>
            <span className="ax x" style={{ transformOrigin: "left center" }} />
            <span className="ax y" style={{ transformOrigin: "center bottom" }} />
            <span className="lb t">{M.axes.top}</span>
            <span className="lb b">{M.axes.bottom}</span>
            <span className="lb l">{M.axes.left}</span>
            <span className="lb r">{M.axes.right}</span>
            <span className="zone">
              <em>{M.zone}</em>
            </span>
            <svg className="trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M${FROM.x} ${FROM.y} Q${VIA.x} ${VIA.y} ${TO.x} ${TO.y}`} vectorEffect="non-scaling-stroke" />
            </svg>
            {M.dots.map(([x, y]) => (
              <i key={`${x}-${y}`} className="dot" style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
            <i className="you">
              <em>{M.you}</em>
            </i>
            <figcaption>
              Illustration · <span className="kd" />
              {M.legend.them} <span className="ky" />
              {M.legend.us}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* S3. WHAT'S INCLUDED */}
      <section className="gm-band" aria-labelledby="bs-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="bs-w-title" eyebrow={B.included.eyebrow} title={B.included.title} lead={B.included.lead} />
            <div className="bs-inc">
              {B.included.items.map((c) => (
                <div key={c.title} className="bs-inc-card">
                  <svg className="bs-ic" viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[c.icon]}
                  </svg>
                  <h3 className="display">{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S3a. THE BRAND SYSTEM */}
      <section className="gm-sec" aria-labelledby="bs-bs-title">
        <div className="gm-wrap">
          <Head id="bs-bs-title" eyebrow={B.system.eyebrow} title={B.system.title} lead={B.system.lead} />
          <div className="bs-bento">
            {B.system.tiles.map((t) => (
              <figure key={t.label} className={`bs-tile${t.size ? ` ${t.size}` : ""}${t.kind === "logo" ? " bs-logo" : ""}${t.kind === "colour" ? " bs-colour" : ""}`}>
                {t.kind === "photo" && t.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.image} alt={t.alt || ""} loading="lazy" decoding="async" style={{ objectPosition: t.pos }} />
                ) : null}
                {t.kind === "logo" ? (
                  <div className="bs-mark" aria-hidden="true">
                    <i />
                    <span>
                      <b>{t.sample}</b>
                      <small>{t.sampleSub}</small>
                    </span>
                  </div>
                ) : null}
                {t.kind === "colour" && t.swatches
                  ? t.swatches.map((s) => (
                      <div key={s.hex} className={isDark(s.hex) ? "dark" : undefined} style={{ background: s.hex }}>
                        <b>{s.name}</b>
                        <span>{s.hex}</span>
                      </div>
                    ))
                  : null}
                <figcaption>
                  <b>{t.label}</b>
                  <span>{t.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* S3b. CREDENTIAL */}
      <section className="gm-cred" aria-labelledby="bs-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {B.cred.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {B.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="bs-cr-title">
                <Title parts={B.cred.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{B.cred.lead}</p>
            <div className="gm-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={B.cred.image} alt={B.cred.imageAlt} loading="lazy" decoding="async" />
            </div>
          </div>
          <ul className="gm-cred-points">
            {B.cred.points.map((p, i) => (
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

      {/* S4. HOW IT WORKS */}
      <section className="gm-sec grey" aria-labelledby="bs-h-title">
        <div className="gm-wrap">
          <Head id="bs-h-title" eyebrow={B.steps.eyebrow} title={B.steps.title} lead={B.steps.lead} />
          <ol className="gm-steps">
            {/* "on" is now toggled by useCycleClass, outside React (was: stepOn === i ? " on" : "") */}
            {B.steps.items.map((s) => (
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

      {/* S5. ENGAGEMENT MODELS */}
      <section className="gm-sec dark" id="models" aria-labelledby="bs-m-title">
        <div className="gm-wrap">
          <Head id="bs-m-title" light eyebrow={B.models.eyebrow} title={B.models.title} lead={B.models.lead} />
          <div className="gm-models">
            {B.models.items.map((m) => (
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

      {/* S6. COMPARISON */}
      <section className="gm-sec" aria-labelledby="bs-c-title">
        <div className="gm-wrap">
          <Head id="bs-c-title" eyebrow={B.compare.eyebrow} title={B.compare.title} lead={B.compare.lead} />
          <div className="gm-cmp-wrap">
            <table className="gm-cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="gm-sr">Criteria</span>
                  </th>
                  {B.compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={i === 2 ? "us" : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {B.compare.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                    <td>{r[2]}</td>
                    <td className="us">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* S7. PROOF */}
      <section className="gm-sec dark" aria-labelledby="bs-r-title">
        <div className="gm-wrap gm-proof">
          <div>
            <p className="gm-eyebrow light">{B.proof.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="bs-r-title">
                <Title parts={B.proof.title} />
              </span>
            </BlurReveal>
            <div className="gm-case">
              <div className="gm-case-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={B.proof.case.image} alt={B.proof.case.imageAlt} loading="lazy" />
              </div>
              <div>
                <p className="gm-tag">{B.proof.case.tag}</p>
                <h3 className="display">{B.proof.case.name}</h3>
                <p className="gm-big">
                  <Count text={B.proof.case.stat} />
                </p>
                <p className="gm-stat-l">{B.proof.case.body}</p>
                <a href={B.proof.case.href} target="_blank" rel="noopener noreferrer">
                  Read the case study ↗
                </a>
              </div>
            </div>
          </div>
          <figure className="gm-quote">
            <span className="gm-qmark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              {B.proof.quote.before}
              <mark>{B.proof.quote.highlight}</mark>
              {B.proof.quote.after}
            </blockquote>
            <figcaption>
              <span className="gm-face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={B.proof.quote.photo} alt="" loading="lazy" />
              </span>
              <div>
                <b>{B.proof.quote.name}</b>
                <span>{B.proof.quote.role}</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* S8. WHO IT'S FOR */}
      <section className="gm-sec" aria-labelledby="bs-f-title">
        <div className="gm-wrap">
          <div className="gm-head" style={{ marginBottom: 36 }}>
            <div>
              <p className="gm-eyebrow">{B.fit.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="bs-f-title">
                  <Title parts={B.fit.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <div className="gm-fit">
            <div className="gm-fit-col yes">
              <h3 className="display">{B.fit.yesTitle}</h3>
              <ul>
                {B.fit.yes.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="gm-fit-col no">
              <h3 className="display">{B.fit.noTitle}</h3>
              <ul>
                {B.fit.no.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gm-chips">
            {B.fit.industries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** S10. Related services: after the FAQ, before Contact (as in the HTML). */
export function BrandStrategyRelated() {
  return (
    <section className="gm gm-sec" aria-labelledby="bs-rel-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 32 }}>
          <h2 className="gm-h2 small display" id="bs-rel-title">
            {B.related.title}
          </h2>
        </div>
        <div className="gm-related">
          {B.related.items.map((r) => (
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
