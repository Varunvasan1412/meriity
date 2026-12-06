"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, Head, Count, pad, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { CaseStudy, caseIndex as CaseIndexCopy } from "@/content/caseStudies";

/**
 * /case-studies (27 Nov): "The results wall".
 * Hero: the headline result of every case as a wall of big numbers (hover one: that client's site or photo shows
 * through) · filter by service · each case as a wide panel (image that zooms gently on hover, before → after figures,
 * services, the client's words) · what every case has in common · the people behind the numbers · what's next.
 */
const CSS = `
/* Hero */
.ci-hero { position: relative; overflow: hidden; color: #fff; padding: 120px 0 40px; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center;
  background: radial-gradient(80% 70% at 92% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; }
.ci-crumbs { display: flex; gap: 10px; margin-bottom: 22px; font-size: 14px; color: #9E9AAA; }
.ci-crumbs a { color: #D6D3E0; text-decoration: none; }
.ci-top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: end; }
.ci .ci-h1 { margin: 0; font-size: clamp(2.6rem, 6.6vw, 6.2rem); line-height: .93; font-weight: 900; letter-spacing: -.05em; }
.ci-h1 .red { color: #EC565D; }
.ci-intro { margin: 0; max-width: 46ch; font-size: 19px; line-height: 1.6; color: #C9C6D1; }
.ci-wall { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 44px; }
.ci-tile { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; min-height: 170px; padding: 20px; border-radius: 22px;
  overflow: hidden; background: #17171B; border: 1px solid #2A2A30; color: #fff; text-decoration: none; }
.ci-tile img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; opacity: 0; transform: scale(1.08);
  transition: opacity .7s cubic-bezier(.16,1,.3,1), transform 1.2s cubic-bezier(.16,1,.3,1); }
.ci-tile::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(14,14,16,.35), rgba(14,14,16,.92)); opacity: 0; transition: opacity .7s; }
.ci-tile .k { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.ci-tile .k i { font-style: normal; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: rgba(255,255,255,.08); color: #fff; font-size: 15px;
  transition: background-color .4s, transform .6s cubic-bezier(.16,1,.3,1); }
.ci-tile b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(52px, 6.4vw, 104px); line-height: .85; font-weight: 900; letter-spacing: -.055em; color: #EC565D; }
.ci-tile span.l { display: block; margin-top: 8px; font-size: 14.5px; color: #D6D3E0; }
.ci-tile span.c { display: block; margin-top: 2px; font-size: 14px; font-weight: 700; color: #fff; }
@media (hover: hover) {
  .ci-tile:hover img { opacity: .55; transform: none; }
  .ci-tile:hover::before { opacity: 1; }
  .ci-tile:hover .k i { background: #D03C44; transform: rotate(-45deg); }
}
@media (min-width: 1001px) {
  .ci-top { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 64px; }
  .ci-wall { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  .ci-tile { min-height: clamp(200px, 30vh, 300px); padding: 24px; }
}
@media (min-width: 1001px) and (max-height: 820px) { .ci-hero { padding-top: 100px; } .ci-wall { margin-top: 28px; } .ci .ci-h1 { font-size: clamp(2.6rem, 5.4vw, 5rem); } }


/* Hero client index: big names; hover one and its site / photo follows the cursor. */
.ci-rows { list-style: none; margin: 40px 0 0; padding: 0; border-top: 1px solid rgba(255,255,255,.16); }
.ci-row { position: relative; display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 4px 18px; align-items: center; padding: 18px 4px; border-bottom: 1px solid rgba(255,255,255,.12);
  color: #fff; text-decoration: none; transition: opacity .5s; }
.ci-row .n { font-size: 13px; font-weight: 800; color: #5A5664; transition: color .4s; }
.ci-row b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(30px, 4.6vw, 68px); line-height: 1; font-weight: 900; letter-spacing: -.045em;
  transition: transform .7s cubic-bezier(.16,1,.3,1), color .4s; }
.ci-row small { grid-column: 2; font-size: 14px; color: #8F8C99; }
.ci-row .r { grid-row: span 2; display: flex; align-items: center; gap: 16px; text-align: right; }
.ci-row .r span { font-size: 14px; color: #C9C6D1; }
.ci-row .r span strong { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; line-height: 1; font-weight: 900; color: #FF8A8E; letter-spacing: -.03em; }
.ci-row .r i { font-style: normal; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.25); font-size: 18px;
  transition: background-color .4s, border-color .4s, transform .6s cubic-bezier(.16,1,.3,1); }
.ci-rows:hover .ci-row { opacity: .35; }
.ci-rows:hover .ci-row:hover, .ci-row:focus-visible { opacity: 1; }
.ci-row:hover b, .ci-row:focus-visible b { transform: translateX(14px); color: #FF8A8E; }
.ci-row:hover .n { color: #FF8A8E; }
.ci-row:hover .r i, .ci-row:focus-visible .r i { background: #D03C44; border-color: #D03C44; transform: rotate(-45deg); }
/* First preview (snapped to the cursor, plain fade) replaced 27 Nov.
.ci-pv { position: absolute; left: 0; top: 0; z-index: 5; width: 340px; aspect-ratio: 16 / 10; border-radius: 18px; overflow: hidden; pointer-events: none; opacity: 0; scale: .7;
  box-shadow: 0 40px 80px -30px rgba(0,0,0,.8); transition: opacity .4s, scale .5s cubic-bezier(.16,1,.3,1); }
.ci-pv.on { opacity: 1; scale: 1; }
.ci-pv img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; opacity: 0; transition: opacity .4s; }
.ci-pv img.on { opacity: 1; }
*/
/* Preview (refined 27 Nov): it trails the cursor with easing (never snaps), tilts a little with the speed of the
   mouse, flips to the left near the right edge, and each new case wipes up over the last one. */
.ci-pv { position: absolute; left: 0; top: 0; z-index: 5; width: 360px; pointer-events: none; will-change: transform; }
.ci-pv-in { position: relative; aspect-ratio: 16 / 10; border-radius: 18px; overflow: hidden; background: #17171B; opacity: 0; scale: .55;
  box-shadow: 0 40px 80px -30px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,.08);
  transition: opacity .45s cubic-bezier(.16,1,.3,1), scale .7s cubic-bezier(.16,1,.3,1); }
.ci-pv.on .ci-pv-in { opacity: 1; scale: 1; }
.ci-pv img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; z-index: 1; clip-path: inset(100% 0 0 0); transform: scale(1.18);
  transition: clip-path .75s cubic-bezier(.76,0,.24,1) .55s, transform 1s cubic-bezier(.16,1,.3,1) .55s; }
.ci-pv img.on { z-index: 2; clip-path: inset(0 0 0 0); transform: none; transition-delay: 0s, 0s; }
.ci-pv-tag { position: absolute; left: 14px; bottom: 14px; z-index: 3; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px;
  background: #D03C44; color: #fff; font-size: 13px; font-weight: 800; letter-spacing: .02em; box-shadow: 0 10px 24px -10px rgba(208,60,68,.8);
  translate: 0 12px; opacity: 0; transition: translate .5s cubic-bezier(.16,1,.3,1) .15s, opacity .4s .15s; }
.ci-pv.on .ci-pv-tag { translate: 0 0; opacity: 1; }
@media (max-width: 760px) { .ci-row .r span { display: none; } .ci-pv { display: none; } }
@media (hover: none) { .ci-pv { display: none; } }
@media (min-width: 1001px) and (max-height: 820px) { .ci-rows { margin-top: 22px; } .ci-row { padding: 8px 4px; } .ci-row b { font-size: clamp(28px, 3.1vw, 42px); } .ci-row small { font-size: 13px; } .ci-row .r i { width: 40px; height: 40px; } .ci-row .r span strong { font-size: 22px; } }

/* Filter */
.ci-filter { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 36px; }
.ci-filter > span { margin-right: 8px; font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.ci-filter button { all: unset; box-sizing: border-box; cursor: pointer; padding: 10px 18px; border-radius: 999px; border: 1.5px solid #DEDCE3; font-size: 14.5px; font-weight: 700; color: #111;
  transition: background-color .3s, color .3s, border-color .3s; }
.ci-filter button:hover { border-color: #111; }
.ci-filter button[aria-pressed="true"] { background: #0E0E10; border-color: #0E0E10; color: #fff; }
.ci-filter button:focus-visible { outline: 2px solid #EC565D; outline-offset: 2px; }
.ci-count { margin-left: auto; font-size: 14px; color: #5A5664; }

/* Case panels */
.ci-list { display: grid; gap: 20px; }
.ci-case { display: grid; grid-template-columns: minmax(0, 1fr); border-radius: 28px; overflow: hidden; background: #F2F2F3; color: #111; text-decoration: none;
  animation: ci-in .7s cubic-bezier(.16,1,.3,1); }
@keyframes ci-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.ci-img { position: relative; min-height: 260px; overflow: hidden; background: #17171B; }
.ci-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block;
  transition: scale 1.2s cubic-bezier(.16,1,.3,1); }
.ci-img.photo img { object-position: 50% 50%; }
/* 1 Dec (testers): website screenshots (VK Lawyers and the others) were cropped by "cover". Now the whole screenshot shows:
   on phones the panel takes the screenshot's own 16:10 shape; on desktop it sits inside the panel, framed. */
.ci-img:not(.photo) { min-height: 0; aspect-ratio: 16 / 10; }
.ci-img .st { position: absolute; left: 18px; bottom: 18px; padding: 14px 18px; border-radius: 18px; background: rgba(14,14,16,.82); color: #fff; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.ci-img .st b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #FF8A8E; }
.ci-img .st span { font-size: 13px; color: #D6D3E0; }
.ci-body { display: flex; flex-direction: column; gap: 16px; padding: 30px 26px; }
.ci-meta { display: flex; flex-wrap: wrap; gap: 8px 16px; font-size: 12.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ci-meta span + span { color: #8F8C99; }
.ci-body h2 { margin: 0; font-size: clamp(34px, 4vw, 58px); line-height: .95; font-weight: 900; letter-spacing: -.045em; }
.ci-body h2 small { display: block; margin-top: 8px; font-family: Inter, system-ui, sans-serif; font-size: 17px; font-weight: 600; letter-spacing: 0; color: #5A5664; }
.ci-figs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.ci-figs div { padding: 16px; border-radius: 16px; background: #fff; }
.ci-figs small { display: block; font-size: 12.5px; color: #5A5664; }
.ci-figs p { margin: 6px 0 0; display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.ci-figs s { font-weight: 800; color: #8F8C99; text-decoration-color: #EC565D; }
.ci-figs b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 28px; line-height: 1; font-weight: 900; letter-spacing: -.03em; color: #C4323A; }
.ci-svc { display: flex; flex-wrap: wrap; gap: 6px; }
.ci-svc span { padding: 6px 12px; border-radius: 999px; background: #fff; font-size: 13px; font-weight: 700; }
.ci-q { margin: 0; padding-left: 16px; border-left: 3px solid #EC565D; font-size: 16px; line-height: 1.5; color: #5A5664; }
.ci-q b { color: #111; }
.ci-go { margin-top: auto; display: inline-flex; align-items: center; gap: 12px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; }
.ci-go i { font-style: normal; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: #D03C44; color: #fff; transition: transform .6s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .ci-case:hover .ci-img img { scale: 1.05; } .ci-case:hover .ci-go i { transform: rotate(-45deg); } }
@media (max-width: 1000px) {
  /* phones/tablets: the figure sits under the screenshot, not over it */
  .ci-img:not(.photo) { overflow: visible; aspect-ratio: auto; }
  .ci-img:not(.photo) img { position: static; height: auto; aspect-ratio: 16 / 10; }
  .ci-img:not(.photo) .st { position: static; display: flex; align-items: baseline; gap: 10px; margin: 0; padding: 14px 18px; border-radius: 0; background: #17171B; }
  .ci-img:not(.photo) .st b { font-size: 30px; }
}
@media (min-width: 1001px) {
  .ci-img:not(.photo) { aspect-ratio: auto; }
  .ci-img:not(.photo) img { inset: 28px 28px 96px; width: calc(100% - 56px); height: calc(100% - 124px); object-fit: contain; object-position: 50% 0; }
  .ci-case { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); min-height: 520px; }
  .ci-case:nth-child(even) .ci-img { order: 2; }
  .ci-body { padding: 44px 44px 40px; }
}
/* Deck: on desktop each case sticks under the header and the next one slides over it. */
@media (min-width: 1001px) {
  .ci-list.deck { display: block; }
  .ci-list.deck .ci-case { position: sticky; top: calc(96px + var(--i) * 16px); margin-bottom: 28px; min-height: clamp(440px, 72vh, 520px);
    box-shadow: 0 -30px 60px -40px rgba(14,14,16,.45); }
  .ci-list.deck .ci-case:nth-child(odd) { background: #F2F2F3; }
  .ci-list.deck .ci-case:nth-child(even) { background: #0E0E10; color: #fff; }
  .ci-list.deck .ci-case:nth-child(even) .ci-body h2 small, .ci-list.deck .ci-case:nth-child(even) .ci-q { color: #C9C6D1; }
  .ci-list.deck .ci-case:nth-child(even) .ci-q b { color: #fff; }
  .ci-list.deck .ci-case:nth-child(even) .ci-figs div, .ci-list.deck .ci-case:nth-child(even) .ci-svc span { background: #17171B; color: #fff; }
  .ci-list.deck .ci-case:nth-child(even) .ci-figs small { color: #B9B6C2; }
  .ci-list.deck .ci-case:nth-child(even) .ci-figs b { color: #FF8A8E; }
  .ci-list.deck .ci-case:nth-child(even) .ci-meta { color: #FF8A8E; }
}
@media (min-width: 1001px) and (max-height: 700px) { .ci-list.deck .ci-case { top: calc(84px + var(--i) * 10px); } .ci-body { padding: 30px 36px; gap: 12px; } .ci-q { display: none; } }

/* Ticker of every result */
.ci-tick { overflow: hidden; background: #D03C44; color: #fff; padding: 16px 0; }
.ci-tick-in { display: flex; width: max-content; animation: ci-tk 40s linear infinite; }
.ci-tick span { display: inline-flex; align-items: center; gap: 12px; padding: 0 26px; white-space: nowrap; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 800; }
.ci-tick span i { font-style: normal; opacity: .6; }
@keyframes ci-tk { to { transform: translateX(-50%); } }
.ci-empty { padding: 40px; border-radius: 22px; background: #F2F2F3; font-size: 17px; }

/* Common discipline */
.ci-disc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; border-radius: 26px; overflow: hidden; background: #2A2A30; }
.ci-disc div { padding: 32px 28px; background: #141417; }
.ci-disc b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #FF8A8E; }
.ci-disc h3 { margin: 18px 0 10px; font-size: 28px; line-height: 1.05; font-weight: 900; letter-spacing: -.03em; }
.ci-disc p { margin: 0; font-size: 16.5px; line-height: 1.55; color: #C9C6D1; }
@media (min-width: 900px) { .ci-disc { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Voices */
.ci-voices { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ci-voice { display: flex; flex-direction: column; gap: 18px; padding: 28px 26px; border-radius: 24px; background: #fff; border: 1px solid #E6E4EA; color: #111; text-decoration: none; }
.ci-voice .qm { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 72px; line-height: .5; font-weight: 900; color: #EC565D; height: 28px; }
.ci-voice blockquote { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; line-height: 1.35; font-weight: 600; letter-spacing: -.01em; }
.ci-voice figcaption { margin-top: auto; display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid #E6E4EA; }
.ci-voice img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; background: #E6E4EA; }
.ci-voice figcaption b { display: block; font-size: 15.5px; }
.ci-voice figcaption span { font-size: 13.5px; color: #5A5664; }
.ci-voice em { margin-left: auto; font-style: normal; font-size: 13.5px; font-weight: 700; color: #C4323A; white-space: nowrap; }
@media (min-width: 761px) { .ci-voices { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* Next up */
.ci-next { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; align-items: center; padding: 36px 30px; border-radius: 28px; background: #D03C44; color: #fff; }
.ci-next .b { align-self: start; justify-self: start; padding: 6px 12px; border-radius: 999px; background: #0E0E10; font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.ci-next h3 { margin: 0; font-size: clamp(28px, 3vw, 42px); line-height: 1; font-weight: 900; letter-spacing: -.035em; }
.ci-next p { margin: 6px 0 0; font-size: 17px; color: #FFE3E4; }
.ci-next a { justify-self: start; display: inline-flex; align-items: center; gap: 10px; min-height: 54px; padding: 0 24px; border-radius: 10px; background: #0E0E10; color: #fff;
  font-weight: 700; text-decoration: none; transition: background-color .3s; }
.ci-next a:hover { background: #26262C; }
@media (min-width: 1001px) { .ci-next { grid-template-columns: auto minmax(0, 1fr) auto; gap: 32px; padding: 40px 48px; } }
`;

