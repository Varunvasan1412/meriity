"use client";
import { useRef, type ReactNode } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { Count, pad, Title, Head } from "@/components/industries/v2/shared";
import type { CaseStudy } from "@/content/caseStudies";
/** Any case page (MiBike has no client quote yet). */
type AnyCase = Omit<CaseStudy, "quote">;

/**
 * Case-study pages (27 Nov): shared pieces. Every case sits on the site's design system (gm-* service styles via the
 * industry v2 Shell: #0E0E10 / #F2F2F3 bands, coral accents, display type, blur-reveal headings, cursor spotlight),
 * and each case has its own concept and signature sections (VkLawyers, ProbizFinance, HillsAndShores, MagicFrames).
 * Here: the hero, the dossier strip, the challenge, the before/after scoreboard, the quote band and the next case.
 */
export { Count, pad, Title, Head };

export const CS_CSS = `
/* HERO: copy left, the client's site (browser frame) or a photo right, floating result chips, a dossier strip. */
.cs-hero { position: relative; overflow: hidden; color: #fff; padding: 112px 0 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column;
  background: radial-gradient(80% 70% at 92% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; }
.cs-hero-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-content: center; padding-bottom: 32px; }
.cs-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 22px; font-size: 14px; color: #9E9AAA; }
.cs-crumbs a { color: #D6D3E0; text-decoration: none; transition: color .3s; }
.cs-crumbs a:hover { color: #fff; }
.cs-tagrow { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 18px; }
.cs-tagrow .gm-eyebrow { margin: 0; }
.cs-tagrow span.p { padding: 5px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); font-size: 12px; font-weight: 700; color: #D6D3E0; }
.cs .cs-h1 { margin: 0; font-size: clamp(2.4rem, 10vw, 3rem); line-height: .97; font-weight: 900; letter-spacing: -0.042em; }
.cs-h1 .red { color: #EC565D; }
.cs-lead { margin: 22px 0 28px; max-width: 600px; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.cs-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.cs-vis { position: relative; }
.cs-frame { position: relative; margin: 0; border-radius: 22px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; box-shadow: 0 60px 100px -50px rgba(0,0,0,.85); }
.cs-frame .bar { display: flex; align-items: center; gap: 6px; padding: 12px 14px; border-bottom: 1px solid #2A2A30; }
.cs-frame .bar i { width: 10px; height: 10px; border-radius: 50%; background: #3A3A42; }
.cs-frame .bar span { margin-left: 10px; flex: 1; max-width: 260px; height: 22px; border-radius: 999px; background: #222228; font-size: 11px; line-height: 22px; padding: 0 12px; color: #8F8C99;
  overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.cs-frame .img { aspect-ratio: 16 / 10; overflow: hidden; }
.cs-frame img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.cs-photo { position: relative; border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 3; background: #17171B; }
.cs-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cs-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,14,16,0) 55%, rgba(14,14,16,.55)); }
.cs-chip { position: absolute; z-index: 2; padding: 14px 18px; border-radius: 18px; background: rgba(14,14,16,.82); border: 1px solid rgba(255,255,255,.16);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 30px 60px -30px rgba(0,0,0,.8); }
.cs-chip b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(28px, 3vw, 40px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #FF8A8E; }
.cs-chip > span { display: block; margin-top: 4px; font-size: 13px; color: #D6D3E0; }
/* .cs-chip.a { left: -10px; bottom: 18%; }
.cs-chip.b { right: -10px; top: 14%; }
   1 Dec (testers): the figures sat over the middle of the screenshot. They now hang off its corners. */
.cs-chip.a { left: -22px; bottom: -22px; }
.cs-chip.b { right: -22px; top: -22px; }
.cs-chip.b b { color: #fff; }
.cs-dossier { position: relative; z-index: 1; border-top: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.03); }
.cs-dossier dl { margin: 0 auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.cs-dossier div { padding: 16px 16px 18px 0; min-width: 0; }
.cs-dossier dt { font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.cs-dossier dd { margin: 6px 0 0; font-size: 15px; font-weight: 600; color: #fff; }
/* @media (max-width: 640px) { .cs-chip.a { left: 8px; bottom: -18px; } .cs-chip.b { right: 8px; top: -18px; } ... }
   Phones (1 Dec): the whole screenshot shows, and the two figures sit side by side under it instead of covering it. */
@media (max-width: 640px) {
  .cs-vis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .cs-vis > :not(.cs-chip) { grid-column: 1 / -1; }
  .cs-chip, .cs-chip.a, .cs-chip.b { position: static; }
  .cs-chip.a { order: 2; } .cs-chip.b { order: 3; }
  .cs-dossier div:last-child { grid-column: span 2; }
}
@media (min-width: 641px) { .cs .cs-h1 { font-size: clamp(3rem, 6.4vw, 4.6rem); } .cs-dossier dl { grid-template-columns: repeat(5, minmax(0, 1fr)); } .cs-dossier div { padding: 22px 20px 22px 0; } .cs-dossier div + div { padding-left: 20px; border-left: 1px solid rgba(255,255,255,.1); } }
@media (min-width: 1001px) { .cs-hero-grid { grid-template-columns: minmax(0, 1.02fr) minmax(0, .98fr); gap: 64px; } }
@media (min-width: 1001px) and (max-height: 820px) {
  .cs-hero { padding-top: 96px; } .cs .cs-h1 { font-size: clamp(2.6rem, 5vw, 3.8rem); } .cs-lead { margin: 16px 0 22px; font-size: 17px; }
  .cs-crumbs { margin-bottom: 14px; } .cs-tagrow { margin-bottom: 12px; } .cs-dossier div { padding-top: 14px; padding-bottom: 14px; } .cs-frame, .cs-photo { max-height: 52vh; }
  /* .cs-frame .img { aspect-ratio: auto; height: calc(52vh - 47px); }  cropped the bottom of the screenshot on laptops (testers, 1 Dec).
     Now the frame narrows instead, so the whole screenshot shows at 16:10. */
  .cs-frame { width: min(100%, calc((52vh - 47px) * 1.6)); margin-left: auto; } .cs-frame .img { aspect-ratio: 16 / 10; height: auto; }
  .cs-photo { aspect-ratio: auto; height: 52vh; } .cs-hero-grid { gap: 48px; padding-bottom: 20px; }
}
@media (min-width: 1001px) and (max-height: 680px) {
  .cs-hero { padding-top: 86px; } .cs .cs-h1 { font-size: clamp(2.4rem, 4.4vw, 3.3rem); } .cs-lead { margin: 12px 0 18px; font-size: 16px; } .cs-crumbs { margin-bottom: 10px; }
}

/* ABOUT strip */
.cs-about { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: start; }
.cs-about p { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(22px, 2.6vw, 34px); line-height: 1.25; font-weight: 700; letter-spacing: -.02em; }
.cs-about p .m { color: #8F8C99; }
.cs-svc { display: flex; flex-wrap: wrap; gap: 8px; }
.cs-svc span { padding: 8px 14px; border-radius: 999px; background: #F2F2F3; font-size: 14px; font-weight: 700; }
.cs-svc a { padding: 8px 14px; border-radius: 999px; background: #0E0E10; color: #fff; font-size: 14px; font-weight: 700; text-decoration: none; transition: background-color .3s; }
.cs-svc a:hover { background: #D03C44; }
@media (min-width: 1001px) { .cs-about { grid-template-columns: minmax(0, 1.4fr) minmax(0, .8fr); gap: 80px; } }

/* CHALLENGE cards + objectives */
.cs-ch { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.cs-ch article { display: flex; flex-direction: column; gap: 10px; padding: 28px 26px; border-radius: 22px; background: #fff; border: 1px solid #E6E4EA; }
.cs-ch .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #C4323A; }
.cs-ch h3 { margin: 0; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.03em; }
.cs-ch p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
@media (min-width: 641px) { .cs-ch { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .cs-ch { grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); } .cs-ch article { min-height: 230px; } }
.cs-obj { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 28px; padding: 22px 24px; border-radius: 22px; background: #0E0E10; color: #fff; }
.cs-obj > b { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; margin-right: 8px; }
.cs-obj span { display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 999px; background: rgba(255,255,255,.07); font-size: 15px; font-weight: 600; }
.cs-obj span::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; }

/* SCOREBOARD: before → after rows with bars */
.cs-score { border-top: 2px solid currentColor; }
.cs-row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 22px 0; border-bottom: 1px solid transparent; }
.cs-ln { position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: rgba(255,255,255,.12); transform-origin: left; }
.gm-sec:not(.dark) .cs-ln { background: #DEDCE3; }
.cs-row h3 { margin: 0; font-size: 17px; font-weight: 700; }
.cs-row h3 small { display: block; margin-top: 4px; font-size: 13px; font-weight: 700; color: #FF8A8E; }
.gm-sec:not(.dark) .cs-row h3 small { color: #C4323A; }
.cs-nums { display: flex; align-items: baseline; gap: 14px; }
.cs-nums s { position: relative; display: inline-block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 800; color: #8F8C99; text-decoration: none; }
.cs-nums s::after { content: ""; position: absolute; left: -3px; right: -3px; top: 52%; height: 2px; border-radius: 1px; background: #EC565D; transform-origin: left; transform: scaleX(var(--k, 1)); }
.cs-nums i { display: inline-block; }
.cs-nums b { display: inline-block; transform-origin: left 80%; }
.cs-nums i { font-style: normal; color: #8F8C99; }
.cs-nums b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(36px, 4vw, 56px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #EC565D; }
.cs-track { position: relative; height: 12px; border-radius: 6px; background: #26262C; overflow: hidden; align-self: center; }
.gm-sec:not(.dark) .cs-track { background: #E6E4EA; }
.cs-track i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 6px; transform-origin: left; }
.cs-track i.was { background: #5A5664; z-index: 1; }
.cs-track i.now { background: #EC565D; }
/* where lower is better (e.g. MiBike's cost per click) the shorter coral bar sits on top of the grey one */
.cs-track.dn i.now { z-index: 2; }
@media (min-width: 900px) { .cs-row { grid-template-columns: minmax(0, 1fr) 260px minmax(0, 1.2fr); align-items: center; gap: 32px; } }

/* OUTCOMES list */
.cs-out { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.cs-out li { display: flex; gap: 14px; align-items: flex-start; padding: 20px 22px; border-radius: 18px; background: #F2F2F3; font-size: 17px; line-height: 1.45; font-weight: 600; overflow: hidden; }
.gm-sec.dark .cs-out li { background: #17171B; border: 1px solid #2A2A30; }
.cs-out .ck { flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #D03C44; color: #fff; }
.cs-out .ck svg { width: 14px; height: 14px; fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
@media (min-width: 641px) { .cs-out { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* QUOTE band */
.cs-q { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-items: center; }
.cs-q blockquote { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(24px, 3.2vw, 44px); line-height: 1.2; font-weight: 600; letter-spacing: -.025em; color: #E4E1EA; }
.cs-q blockquote mark { background: none; color: #fff; font-weight: 800; box-shadow: inset 0 -.12em 0 rgba(236,86,93,.75); }
.cs-q .qm { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 140px; line-height: .55; font-weight: 900; color: #EC565D; }
.cs-who { display: flex; align-items: center; gap: 16px; }
.cs-who img { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; background: #26262C; }
.cs-who b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; }
.cs-who span { font-size: 15px; color: #B9B6C2; }
@media (min-width: 1001px) { .cs-q { grid-template-columns: 120px minmax(0, 1fr); gap: 48px; align-items: start; } .cs-q .qm { font-size: 200px; } }

/* NEXT CASE */
.cs-next { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; padding: 32px 28px; border-radius: 28px; overflow: hidden;
  background: #17171B; color: #fff; text-decoration: none; }
.cs-next .ph { position: absolute; inset: 0; z-index: -2; }
.cs-next .ph img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; opacity: .35; transform: scale(1.02); transition: transform 1.2s cubic-bezier(.16,1,.3,1), opacity .8s; }
.cs-next::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(90deg, rgba(14,14,16,.95) 0%, rgba(14,14,16,.7) 60%, rgba(14,14,16,.35) 100%); }
.cs-next .k { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.cs-next h2 { margin: 10px 0 8px; font-size: clamp(34px, 5vw, 72px); line-height: .95; font-weight: 900; letter-spacing: -.045em; }
.cs-next p { margin: 0; font-size: 17px; color: #C9C6D1; }
.cs-next .st { align-self: end; }
.cs-next .st b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(56px, 7vw, 110px); line-height: .9; font-weight: 900; letter-spacing: -.05em; color: #EC565D; }
.cs-next .st span { font-size: 15px; color: #D6D3E0; }
.cs-next .go { display: inline-grid; place-items: center; width: 60px; height: 60px; margin-top: 22px; border-radius: 50%; background: #D03C44; font-size: 22px;
  transition: transform .6s cubic-bezier(.16,1,.3,1), background-color .4s; }
@media (hover: hover) { .cs-next:hover .ph img { transform: scale(1.08); opacity: .5; } .cs-next:hover .go { transform: rotate(-45deg); } }
@media (min-width: 1001px) { .cs-next { grid-template-columns: minmax(0, 1.3fr) minmax(0, .7fr); padding: 56px; min-height: 380px; align-items: end; } .cs-next .st { text-align: right; } }

/* COMPARE: drag (or use arrow keys) to wipe between "then" and "now". */
.cs-cmp { position: relative; border-radius: 28px; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: pan-y; --x: 50%; }
.cs-cmp-l { position: relative; }
.cs-cmp-l.b { position: absolute; inset: 0; z-index: 1; clip-path: inset(0 calc(100% - var(--x)) 0 0); }
.cs-cmp-h { position: absolute; top: 0; bottom: 0; left: var(--x); z-index: 2; width: 0; pointer-events: none; }
.cs-cmp-h::before { content: ""; position: absolute; top: 0; bottom: 0; left: -1.5px; width: 3px; background: #fff; box-shadow: 0 0 20px rgba(0,0,0,.4); }
.cs-cmp-h i { position: absolute; top: 50%; left: 0; translate: -50% -50%; display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; background: #D03C44; color: #fff;
  font-style: normal; font-size: 18px; font-weight: 900; box-shadow: 0 10px 30px -6px rgba(208,60,68,.7); }
.cs-cmp input { position: absolute; inset: 0; z-index: 3; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.cs-cmp input:focus-visible ~ .cs-cmp-h i { outline: 3px solid #fff; outline-offset: 3px; }
.cs-cmp-tag { position: absolute; top: 20px; z-index: 2; padding: 7px 14px; border-radius: 999px; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; pointer-events: none; }
.cs-cmp-tag.b { left: 20px; background: #fff; color: #111; }
.cs-cmp-tag.a { right: 20px; background: #D03C44; color: #fff; }
.cs-cmp-hint { margin: 14px 0 0; text-align: center; font-size: 14px; color: #8F8C99; }

/* DEVICES: the client's site in the right device for the screen you're on: a space-grey laptop on desktop, a tablet
   on tablets and a phone on phones (real screenshots of each). With "spread", all three show together on desktop. */
.cs-dv { position: relative; }
.cs-dv-frame { position: relative; margin: 0 auto; transform-origin: 50% 100%; will-change: transform; }
.cs-dv-frame img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; display: block; }
.cs-dv-glare { position: absolute; pointer-events: none; background: linear-gradient(115deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 38%); }
/* laptop */
.cs-dv-lap { width: min(100%, 880px); }
/* Space-grey finish (27 Nov): a thin aluminium rim around a black glass bezel, like the real devices. */
.cs-dv-lid { position: relative; padding: 3px; border-radius: 20px 20px 6px 6px; background: linear-gradient(180deg, #8E9196 0%, #64676C 100%);
  box-shadow: 0 80px 120px -60px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.35); }
.cs-dv-bez { position: relative; padding: 18px 14px 14px; border-radius: 17px 17px 4px 4px; background: #08080A; }
.cs-dv-bez::before { content: ""; position: absolute; left: 50%; top: 5px; width: 5px; height: 5px; border-radius: 50%; translate: -50% 0; background: #2A2A30; }
.cs-dv-lap .cs-dv-scr { aspect-ratio: 16 / 10; border-radius: 4px; overflow: hidden; background: #fff; }
.cs-dv-lap .cs-dv-scr img { object-position: 0 0; }
.cs-dv-lap .cs-dv-glare { inset: 21px 17px 17px; border-radius: 4px; }
.cs-dv-base { position: relative; height: 16px; margin: 0 -6.5%; border-radius: 2px 2px 22px 22px;
  background: linear-gradient(180deg, #A3A6AB 0%, #7C7F85 35%, #5B5E63 75%, #45474B 100%);
  box-shadow: 0 30px 40px -20px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.45); }
.cs-dv-base::before { content: ""; position: absolute; left: 50%; top: 0; width: 14%; height: 6px; translate: -50% 0; border-radius: 0 0 10px 10px; background: linear-gradient(180deg, #55585D, #6E7177); }
/* tablet */
.cs-dv-tab { display: none; width: min(78vw, 520px); padding: 3px; border-radius: 40px; background: linear-gradient(150deg, #9A9DA2, #5F6267 55%, #8A8D92);
  box-shadow: 0 60px 100px -50px rgba(0,0,0,.8); }
.cs-dv-tab .cs-dv-bez { padding: 18px; border-radius: 36px; }
.cs-dv-tab .cs-dv-bez::before { top: 8px; }
.cs-dv-tab .cs-dv-scr { aspect-ratio: 784 / 1066; border-radius: 14px; overflow: hidden; background: #fff; }
.cs-dv-tab .cs-dv-glare { inset: 22px; border-radius: 14px; }
/* phone */
.cs-dv-ph { display: none; width: min(74vw, 300px); padding: 3px; border-radius: 50px; background: linear-gradient(150deg, #9A9DA2, #5F6267 55%, #8A8D92);
  box-shadow: 0 50px 90px -40px rgba(0,0,0,.8); }
.cs-dv-ph .cs-dv-bez { padding: 10px; border-radius: 47px; }
.cs-dv-ph .cs-dv-bez::before { top: 18px; width: 30%; height: 22px; border-radius: 12px; background: #0B0B0D; z-index: 2; }
.cs-dv-ph .cs-dv-scr { aspect-ratio: 390 / 844; border-radius: 38px; overflow: hidden; background: #fff; }
.cs-dv-ph .cs-dv-glare { inset: 13px; border-radius: 38px; }
@media (min-width: 641px) and (max-width: 1000px) { .cs-dv-lap { display: none; } .cs-dv-tab { display: block; } }
@media (max-width: 640px) { .cs-dv-lap { display: none; } .cs-dv-ph { display: block; } }
/* spread: tablet left behind, laptop centre, phone in front on the right */
@media (min-width: 1001px) {
  .cs-dv.spread { display: grid; grid-template-columns: minmax(0, 1fr); place-items: end center; padding: 0 4%; }
  .cs-dv.spread .cs-dv-frame { margin: 0; }
  .cs-dv.spread .cs-dv-lap { grid-area: 1 / 1; width: min(66%, 760px, calc((100vh - 200px) * 1.45)); z-index: 1; }
  .cs-dv.spread .cs-dv-tab { display: block; grid-area: 1 / 1; justify-self: start; width: 26%; margin-bottom: 24px; z-index: 0; }
  .cs-dv.spread .cs-dv-ph { display: block; grid-area: 1 / 1; justify-self: end; width: 15%; margin: 0 4% -20px 0; z-index: 2; }
  .cs-dv.spread .cs-dv-tab .cs-dv-bez { padding: 12px; border-radius: 30px; }
  .cs-dv.spread .cs-dv-tab { border-radius: 34px; }
  .cs-dv.spread .cs-dv-ph .cs-dv-bez { padding: 7px; border-radius: 36px; }
  .cs-dv.spread .cs-dv-ph { border-radius: 39px; }
  .cs-dv.spread .cs-dv-ph .cs-dv-scr { border-radius: 30px; }
  .cs-dv.spread .cs-dv-ph .cs-dv-bez::before { top: 12px; height: 14px; }
}
@media (min-width: 641px) and (max-width: 1000px) {
  .cs-dv.spread { display: grid; grid-template-columns: minmax(0, 1fr); place-items: end center; }
  .cs-dv.spread .cs-dv-frame { margin: 0; }
  .cs-dv.spread .cs-dv-tab { grid-area: 1 / 1; justify-self: start; width: 66%; }
  .cs-dv.spread .cs-dv-ph { display: block; grid-area: 1 / 1; justify-self: end; width: 32%; margin-bottom: -16px; }
}
@media (prefers-reduced-motion: reduce) { .cs *, .cs *::before, .cs *::after { animation: none !important; } }
`;

