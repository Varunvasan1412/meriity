"use client";
import { Fragment, useRef, type ReactNode } from "react";
import { aboutV2 as A } from "@/content/about";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { useCycleClass, refreshAfterImages } from "@/components/motion/perf";

/**
 * About page v2, built from the client's meriity-about.html (25 Nov): hero with "Meriity at a glance",
 * Our story, Then · Now · Next, What drives us, Our values, How we run the company, Our team,
 * Why choose Meriity and Partners. (FAQ and Contact reuse the home page sections with About copy.)
 * Motion is ours (GSAP): headings resolve from blur, content rises in, numbers count up, the journey
 * line draws, the vision/mission words light up as you scroll, and the operating-system layers cycle.
 * Styles live here so they apply even if the global CSS pipeline is stale.
 */
const CSS = `
.av-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.av-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #C4323A; }
.av-eyebrow.light { color: #FF8A8E; }
.av .av-h2 { margin: 0; font-size: clamp(2.5rem, 12.5vw, 3.25rem); line-height: .97; font-weight: 900; letter-spacing: -0.04em; color: inherit; }
.av-h2 .red { color: #EC565D; }
.av-lead { margin: 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.av-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 56px; margin-bottom: 56px; }
.av-head > div { flex: 1 1 560px; min-width: 0; }
.av-head .av-lead { flex: 0 1 460px; }
.av-sec { padding: 80px 0; background: #fff; color: #111; }
.av-sec.grey { background: #F2F2F3; }
.av-sec.dark { background: #0E0E10; color: #fff; }
.av-btn { display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 10px; text-decoration: none;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 700; transition: background-color .3s, border-color .3s; }
.av-btn.red { background: #D03C44; color: #fff; }
.av-btn.red:hover { background: #B8323A; }
.av-btn.ghost { color: #fff; border: 1.5px solid rgba(255,255,255,.8); background: rgba(14,14,16,.5); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.av-btn.ghost:hover { border-color: #fff; }
.av-btn .av-arr { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.av-btn:hover .av-arr { transform: translateX(5px); }

/* HERO */
/* Fills the viewport: content centred in the space, the statement line sits at the bottom. */
.av-hero { position: relative; isolation: isolate; overflow: hidden; background: #0E0E10; color: #fff; padding: 120px 0 0;
  min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; }
.av-hero > .av-wrap { width: 100%; }
.av-hero-bg { position: absolute; inset: 0; z-index: -2; }
.av-hero-bg img { width: 100%; height: 100%; object-fit: cover; object-position: 70% center; display: block; }
.av-hero-shade { position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(180deg, rgba(14,14,16,.78) 0%, rgba(14,14,16,.86) 35%, rgba(14,14,16,.92) 70%, #0E0E10 100%); }
.av-hero-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; align-content: center; }
.av-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 28px; font-size: 14px; color: #D6D3E0; }
.av-crumbs a { color: #F1EFF5; text-decoration: none; }
.av-crumbs a:hover { color: #fff; text-decoration: underline; }
/* Phones: scales with the width so the longest word fits even at 320px. Tablets and up: see the media queries. */
.av .av-h1 { margin: 0; font-size: clamp(2.25rem, 11.2vw, 2.875rem); line-height: .98; font-weight: 900; letter-spacing: -0.042em; color: #fff; text-shadow: 0 2px 30px rgba(0,0,0,.45); }
.av-h1 .red { color: #FF6B72; }
.av-hero-lead { margin: 26px 0 32px; max-width: 640px; font-size: 20px; line-height: 1.6; color: #F1EFF5; text-shadow: 0 1px 16px rgba(0,0,0,.6); }
.av-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.av-glance { margin: 0; background: rgba(14,14,16,.8); border: 1px solid rgba(255,255,255,.16); border-radius: 28px; padding: 24px;
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 40px 80px -40px rgba(0,0,0,.45); }
.av-glance-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
.av-glance-top b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.av-glance-top span { font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: #B9B6C2; border: 1px solid #3A3A42; border-radius: 999px; padding: 6px 10px; white-space: nowrap; }
.av-kpis { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.av-kpis > div { background: #1A1A1E; border-radius: 14px; padding: 16px; min-width: 0; }
.av-kpis small { display: block; font-size: 12px; line-height: 1.3; color: #B9B6C2; }
.av-kpis b { display: block; margin-top: 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 38px; line-height: 1.1; font-weight: 900; letter-spacing: -1px; font-variant-numeric: tabular-nums; }
.av-kpis em { font-style: normal; font-size: 13px; font-weight: 700; color: #7FD39A; }
.av-place { margin: 18px 0 0; font-size: 15px; font-weight: 600; color: #fff; }
.av-statement { margin: 56px 0 0; padding: 40px 0; border-top: 1px solid rgba(255,255,255,.14); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 28px; line-height: 1.05; font-weight: 900; letter-spacing: -0.036em; text-transform: uppercase; color: #B9B6C2; }
.av-statement span { color: #fff; }

/* STORY */
.av-story { display: grid; grid-template-columns: minmax(0, 1fr); gap: 56px; align-items: center; }
.av-story-text p { margin: 20px 0 0; font-size: 18px; line-height: 1.65; color: #3A3641; }
.av-story-text p:first-child { margin-top: 28px; font-size: 21px; color: #111; font-weight: 500; }
.av-story-media { position: relative; }
.av-story-img { aspect-ratio: 6 / 7; border-radius: 28px; overflow: hidden; background: #E4E2E8; }
.av-story-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.av-story-badge { position: absolute; left: 16px; bottom: 32px; background: #D03C44; color: #fff; border-radius: 20px; padding: 22px 26px; box-shadow: 0 30px 50px -30px rgba(0,0,0,.5); }
.av-story-badge b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 48px; line-height: 1; font-weight: 900; letter-spacing: -1.5px; }
.av-story-badge span { display: block; margin-top: 6px; font-size: 15px; font-weight: 600; }

/* THEN · NOW · NEXT */
.av-tnn-box { position: relative; }
.av-tnn { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.av-tnn-line { position: absolute; left: 50%; top: 4%; bottom: 4%; width: 3px; margin-left: -1.5px; background: #EC565D; transform-origin: top; z-index: 0; }
.av-tnn li { position: relative; z-index: 1; background: #fff; border-radius: 26px; padding: 32px; display: flex; flex-direction: column; gap: 10px; }
.av-tnn li.now { background: #0E0E10; color: #fff; box-shadow: 0 40px 70px -40px rgba(0,0,0,.5); }
.av-tnn-k { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.av-tnn li.now .av-tnn-k { color: #FF8A8E; }
.av-tnn h3 { margin: 0; font-size: 28px; line-height: 1.1; font-weight: 900; letter-spacing: -.7px; }
.av-tnn p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.av-tnn li.now p { color: #C9C6D1; }
.av-tnn-stats { display: flex; gap: 10px; margin-top: auto; padding-top: 14px; }
/* Direct children only: the counting number inside each <b> is also a span and must not get box styles. */
.av-tnn-stats > span { flex: 1; min-width: 0; background: #1F1F24; border-radius: 14px; padding: 14px; font-size: 13px; line-height: 1.3; color: #B9B6C2; }
.av-tnn-stats b { display: block; margin-bottom: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 32px; font-weight: 900; letter-spacing: -1px;
  color: #EC565D; line-height: 1; font-variant-numeric: tabular-nums; }

/* WHAT DRIVES US */
.av-vmx { background: #0E0E10; color: #fff; padding: 96px 0 80px; }
.av-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.av-vmx-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; padding: 40px 0; border-top: 1px solid #2A2A30; align-items: start; }
.av-vmx-row.last { border-bottom: 1px solid #2A2A30; }
.av-vmx-k { margin: 10px 0 0; display: flex; gap: 12px; align-items: baseline; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800;
  letter-spacing: 1.6px; text-transform: uppercase; color: #B9B6C2; }
.av-vmx-k span { color: #EC565D; }
.av-vmx-t { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 30px; line-height: 1.06; font-weight: 900; letter-spacing: -0.035em; color: #fff; }
.av-vmx-t em { font-style: normal; color: #EC565D; }
.av-vmx-t.big { font-size: 56px; line-height: .95; letter-spacing: -0.04em; }

/* VALUES */
.av-vals { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); column-gap: 56px; }
.av-vals li { display: grid; grid-template-columns: 56px minmax(0, 1fr); column-gap: 16px; padding: 26px 0; border-top: 1px solid #E4E2E8; }
.av-vals span { grid-row: span 2; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 34px; font-weight: 900; color: #EC565D; letter-spacing: -1px; line-height: 1; }
.av-vals b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; font-weight: 900; letter-spacing: -.6px; }
.av-vals p { margin: 6px 0 0; font-size: 16px; line-height: 1.55; color: #5A5664; }

/* PROCESS / OPERATING SYSTEM */
.av-os-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: center; }
.av-os-points { list-style: none; margin: 28px 0 0; padding: 0; }
.av-os-points li { display: flex; flex-direction: column; gap: 4px; padding: 14px 0; border-top: 1px solid #2A2A30; }
.av-os-points b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.av-os-points span { font-size: 15px; color: #C9C6D1; }
.av-os { background: #17171B; border: 1px solid #2A2A30; border-radius: 28px; padding: 22px; display: flex; flex-direction: column; gap: 10px; }
.av-os-h { margin: 0 0 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.av-layer { display: grid; grid-template-columns: 30px minmax(0, 1fr); gap: 4px 12px; align-items: center; padding: 16px 18px; border-radius: 14px; background: #0E0E10;
  border: 1px solid #26262C; transition: background-color .5s, border-color .5s, transform .5s cubic-bezier(.16,1,.3,1); }
.av-layer span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; color: #8F8C99; }
.av-layer b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 900; }
.av-layer em { grid-column: 2; font-style: normal; font-size: 14px; color: #B9B6C2; }
.av-layer.active { background: #D03C44; border-color: #D03C44; transform: translateX(8px); }
.av-layer.active span, .av-layer.active em { color: #FFE3E4; }

/* TEAM */
.av-cred { background: #14305E; color: #fff; padding: 80px 0; }
.av-cred-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.av-cred-badge { display: inline-flex; align-items: center; gap: 12px; margin: 0; padding: 12px 20px; border: 1px solid rgba(255,255,255,.28); border-radius: 999px;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 16px; font-weight: 700; color: #fff; }
.av-cred-badge i { width: 10px; height: 10px; background: #EC565D; }
.av-cred-lead { margin: 26px 0 0; max-width: 640px; font-size: 20px; line-height: 1.6; color: #C7CFE0; }
.av-cred-photo { margin-top: 36px; max-width: 640px; aspect-ratio: 16 / 9; border-radius: 24px; overflow: hidden; background: #1C3D73; }
.av-cred-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.av-cred-points { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.av-cred-points li { display: flex; gap: 22px; padding: 28px 0; border-top: 1px solid rgba(255,255,255,.16); }
.av-cred-points li:last-child { border-bottom: 1px solid rgba(255,255,255,.16); }
.av-cred-points span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #FF8A8E; padding-top: 6px; }
.av-cred-points h3 { margin: 0 0 8px; font-size: 26px; font-weight: 900; letter-spacing: -.8px; }
.av-cred-points p { margin: 0; font-size: 17px; line-height: 1.55; color: #C7CFE0; }

/* WHY CHOOSE */
.av-promises { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
/* Hover moves use "translate", not "transform": GSAP animates "transform" for the reveals (a shared transition made them stutter). */
.av-promise { background: #fff; border-radius: 22px; padding: 28px; min-width: 0; transition: translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.av-promise:hover { translate: 0 -4px; box-shadow: 0 24px 40px -28px rgba(0,0,0,.3); }
.av-ic { width: 44px; height: 44px; padding: 9px; border-radius: 12px; background: #111; stroke: #FF8A8E; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.av-promise h3 { margin: 16px 0 8px; font-size: 21px; font-weight: 900; letter-spacing: -.4px; }
.av-promise p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.av-promise p a { color: #C4323A; font-weight: 700; }

/* PARTNERS */
.av-logos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.av-logo { aspect-ratio: 2 / 1; border-radius: 18px; background: #fff; border: 1px solid #E4E2E8; display: flex; align-items: center; justify-content: center; padding: 16px;
  transition: border-color .35s, translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.av-logo:hover { border-color: #CFCCD6; translate: 0 -3px; box-shadow: 0 20px 36px -28px rgba(0,0,0,.3); }
.av-logo img { max-width: 80%; width: auto; display: block; }
.av-wordmark { text-align: center; }
.av-wordmark b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 28px; font-weight: 900; letter-spacing: -1px; color: #111; }
.av-wordmark small { display: block; margin-top: 4px; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; }

@media (min-width: 641px) {
  .av .av-h1 { font-size: clamp(2.875rem, 7vw, 4.5rem); }
  .av-vals { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .av-promises { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .av-logos { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .av-layer { grid-template-columns: 40px 130px minmax(0, 1fr); }
  .av-layer em { grid-column: auto; }
  .av-vmx-t { font-size: 38px; }
  .av-vmx-t.big { font-size: 72px; }
  .av-glance { padding: 30px; }
}
@media (min-width: 761px) {
  .av .av-h2 { font-size: 84px; letter-spacing: -3.6px; }
  .av-sec, .av-cred { padding: 120px 0; }
  .av-hero { padding-top: 150px; }
  .av-statement { margin-top: 96px; font-size: 44px; }
}
@media (min-width: 901px) {
  .av-hero-bg img { object-position: center; }
  .av-hero-shade { background:
    linear-gradient(90deg, rgba(14,14,16,.94) 0%, rgba(14,14,16,.86) 38%, rgba(14,14,16,.55) 64%, rgba(14,14,16,.62) 100%),
    linear-gradient(180deg, rgba(14,14,16,.7) 0%, rgba(14,14,16,0) 22%, rgba(14,14,16,0) 58%, rgba(14,14,16,.92) 82%, #0E0E10 100%); }
}
@media (min-width: 1001px) {
  .av-story, .av-os-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 64px; }
  .av-os-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .av-story-badge { left: -24px; }
  .av-tnn { grid-template-columns: 1fr 1.25fr 1fr; align-items: stretch; }
  .av-tnn-line { left: 4%; right: 4%; top: 50%; bottom: auto; width: auto; height: 3px; margin: 0; transform-origin: left; }
  .av-tnn li { padding: 36px; }
  .av-tnn li.now { transform: scale(1.04); }
  .av-vmx { padding: 140px 0 120px; }
  .av-vmx-row { grid-template-columns: 240px minmax(0, 1fr); gap: 48px; padding: 56px 0; }
  .av-vmx-t { font-size: 56px; letter-spacing: -2px; }
  .av-vmx-t.big { font-size: 132px; letter-spacing: -5px; }
  .av-logos { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .av-promises { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1101px) {
  /* .av-hero-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 56px; }  (now from 1024px, below) */
  .av-cred-grid { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 72px; }
}
/* Earlier 14-inch-only tweak, replaced by the height-aware sizes below (which also cover zoomed browsers):
@media (min-width: 1101px) and (max-height: 860px) {
  .av-hero { padding-top: 118px; }
  .av .av-h1 { font-size: clamp(2.875rem, 4.6vw, 4.25rem); }
  .av-crumbs { margin-bottom: 18px; }
  .av-hero-lead { margin: 18px 0 24px; font-size: 18px; }
  .av-glance { padding: 22px; }
  .av-kpis b { font-size: 32px; }
  .av-statement { margin-top: 36px; padding: 22px 0; font-size: 34px; }
} */
/* Laptops, desktops and landscape tablets (1024px+): two columns, and every size in the hero scales with the
   screen's height as well as its width, so the whole hero (statement line included) fits one screen on
   short and zoomed screens (e.g. 1280×620 at 150% zoom, 1366×657, 1536×730) and still fills tall ones. */
@media (min-width: 1024px) {
  .av-hero { padding-top: clamp(92px, 14vh, 150px); }
  .av-hero-grid { grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: clamp(32px, 3.6vw, 56px); }
  .av-crumbs { margin-bottom: clamp(10px, 2.4vh, 28px); }
  .av-hero .av-eyebrow { margin-bottom: clamp(8px, 1.4vh, 14px); }
  .av .av-h1 { font-size: min(5rem, 5.4vw, 9.4vh); }
  .av-hero-lead { margin: clamp(12px, 2.4vh, 26px) 0 clamp(16px, 3.2vh, 32px); font-size: clamp(16px, 2.2vh, 20px); }
  .av-hero .av-btn { min-height: clamp(46px, 6.2vh, 56px); }
  .av-glance { padding: clamp(16px, 2.8vh, 30px); border-radius: clamp(20px, 3vh, 28px); }
  .av-glance-top { margin-bottom: clamp(10px, 2vh, 20px); }
  .av-kpis > div { padding: clamp(10px, 1.7vh, 16px) 16px; }
  .av-kpis b { margin-top: clamp(4px, .8vh, 8px); font-size: clamp(26px, 4vh, 38px); }
  .av-place { margin-top: clamp(10px, 1.8vh, 18px); }
  .av-statement { margin-top: clamp(20px, 5.5vh, 96px); padding: clamp(14px, 3.4vh, 40px) 0; font-size: min(44px, 3.2vw, 4.4vh); }
}
`;