type Copy = typeof CaseIndexCopy;

export default function CaseStudiesIndex({ cases, copy }: { cases: CaseStudy[]; copy: Copy }) {
  const scope = useScope();
  const [svc, setSvc] = useState("All");
  const [pv, setPv] = useState(-1);
  const pvRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Preview follows the cursor with easing and a slight tilt from the mouse's speed.
  useEffect(() => {
    const hero = heroRef.current;
    const el = pvRef.current;
    const inner = el?.firstElementChild as HTMLElement | null;
    if (!hero || !el || !inner || window.matchMedia("(hover: none)").matches) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const xTo = gsap.quickTo(el, "x", { duration: calm ? 0.01 : 0.75, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: calm ? 0.01 : 0.75, ease: "power3" });
    const rTo = gsap.quickTo(inner, "rotation", { duration: 0.6, ease: "power3" });
    let lastX = 0;
    let settle: number | undefined;
    const move = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const cx = e.clientX - r.left;
      // Sit to the right of the cursor; flip to the left near the right edge.
      const x = cx + 40 + w > r.width - 16 ? cx - 40 - w : cx + 40;
      const y = e.clientY - r.top - h / 2;
      if (!el.classList.contains("on")) gsap.set(el, { x, y }); // appear where the cursor is, never fly in
      xTo(x);
      yTo(y);
      if (!calm) {
        rTo(gsap.utils.clamp(-9, 9, (e.clientX - lastX) * 0.5));
        window.clearTimeout(settle);
        settle = window.setTimeout(() => rTo(0), 140);
      }
      lastX = e.clientX;
    };
    hero.addEventListener("mousemove", move);
    return () => {
      hero.removeEventListener("mousemove", move);
      window.clearTimeout(settle);
    };
  }, []);
  const ORDER = ["SEO", "Content", "Social", "Paid media", "Website", "Brand"];
  const services = useMemo(() => ["All", ...ORDER.filter((s) => cases.some((c) => c.filters.includes(s)))], [cases]);
  const shown = svc === "All" ? cases : cases.filter((c) => c.filters.includes(svc));

  useV2Motion(scope, (once) => {
    gsap.from(".ci-crumbs, .ci-hero .gm-eyebrow, .ci-intro", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
    gsap.from(".ci-row", { y: 50, opacity: 0, duration: 1.2, ease: EASE, stagger: 0.09, delay: 0.5, clearProps: "transform,opacity" });
    gsap.from(".ci-voice", { y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".ci-voices") });
  });

  return (
    <Shell scope={scope} css={CSS} cls="ci">
      {/* HERO: the results wall */}
      <header className="ci-hero" aria-labelledby="ci-title" ref={heroRef}>
        <div className="gm-wrap">
          <nav className="ci-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Case studies</span>
          </nav>
          <p className="gm-eyebrow light">{copy.kicker}</p>
          <div className="ci-top">
            <BlurReveal as="h1" className="ci-h1 display" immediate>
              <span id="ci-title">
                {copy.title[0]} <span className="red">{copy.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="ci-intro">{copy.intro}</p>
          </div>
          {/* Results wall (big-number tiles): replaced 27 Nov by the client index below.
          <div className="ci-wall">
            {cases.map((c) => (
              <Link key={c.slug} href={`/case-studies/${c.slug}`} className="ci-tile">
                {/ * eslint-disable-next-line @next/next/no-img-element * /}
                <img src={c.hero.image} alt="" />
                <span className="k">
                  {c.sector}
                  <i aria-hidden="true">→</i>
                </span>
                <div>
                  <b>
                    <Count text={c.headline.v} />
                  </b>
                  <span className="l">{c.headline.k}</span>
                  <span className="c">{c.client}</span>
                </div>
              </Link>
            ))}
          </div>
          */}
          <ol className="ci-rows" onMouseLeave={() => setPv(-1)}>
            {cases.map((c, i) => (
              <li key={c.slug}>
                <Link href={`/case-studies/${c.slug}`} className="ci-row" onMouseEnter={() => setPv(i)}>
                  <span className="n">{pad(i)}</span>
                  <b>{c.client}</b>
                  <small>
                    {c.sector} · {c.location} · {c.services.slice(0, 3).join(", ")}
                  </small>
                  <span className="r">
                    <span>
                      <strong>{c.headline.v}</strong>
                      {c.headline.k}
                    </span>
                    <i aria-hidden="true">→</i>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className={`ci-pv${pv >= 0 ? " on" : ""}`} ref={pvRef} aria-hidden="true">
            <div className="ci-pv-in">
              {cases.map((c, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={c.slug} src={c.hero.image} alt="" className={pv === i ? "on" : undefined} />
              ))}
              <span className="ci-pv-tag">View case →</span>
            </div>
          </div>
        </div>
      </header>

      {/* Removed 27 Nov (client feedback): the results ticker. Kept for reference.
      {/ * TICKER * /}
      <div className="ci-tick" aria-hidden="true">
        <div className="ci-tick-in v2-loop">
          {[0, 1].map((r) => (
            <div key={r} style={{ display: "flex" }}>
              {cases.flatMap((c) =>
                c.results.metrics.map((m) => (
                  <span key={`${r}${c.slug}${m.k}`}>
                    {c.client} <i>·</i> {m.k.toLowerCase()} {m.before ? `${m.before} → ` : ""}
                    {m.after} <i>●</i>
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>

      */}
      {/* THE CASES */}
      <section className="gm-sec" id="cases" aria-labelledby="ci-cases-title">
        <div className="gm-wrap">
          <Head id="ci-cases-title" eyebrow="The work" title={["Four businesses.", "Four different problems."]} lead="Choose a service to see where we used it, or read each story from problem to result." />
          <div className="ci-filter" role="group" aria-label={copy.filterLabel}>
            <span>{copy.filterLabel}</span>
            {services.map((s) => (
              <button key={s} type="button" aria-pressed={svc === s} onClick={() => setSvc(s)}>
                {s}
              </button>
            ))}
            <span className="ci-count" aria-live="polite">
              {shown.length} {shown.length === 1 ? "case" : "cases"}
            </span>
          </div>
          {/* Stacked "deck" removed 27 Nov (client feedback): was className={`ci-list${shown.length > 1 ? " deck" : ""}`} */}
          <div className="ci-list">
            {shown.map((c, n) => {
              const figs = c.results.metrics.filter((m) => m.before).slice(0, 2);
              const list = figs.length ? figs : c.results.metrics.slice(0, 2);
              return (
                <Link key={`${svc}-${c.slug}`} href={`/case-studies/${c.slug}`} className="ci-case" style={{ ["--i" as string]: n }}>
                  <div className={`ci-img${c.hero.imageKind === "photo" ? " photo" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.hero.image} alt={c.hero.imageAlt} loading="lazy" />
                    <div className="st">
                      <b>{c.headline.v}</b>
                      <span>{c.headline.k}</span>
                    </div>
                  </div>
                  <div className="ci-body">
                    <div className="ci-meta">
                      <span>{c.sector}</span>
                      <span>
                        {c.location} · {c.year}
                      </span>
                    </div>
                    <h2 className="display">
                      {c.client}
                      <small>{c.title}</small>
                    </h2>
                    <div className="ci-figs">
                      {list.map((m) => (
                        <div key={m.k}>
                          <small>{m.k}</small>
                          <p>
                            {m.before ? <s>{m.before}</s> : null}
                            {m.before ? <span aria-hidden="true">→</span> : null}
                            <b>{m.after}</b>
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="ci-svc">
                      {c.services.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <p className="ci-q">
                      &ldquo;<b>{c.quote.highlight}</b>&rdquo; {c.quote.name}
                    </p>
                    <span className="ci-go">
                      Read the case study
                      <i aria-hidden="true">→</i>
                    </span>
                  </div>
                </Link>
              );
            })}
            {shown.length === 0 ? <p className="ci-empty">No case studies for this service yet.</p> : null}
          </div>
        </div>
      </section>

      {/* COMMON DISCIPLINE */}
      <section className="gm-sec dark" aria-labelledby="ci-disc-title">
        <div className="gm-wrap">
          <Head id="ci-disc-title" light eyebrow={copy.approach.kicker} title={copy.approach.title} />
          <div className="ci-disc" data-rise="30">
            {copy.approach.items.map((it) => (
              <div key={it.n}>
                <b>{it.n}</b>
                <h3 className="display">{it.title}</h3>
                <p>{it.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VOICES */}
      <section className="gm-sec grey" aria-labelledby="ci-v-title">
        <div className="gm-wrap">
          <Head id="ci-v-title" eyebrow={copy.voices.kicker} title={copy.voices.title} />
          <div className="ci-voices">
            {cases.map((c, i) => (
              <Link key={c.slug} href={`/case-studies/${c.slug}`} className="ci-voice sl">
                <span className="qm" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote>
                  {c.quote.before}
                  <b>{c.quote.highlight}</b>
                  {c.quote.after}
                </blockquote>
                <figcaption>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.quote.photo} alt="" loading="lazy" />
                  <div>
                    <b>{c.quote.name}</b>
                    <span>{c.quote.role}</span>
                  </div>
                  <em>Case {pad(i)} →</em>
                </figcaption>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S NEXT */}
      <section className="gm-sec" aria-label="Work in progress">
        <div className="gm-wrap">
          <div className="ci-next" data-rise="20">
            <span className="b">{copy.latest.badge}</span>
            <div>
              <h3 className="display">{copy.latest.name}</h3>
              <p>{copy.latest.desc}</p>
            </div>
            <a href={copy.latest.href}>
              {copy.latest.cta} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