/** Hero: one screen on desktop. `aside` replaces the default visual (screenshot or photo + chips). */
export function CaseHero({ c, aside }: { c: AnyCase; aside?: ReactNode }) {
  return (
    <header className="cs-hero" id="top" aria-labelledby="cs-title">
      <div className="gm-wrap cs-hero-grid">
        <div className="cs-copy">
          <nav className="cs-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/case-studies">Case studies</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.client}</span>
          </nav>
          <div className="cs-tagrow">
            <p className="gm-eyebrow light">Case study · {c.client}</p>
            <span className="p">
              {c.sector} · {c.location}
            </span>
          </div>
          <BlurReveal as="h1" className="cs-h1 display" immediate>
            <span id="cs-title">
              <Title parts={c.hero.title} red="red" />
            </span>
          </BlurReveal>
          <p className="cs-lead">{c.hero.lead}</p>
          <div className="cs-ctas">
            <a className="gm-btn red" href="#results">
              See the results
              <span className="gm-arr" aria-hidden="true">
                →
              </span>
            </a>
            <a className="gm-btn ghost" href="#contact">
              Book a Growth Call
            </a>
          </div>
        </div>
        <div className="cs-vis">
          {aside ?? (
            <>
              {c.hero.imageKind === "site" ? (
                <figure className="cs-frame">
                  <div className="bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{c.site?.label ?? c.client}</span>
                  </div>
                  <div className="img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.hero.image} alt={c.hero.imageAlt} fetchPriority="high" />
                  </div>
                </figure>
              ) : (
                <div className="cs-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.hero.image} alt={c.hero.imageAlt} fetchPriority="high" />
                </div>
              )}
              {c.hero.chips.map((ch, i) => (
                <div key={ch.k} className={`cs-chip ${i ? "b" : "a"}`}>
                  <b>
                    <Count text={ch.v} />
                  </b>
                  <span>{ch.k}</span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <div className="cs-dossier">
        <dl className="gm-wrap">
          {c.dossier.map((d) => (
            <div key={d.k}>
              <dt>{d.k}</dt>
              <dd>{d.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

/** The hero's entrance (call from the page's motion hook). */
export function heroIn() {
  gsap.from(".cs-crumbs, .cs-tagrow, .cs-lead, .cs-ctas", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
  gsap.fromTo(".cs-frame, .cs-photo", { clipPath: "inset(18% 0% 0% 0% round 26px)", y: 40, opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 26px)", y: 0, opacity: 1, duration: 1.5, ease: EASE, delay: 0.3, clearProps: "clipPath,transform,opacity" });
  gsap.from(".cs-frame img, .cs-photo img", { scale: 1.12, duration: 2, ease: EASE, delay: 0.3 });
  gsap.from(".cs-chip", { y: 30, opacity: 0, scale: 0.9, duration: 1, ease: "back.out(1.6)", stagger: 0.15, delay: 0.9, clearProps: "transform,opacity" });
  gsap.from(".cs-dossier div", { y: 16, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.06, delay: 0.7, clearProps: "transform,opacity" });
}

/** Who they are + what we did (light band under the hero). */
export function About({ c }: { c: AnyCase }) {
  return (
    <section className="gm-sec" aria-label={`About ${c.client}`}>
      <div className="gm-wrap cs-about" data-rise="24">
        <p>
          <span className="m">The client. </span>
          {c.about}
        </p>
        <div>
          <p className="gm-eyebrow">What we delivered</p>
          <div className="cs-svc">
            {c.services.map((s) => (
              <span key={s}>{s}</span>
            ))}
            <a href={c.industry.href}>{c.industry.label} →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The challenge as cards, with the objectives underneath. `children` replaces the cards (a page's own visual). */
export function Challenge({ c, grey = true, children }: { c: AnyCase; grey?: boolean; children?: ReactNode }) {
  return (
    <section className={`gm-sec${grey ? " grey" : ""}`} aria-labelledby="cs-ch-title">
      <div className="gm-wrap">
        <Head id="cs-ch-title" eyebrow={c.challenge.eyebrow} title={c.challenge.title} lead={c.challenge.lead} />
        {children ?? (
          <div className="cs-ch" data-rise="36" style={{ ["--n" as string]: c.challenge.items.length }}>
            {c.challenge.items.map((it, i) => (
              <article key={it.title} className="sl">
                <span className="n">{pad(i)}</span>
                <h3 className="display">{it.title}</h3>
                <p>{it.body}</p>
              </article>
            ))}
          </div>
        )}
        <div className="cs-obj" data-rise="12">
          <b>The goal</b>
          {c.objectives.map((o) => (
            <span key={o}>{o}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Before → after scoreboard. Bars are scaled to the larger value of each row. */
export function Scoreboard({ c }: { c: AnyCase }) {
  const num = (t?: string) => Number((t ?? "0").replace(/[^\d.]/g, "")) || 0;
  return (
    <div className="cs-score">
      {c.results.metrics.map((m) => {
        const b = num(m.before);
        const a = num(m.after);
        const max = Math.max(a, b) || 1;
        return (
          <div key={m.k} className="cs-row">
            <span className="cs-ln" aria-hidden="true" />
            <h3>
              {m.k}
              {m.note ? <small>{m.note}</small> : null}
            </h3>
            <div className="cs-nums">
              {m.before ? (
                <>
                  <s>{m.before}</s>
                  <i aria-hidden="true">→</i>
                </>
              ) : null}
              <b>
                <Count text={m.after} />
              </b>
            </div>
            {m.before ? (
              <div className={`cs-track${a < b ? " dn" : ""}`} aria-hidden="true">
                <i className="now" style={{ width: `${(a / max) * 100}%` }} />
                <i className="was" style={{ width: `${Math.max(2, (b / max) * 100)}%` }} />
              </div>
            ) : (
              <div aria-hidden="true" />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Scoreboard choreography (27 Nov): each row plays its own little sequence as it scrolls in. The rule draws, the
 * label slides in, the old figure appears and is struck through, the arrow nudges across, the new figure pops,
 * then the grey "before" bar grows and the coral "after" bar runs past it.
 */
export function scoreIn(once: (t: string | Element, start?: string) => ScrollTrigger.Vars) {
  gsap.utils.toArray<HTMLElement>(".cs-score .cs-row").forEach((row) => {
    const q = (sel: string) => row.querySelectorAll(sel);
    const tl = gsap.timeline({ scrollTrigger: once(row, "top 88%") });
    tl.from(q(".cs-ln"), { scaleX: 0, duration: 0.9, ease: "power3.inOut" })
      .from(q("h3"), { x: -24, opacity: 0, duration: 0.7, ease: EASE }, 0.1);
    if (q(".cs-nums s").length) {
      tl.from(q(".cs-nums s"), { y: 14, opacity: 0, duration: 0.5, ease: EASE }, 0.25)
        .fromTo(q(".cs-nums s"), { "--k": 0 }, { "--k": 1, duration: 0.45, ease: "power2.inOut" }, 0.6)
        .from(q(".cs-nums i"), { x: -12, opacity: 0, duration: 0.45, ease: EASE }, 0.75);
    }
    tl.from(q(".cs-nums b"), { y: 24, scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, 0.85)
      .from(q(".cs-track .was"), { scaleX: 0, duration: 0.7, ease: "power2.out" }, 0.7)
      .from(q(".cs-track .now"), { scaleX: 0, duration: 1.4, ease: "power3.out" }, 1.05);
  });
  // Outcomes: each check draws itself and the line of text slides in after it.
  gsap.utils.toArray<HTMLElement>(".cs-out").forEach((list) => {
    const tl = gsap.timeline({ scrollTrigger: once(list, "top 85%") });
    tl.from(list.querySelectorAll("li"), { y: 26, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.12, clearProps: "transform,opacity" })
      .from(list.querySelectorAll(".ck"), { scale: 0, rotate: -90, duration: 0.6, ease: "back.out(2)", stagger: 0.12 }, 0.25)
      .fromTo(list.querySelectorAll(".ck path"), { strokeDasharray: 20, strokeDashoffset: 20 }, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out", stagger: 0.12 }, 0.5)
      .from(list.querySelectorAll("li > span"), { x: -16, opacity: 0, duration: 0.6, ease: EASE, stagger: 0.12 }, 0.4);
  });
}

export function Outcomes({ items }: { items: string[] }) {
  return (
    <ul className="cs-out">
      {items.map((o) => (
        <li key={o}>
          <i className="ck" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
          </i>
          <span>{o}</span>
        </li>
      ))}
    </ul>
  );
}

/** The client's words, large. */
export function QuoteBand({ c }: { c: CaseStudy }) {
  const q = c.quote;
  return (
    <section className="gm-sec dark" aria-label={`${q.name} on working with Meriity`}>
      <div className="gm-wrap cs-q">
        <span className="qm" aria-hidden="true">
          &ldquo;
        </span>
        <figure style={{ margin: 0 }} data-rise="30">
          <blockquote>
            {q.before}
            <mark>{q.highlight}</mark>
            {q.after}
          </blockquote>
          <figcaption className="cs-who" style={{ marginTop: 32 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={q.photo} alt="" loading="lazy" />
            <div>
              <b>{q.name}</b>
              <span>{q.role}</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Next case study, as a big panel. */
export function NextCase({ next }: { next: AnyCase }) {
  return (
    <section className="gm-sec" aria-label="Next case study">
      <div className="gm-wrap">
        <Link href={`/case-studies/${next.slug}`} className="cs-next">
          <span className="ph" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={next.hero.image} alt="" loading="lazy" />
          </span>
          <div>
            <span className="k">Next case study · {next.sector}</span>
            <h2 className="display">{next.client}</h2>
            <p>{next.title}</p>
            <span className="go" aria-hidden="true">
              →
            </span>
          </div>
          <div className="st">
            <b>{next.headline.v}</b>
            <span>{next.headline.k}</span>
          </div>
        </Link>
      </div>
    </section>
  );
}

/**
 * Before / after wipe. `before` sits on top, clipped to the handle; `after` underneath. An invisible range input
 * covers it, so it works with a mouse, touch and the keyboard. Call `compareIn()` from the page's motion to hint.
 */
export function Compare({ before, after, tags, label }: { before: ReactNode; after: ReactNode; tags: [string, string]; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="cs-cmp" ref={box}>
        <div className="cs-cmp-l a">{after}</div>
        <div className="cs-cmp-l b" aria-hidden="true">
          {before}
        </div>
        <span className="cs-cmp-tag b">{tags[0]}</span>
        <span className="cs-cmp-tag a">{tags[1]}</span>
        <input
          type="range"
          min={0}
          max={100}
          defaultValue={50}
          aria-label={label}
          onInput={(e) => box.current?.style.setProperty("--x", `${(e.target as HTMLInputElement).value}%`)}
        />
        <span className="cs-cmp-h" aria-hidden="true">
          <i>⇆</i>
        </span>
      </div>
      <p className="cs-cmp-hint">Drag to compare</p>
    </>
  );
}

/** The compare handle sweeps once when it comes into view, so people see it moves. */
export function compareIn(once: (t: string | Element, start?: string) => ScrollTrigger.Vars) {
  gsap.utils.toArray<HTMLElement>(".cs-cmp").forEach((el) => {
    const o = { x: 50 };
    const set = () => el.style.setProperty("--x", `${o.x}%`);
    gsap.timeline({ scrollTrigger: once(el, "top 70%"), onUpdate: set })
      .to(o, { x: 82, duration: 0.9, ease: "power2.inOut", onUpdate: set })
      .to(o, { x: 22, duration: 1.2, ease: "power2.inOut", onUpdate: set })
      .to(o, { x: 50, duration: 0.9, ease: "power2.inOut", onUpdate: set });
  });
}

/** The client's site in a laptop, tablet and phone (shown by screen size, or all together with `spread`). */
export function Devices({ shots, alt, spread = false }: { shots: { desktop: string; tablet: string; mobile: string }; alt: string; spread?: boolean }) {
  return (
    <div className={`cs-dv${spread ? " spread" : ""}`}>
      <div className="cs-dv-frame cs-dv-lap">
        <div className="cs-dv-lid">
          <div className="cs-dv-bez">
            <div className="cs-dv-scr">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shots.desktop} alt={alt} loading="lazy" />
            </div>
          </div>
          <span className="cs-dv-glare" aria-hidden="true" />
        </div>
        <div className="cs-dv-base" aria-hidden="true" />
      </div>
      <div className="cs-dv-frame cs-dv-tab">
        <div className="cs-dv-bez">
          <div className="cs-dv-scr">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shots.tablet} alt={spread ? "" : alt} loading="lazy" />
          </div>
        </div>
        <span className="cs-dv-glare" aria-hidden="true" />
      </div>
      <div className="cs-dv-frame cs-dv-ph">
        <div className="cs-dv-bez">
          <div className="cs-dv-scr">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shots.mobile} alt={spread ? "" : alt} loading="lazy" />
          </div>
        </div>
        <span className="cs-dv-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