const Arrow = () => (
  <span className="av-arr" aria-hidden="true">
    →
  </span>
);

/** Two-part heading: the second part in red. */
const Title = ({ parts }: { parts: string[] }) => (
  <>
    {parts[0]} <span className="red">{parts[1]}</span>
  </>
);

/** "20+" → number that counts up from 0 plus its suffix. */
const Count = ({ text }: { text: string }) => {
  const m = text.match(/^(\D*)(\d+)(.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="av-count" data-value={m[2]}>
        {m[2]}
      </span>
      {m[3]}
    </>
  );
};

/** Splits a sentence into word spans so each can light up on scroll. */
const Words = ({ text }: { text: string }) => (
  <>
    {text.split(/(\s+)/).map((w, i) => (/^\s+$/.test(w) || !w ? <Fragment key={i}>{w}</Fragment> : <span key={i} className="av-w">{w}</span>))}
  </>
);

const ICONS: Record<string, ReactNode> = {
  spark: <path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5z" />,
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
  cycle: (
    <>
      <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  chart: <path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-6" />,
  check: <path d="M20 6 9 17l-5-5" />,
};

export default function AboutV2() {
  const scope = useRef<HTMLDivElement>(null);
  const h = A.hero;

  // Operating-system layers light up one after another (as in the HTML), unless motion is reduced.
  // Was React state, which re-rendered the whole page every 1.4s; now toggled outside React, only while on screen.
  // const [layer, setLayer] = useState(-1);
  // useEffect(() => {
  //   if (window.matchMedia(REDUCED).matches) return;
  //   const id = window.setInterval(() => setLayer((k) => (k + 1) % A.process.layers.length), 1400);
  //   return () => window.clearInterval(id);
  // }, []);
  useCycleClass(scope, ".av-os", ".av-layer", 1400, "active");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        // Hero: photo settles, copy rises after the title, the glance card slides up.
        gsap.from(".av-hero-bg img", { scale: 1.12, duration: 2.4, ease: EASE });
        gsap.from(".av-crumbs, .av-hero .av-eyebrow", { y: 16, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
        gsap.from(".av-hero-lead, .av-ctas", { y: 24, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, delay: 0.55 });
        gsap.from(".av-glance", { y: 50, opacity: 0, duration: 1.3, ease: EASE, delay: 0.5, clearProps: "transform,opacity" });
        gsap.from(".av-statement", { y: 30, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".av-statement", "top 95%") });

        // Numbers count up when their block comes into view (glance card, journey stats).
        gsap.utils.toArray<HTMLElement>(".av-count").forEach((el) => {
          const end = Number(el.dataset.value || 0);
          const o = { v: 0 };
          el.textContent = "0";
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power3.out",
            delay: el.closest(".av-glance") ? 0.7 : 0,
            scrollTrigger: once(el, "top 92%"),
            onUpdate: () => {
              el.textContent = String(Math.round(o.v));
            },
          });
        });

        // Story: paragraphs rise, the photo opens upwards, the badge pops in.
        gsap.from(".av-story-text p", { y: 30, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, scrollTrigger: once(".av-story-text") });
        gsap.from(".av-story-img", { clipPath: "inset(18% 0% 0% 0% round 28px)", duration: 1.4, ease: EASE, scrollTrigger: once(".av-story-media") });
        gsap.from(".av-story-img img", { scale: 1.15, duration: 1.8, ease: EASE, scrollTrigger: once(".av-story-media") });
        gsap.from(".av-story-badge", { y: 30, scale: 0.9, opacity: 0, duration: 1, ease: "back.out(1.6)", delay: 0.4, scrollTrigger: once(".av-story-media") });

        // Then · Now · Next: the red line draws through, the cards rise in.
        const mq = window.matchMedia("(min-width: 1001px)").matches;
        gsap.from(".av-tnn-line", { [mq ? "scaleX" : "scaleY"]: 0, duration: 1.6, ease: "power2.inOut", scrollTrigger: once(".av-tnn") });
        gsap.from(".av-tnn li", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, scrollTrigger: once(".av-tnn") });

        // What drives us: each word lights from dark grey to white (red for the emphasis) as you scroll.
        gsap.utils.toArray<HTMLElement>(".av-vmx-t").forEach((row) => {
          const words = row.querySelectorAll<HTMLElement>(".av-w");
          gsap.fromTo(
            words,
            { color: "#34343C" },
            {
              color: (_i: number, el: HTMLElement) => (el.closest("em") ? "#EC565D" : "#FFFFFF"),
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: row, start: "top 82%", end: "bottom 55%", scrub: 0.8 },
            },
          );
        });
        gsap.from(".av-vmx-k", { x: -20, opacity: 0, duration: 1, ease: EASE, stagger: 0.12, scrollTrigger: once(".av-vmx-row") });

        // Lists and cards rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform", scrollTrigger: once(trigger) });
        rise(".av-vals li", ".av-vals");
        rise(".av-os-points li", ".av-os-points", 24);
        rise(".av-os", ".av-os", 50);
        rise(".av-cred-points li", ".av-cred-points", 24);
        rise(".av-promise", ".av-promises");
        rise(".av-logo", ".av-logos", 24);
        gsap.from(".av-cred-photo", { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.4, ease: EASE, scrollTrigger: once(".av-cred-photo") });

        return () =>
          gsap.utils.toArray<HTMLElement>(".av-count").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
      });
      // Images loading late can shift the page; re-measure triggers once they're in.
      const imgs = gsap.utils.toArray<HTMLImageElement>(".av img");
      // const refresh = () => ScrollTrigger.refresh();
      // imgs.forEach((im) => !im.complete && im.addEventListener("load", refresh, { once: true }));
      const stopRefresh = refreshAfterImages(imgs);
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="av">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* A1. HERO */}
      <header className="av-hero" id="top" aria-labelledby="av-hero-title">
        <div className="av-hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={h.image} alt="" fetchPriority="high" />
        </div>
        <div className="av-hero-shade" aria-hidden="true" />
        <div className="av-wrap av-hero-grid">
          <div>
            <nav className="av-crumbs" aria-label="Breadcrumb">
              {h.crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i ? <span aria-hidden="true">/</span> : null}
                  {"href" in c && c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </Fragment>
              ))}
            </nav>
            <p className="av-eyebrow light">{h.eyebrow}</p>
            <BlurReveal as="h1" className="av-h1 display" immediate>
              <span id="av-hero-title">
                {h.title[0]} <span className="red">{h.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="av-hero-lead">{h.lead}</p>
            <div className="av-ctas">
              <a className="av-btn red" href={h.ctas[0].href}>
                {h.ctas[0].label} <Arrow />
              </a>
              <a className="av-btn ghost" href={h.ctas[1].href}>
                {h.ctas[1].label}
              </a>
            </div>
          </div>
          <aside className="av-glance" aria-label={h.glance.title}>
            <div className="av-glance-top">
              <b>{h.glance.title}</b>
              <span>{h.glance.tag}</span>
            </div>
            <div className="av-kpis">
              {h.glance.kpis.map((k) => (
                <div key={k.label}>
                  <small>{k.label}</small>
                  <b>
                    <Count text={k.value} />
                  </b>
                  <em>{k.note}</em>
                </div>
              ))}
            </div>
            <p className="av-place">{h.glance.place}</p>
          </aside>
        </div>
        <div className="av-wrap">
          <p className="av-statement">
            {h.statement[0]} <span>{h.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* A2. STORY */}
      <section className="av-sec" id="story" aria-labelledby="av-st-title">
        <div className="av-wrap av-story">
          <div>
            <p className="av-eyebrow">{A.story.eyebrow}</p>
            <BlurReveal as="h2" className="av-h2 display">
              <span id="av-st-title">
                <Title parts={A.story.title} />
              </span>
            </BlurReveal>
            <div className="av-story-text">
              {A.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="av-story-media">
            <div className="av-story-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={A.story.image} alt={A.story.imageAlt} loading="lazy" />
            </div>
            <div className="av-story-badge">
              <b>{A.story.badge.value}</b>
              <span>{A.story.badge.label}</span>
            </div>
          </div>
        </div>
      </section>

      {/* A3. THEN · NOW · NEXT */}
      <section className="av-sec grey" aria-labelledby="av-tl-title">
        <div className="av-wrap">
          <div className="av-head">
            <div>
              <p className="av-eyebrow">{A.journey.eyebrow}</p>
              <BlurReveal as="h2" className="av-h2 display">
                <span id="av-tl-title">
                  <Title parts={A.journey.title} />
                </span>
              </BlurReveal>
            </div>
            <p className="av-lead">{A.journey.lead}</p>
          </div>
          <div className="av-tnn-box">
          <span className="av-tnn-line" aria-hidden="true" />
          <ol className="av-tnn">
            {A.journey.steps.map((s) => (
              <li key={s.key} className={"stats" in s ? "now" : undefined}>
                <span className="av-tnn-k">{s.key}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                {"stats" in s && s.stats ? (
                  <div className="av-tnn-stats">
                    {s.stats.map((st) => (
                      <span key={st.label}>
                        <b>
                          <Count text={st.value} />
                        </b>
                        {st.label}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* A4. WHAT DRIVES US */}
      <section className="av-vmx" aria-labelledby="av-vm-title">
        <div className="av-wrap">
          <div style={{ marginBottom: 24 }}>
            <p className="av-eyebrow light">{A.drives.eyebrow}</p>
            <h2 className="av-sr" id="av-vm-title">
              {A.drives.srTitle}
            </h2>
          </div>
          {A.drives.rows.map((r, i) => (
            <div key={r.key} className={`av-vmx-row${i === A.drives.rows.length - 1 ? " last" : ""}`}>
              <p className="av-vmx-k">
                <span>{r.n}</span>
                {r.key}
              </p>
              <p className={`av-vmx-t${"big" in r && r.big ? " big" : ""}`}>
                <Words text={r.before} />
                <em>
                  <Words text={r.em} />
                </em>
                <Words text={r.after} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* A5. VALUES */}
      <section className="av-sec" aria-labelledby="av-va-title">
        <div className="av-wrap">
          <div className="av-head">
            <div>
              <p className="av-eyebrow">{A.values.eyebrow}</p>
              <BlurReveal as="h2" className="av-h2 display">
                <span id="av-va-title">
                  <Title parts={A.values.title} />
                </span>
              </BlurReveal>
            </div>
            <p className="av-lead">{A.values.lead}</p>
          </div>
          <ol className="av-vals">
            {A.values.items.map((v, i) => (
              <li key={v.title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{v.title}</b>
                <p>{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* A6. HOW WE RUN THE COMPANY */}
      <section className="av-sec dark" aria-labelledby="av-os-title">
        <div className="av-wrap av-os-grid">
          <div>
            <p className="av-eyebrow light">{A.process.eyebrow}</p>
            <BlurReveal as="h2" className="av-h2 display">
              <span id="av-os-title">
                <Title parts={A.process.title} />
              </span>
            </BlurReveal>
            <p className="av-lead" style={{ color: "#C9C6D1", marginTop: 20 }}>
              {A.process.lead}
            </p>
            <ul className="av-os-points">
              {A.process.points.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  <span>{p.body}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="av-os" aria-label={A.process.osTitle}>
            <p className="av-os-h">{A.process.osTitle}</p>
            {A.process.layers.map((l, i) => (
              <div key={l.title} className="av-layer" /* "active" toggled by useCycleClass (was: layer === i) */>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{l.title}</b>
                <em>{l.body}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A8. OUR TEAM */}
      <section className="av-cred" aria-labelledby="av-cr-title">
        <div className="av-wrap av-cred-grid">
          <div>
            <p className="av-cred-badge">
              <i aria-hidden="true" />
              {A.team.badge}
            </p>
            <p className="av-eyebrow light" style={{ marginTop: 32 }}>
              {A.team.eyebrow}
            </p>
            <BlurReveal as="h2" className="av-h2 display">
              <span id="av-cr-title">
                <Title parts={A.team.title} />
              </span>
            </BlurReveal>
            <p className="av-cred-lead">{A.team.lead}</p>
            <div className="av-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={A.team.image} alt={A.team.imageAlt} loading="lazy" />
            </div>
          </div>
          <ul className="av-cred-points">
            {A.team.points.map((p, i) => (
              <li key={p.title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A9. WHY CHOOSE MERIITY */}
      <section className="av-sec grey" aria-labelledby="av-wy-title">
        <div className="av-wrap">
          <div className="av-head">
            <div>
              <p className="av-eyebrow">{A.why.eyebrow}</p>
              <BlurReveal as="h2" className="av-h2 display">
                <span id="av-wy-title">
                  <Title parts={A.why.title} />
                </span>
              </BlurReveal>
            </div>
            <p className="av-lead">{A.why.lead}</p>
          </div>
          <div className="av-promises">
            {A.why.items.map((p) => (
              <div key={p.title} className="av-promise">
                <svg className="av-ic" viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[p.icon]}
                </svg>
                <h3 className="display">{p.title}</h3>
                <p>
                  {p.body}
                  {"link" in p && p.link ? (
                    <>
                      {" "}
                      <a href={p.link.href}>{p.link.label}</a>
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A10. PARTNERS & CERTIFICATIONS */}
      <section className="av-sec" aria-labelledby="av-pa-title">
        <div className="av-wrap">
          <div className="av-head">
            <div>
              <p className="av-eyebrow">{A.partners.eyebrow}</p>
              <BlurReveal as="h2" className="av-h2 display">
                <span id="av-pa-title">
                  <Title parts={A.partners.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <ul className="av-logos" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {A.partners.logos.map((l) => (
              <li key={l.name} className="av-logo">
                {l.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.src} alt={l.name} style={{ height: "h" in l ? l.h : 28 }} loading="lazy" />
                ) : (
                  <span className="av-wordmark">
                    <b>{l.name}</b>
                    {"note" in l ? <small>{l.note}</small> : null}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
