"use client";
import ServiceHero from "@/components/services/ServiceHero";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { LineChart, addChartFlow, SegIcon } from "../kit";
import { type D, Count, ok, pad, Title, Head, Quote, Extra, Facts, Why, Tools, Models, Shell, useScope, useV2Motion } from "./shared";

/**
 * E-COMMERCE, v2: "The live storefront".
 * Site design system, own concept: the hero is a live order feed (orders arriving from paid, search and email) ·
 * a marquee of the platforms we run · challenges as a receipt whose line items eat the margin · services as product tiles · the journey
 * as a conversion funnel that narrows with light flowing down · the case store with dashboard tiles and
 * sparklines · the approach as a checkout stepper · customers as five-star reviews · results dashboard.
 */
const ORDERS = [
  { item: "Linen shirt × 2", city: "Sydney", v: "$148", src: "Google Shopping" },
  { item: "Ceramic set", city: "Melbourne", v: "$96", src: "Meta ads" },
  { item: "Weekender bag", city: "Brisbane", v: "$229", src: "Email flow" },
  { item: "Gift card", city: "Perth", v: "$50", src: "Organic search" },
  { item: "Running shoes", city: "Adelaide", v: "$189", src: "Google Shopping" },
  { item: "Candle trio", city: "Hobart", v: "$72", src: "Abandoned-cart SMS" },
];
const FUNNEL = [100, 88, 76, 64];
const SPARK = ["M0 6 L20 8 L40 12 L60 11 L80 16 L100 18", "M0 18 L20 15 L40 16 L60 10 L80 7 L100 3", "M0 16 L20 14 L40 15 L60 10 L80 9 L100 5", "M0 17 L20 16 L40 12 L60 12 L80 6 L100 2"];

const CSS = `
/* Hero order feed */
.ec2-feed { position: relative; height: 252px; overflow: hidden; -webkit-mask: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%); mask: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%); }
.ec2-feed-in { display: grid; gap: 8px; animation: ec2-feed 15s cubic-bezier(.7,0,.3,1) infinite; }
@keyframes ec2-feed {
  0%, 13% { transform: translateY(0); } 16.6%, 30% { transform: translateY(-64px); } 33.3%, 46% { transform: translateY(-128px); }
  50%, 63% { transform: translateY(-192px); } 66.6%, 80% { transform: translateY(-256px); } 83.3%, 96% { transform: translateY(-320px); } 100% { transform: translateY(-384px); }
}
.ec2-o { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 12px; align-items: center; height: 56px; padding: 0 14px 0 8px; border-radius: 14px; background: rgba(26,26,30,.92);
  border: 1px solid rgba(255,255,255,.08); }
.ec2-o .ic { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: rgba(236,86,93,.16); color: #FF8A8E; }
.ec2-o .ic svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ec2-o b { display: block; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ec2-o small { display: block; font-size: 12px; color: #8F8C99; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ec2-o em { font-style: normal; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; font-size: 17px; color: #7FD39A; }
.ec2-hk { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
.ec2-hk > div { padding: 12px 14px; border-radius: 14px; background: rgba(26,26,30,.9); }
.ec2-hk small { display: block; font-size: 12px; color: #B9B6C2; }
.ec2-hk b { display: block; margin-top: 4px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; line-height: 1; }
.ec2-hk em { font-style: normal; font-size: 12px; font-weight: 700; color: #7FD39A; }

/* Platform marquee */
.ec2-mq { overflow: hidden; background: #0E0E10; border-top: 1px solid #1F1F24; padding: 22px 0 26px; }
.ec2-mq-in { display: flex; width: max-content; gap: 12px; animation: ec2-mq 45s linear infinite; }
.ec2-mq span { padding: 10px 18px; border-radius: 999px; border: 1px solid #2A2A30; color: #D6D3E0; font-size: 15px; font-weight: 700; white-space: nowrap; }
.ec2-mq span:nth-child(4n+1) { background: #D03C44; border-color: #D03C44; color: #fff; }
@keyframes ec2-mq { to { transform: translateX(-50%); } }

/* Challenge: the margin receipt */
.ec2-rc-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: start; }
.ec2-rc-grid .gm-head { display: block; margin: 0; }
.ec2-rc-grid .gm-lead { margin-top: 20px; }
.ec2-rc { position: relative; margin: 0; padding: 32px 28px 40px; background: #fff; color: #111; border-radius: 6px 6px 0 0; box-shadow: 0 40px 70px -40px rgba(14,14,16,.45);
  font-variant-numeric: tabular-nums; }
.ec2-rc::after { content: ""; position: absolute; left: 0; right: 0; bottom: -14px; height: 14px;
  background: linear-gradient(-45deg, transparent 10px, #fff 0) 0 0 / 20px 14px repeat-x, linear-gradient(45deg, transparent 10px, #fff 0) 10px 0 / 20px 14px repeat-x; }
.ec2-rc-h { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 18px; border-bottom: 2px dashed #CFCCD6; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #8F8C99; }
.ec2-rc-h b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; letter-spacing: -.02em; text-transform: none; color: #111; }
.ec2-rc-row { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; gap: 4px 14px; align-items: baseline; padding: 20px 0; border-bottom: 1px dashed #E2E0E6; }
.ec2-rc-row .q { font-size: 13px; font-weight: 800; color: #8F8C99; }
.ec2-rc-row h3 { margin: 0; font-size: clamp(20px, 1.8vw, 24px); font-weight: 900; letter-spacing: -.02em; line-height: 1.15; }
.ec2-rc-row p { grid-column: 2 / 3; margin: 0; font-size: 15.5px; line-height: 1.5; color: #5A5664; }
.ec2-rc-row .amt { grid-row: 1; grid-column: 3; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 900; color: #C4323A; white-space: nowrap; }
.ec2-rc-tot { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding-top: 22px; margin-top: 6px; border-top: 3px double #111; }
.ec2-rc-tot span { font-size: 13px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.ec2-rc-tot b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(26px, 2.6vw, 36px); font-weight: 900; letter-spacing: -.03em; color: #C4323A; }
.ec2-rc-bar { margin-top: 18px; text-align: center; font-size: 11px; letter-spacing: .3em; color: #8F8C99; }
.ec2-rc-bar i { display: block; height: 44px; margin-bottom: 8px; background: repeating-linear-gradient(90deg, #111 0 2px, transparent 2px 5px, #111 5px 6px, transparent 6px 10px, #111 10px 13px, transparent 13px 15px); }
@media (min-width: 1001px) {
  .ec2-rc-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 560px); gap: 80px; justify-content: space-between; }
  .ec2-rc-grid .ec2-rc-side { position: sticky; top: 140px; }
  .ec2-rc { padding: 40px 40px 44px; rotate: 1.2deg; }
}

/* Product tiles */
.ec2-pt { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ec2-pt a { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 22px; border-radius: 22px; background: #F2F2F3; color: #111; text-decoration: none; }
.ec2-pt a.dark { background: #0E0E10; color: #fff; }
.ec2-pt .ph { position: relative; display: grid; place-items: center; aspect-ratio: 4 / 3; border-radius: 16px; background: #fff; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 56px; font-weight: 900; letter-spacing: -.05em; color: #E2E0E6; overflow: hidden; transition: color .4s; }
.ec2-pt a.dark .ph { background: #1A1A1E; color: #2E2E35; }
.ec2-pt a:hover .ph { color: #EC565D; }
.ec2-pt .tag { position: absolute; left: 10px; top: 10px; padding: 4px 9px; border-radius: 999px; background: #0E0E10; color: #fff; font-family: Inter, system-ui, sans-serif; font-size: 10.5px;
  font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.ec2-pt a.dark .tag { background: #D03C44; }
.ec2-pt h3 { margin: 4px 0 0; font-size: 21px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; }
.ec2-pt p { margin: 0; font-size: 14.5px; line-height: 1.5; color: #5A5664; }
.ec2-pt a.dark p { color: #C9C6D1; }
.ec2-pt .add { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding: 10px 10px 10px 16px; border-radius: 12px; background: #fff; font-weight: 700; font-size: 14.5px;
  transition: background-color .3s, color .3s; }
.ec2-pt a.dark .add { background: #D03C44; }
.ec2-pt .add i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px; background: #0E0E10; color: #fff; font-style: normal; font-size: 18px; transition: rotate .4s cubic-bezier(.16,1,.3,1); }
.ec2-pt a.dark .add i { background: #fff; color: #D03C44; }
.ec2-pt a:hover .add i { rotate: 90deg; }
@media (min-width: 641px) { .ec2-pt { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .ec2-pt { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* Funnel */
.ec2-fun { display: grid; gap: 10px; }
.ec2-fr { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; width: 100%; margin: 0 auto; padding: 22px 24px; border-radius: 20px; background: #1F1F24; overflow: hidden; }
.ec2-fr:nth-child(2) { background: #26262C; } .ec2-fr:nth-child(3) { background: #2E2E35; } .ec2-fr:nth-child(4) { background: #D03C44; }
.ec2-fr::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.12), transparent); translate: -100% 0; animation: ec2-sh 3.6s ease-in-out infinite; }
.ec2-fr:nth-child(2)::after { animation-delay: .5s; } .ec2-fr:nth-child(3)::after { animation-delay: 1s; } .ec2-fr:nth-child(4)::after { animation-delay: 1.5s; }
@keyframes ec2-sh { 0% { translate: -100% 0; } 60%, 100% { translate: 100% 0; } }
.ec2-fr .n { font-size: 13px; font-weight: 800; letter-spacing: .1em; color: #FF8A8E; }
.ec2-fr:nth-child(4) .n, .ec2-fr:nth-child(4) p, .ec2-fr:nth-child(4) b { color: #FFE3E4; }
.ec2-fr h3 { margin: 0; font-size: clamp(24px, 2.2vw, 32px); font-weight: 900; letter-spacing: -.03em; }
.ec2-fr p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #C9C6D1; }
.ec2-fr b { font-size: 13px; color: #8F8C99; }
@media (min-width: 900px) {
  .ec2-fr { width: var(--w); grid-template-columns: 50px minmax(0, .8fr) minmax(0, 1.2fr) auto; align-items: center; gap: 20px; padding: 26px 32px; text-align: left; }
  .ec2-fr b { text-align: right; }
}

/* Case */
.ec2-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ec2-shot { margin: 0; border-radius: 22px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; box-shadow: 0 40px 80px -40px rgba(0,0,0,.7); }
.ec2-shot .bar { display: flex; align-items: center; gap: 6px; padding: 12px 14px; border-bottom: 1px solid #2A2A30; }
.ec2-shot .bar i { width: 10px; height: 10px; border-radius: 50%; background: #3A3A42; }
.ec2-shot .bar span { margin-left: 10px; padding: 4px 12px; border-radius: 999px; background: #0E0E10; font-size: 12px; color: #8F8C99; }
.ec2-shot .img { aspect-ratio: 16 / 10; overflow: hidden; }
.ec2-shot img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.ec2-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 48px; }
.ec2-tiles > div { padding: 22px; border-radius: 22px; background: #17171B; border: 1px solid #2A2A30; }
.ec2-tiles small { display: block; font-size: 13.5px; color: #8F8C99; }
.ec2-tiles b { display: block; margin-top: 8px; font-size: clamp(34px, 4vw, 52px); line-height: 1; font-weight: 900; letter-spacing: -.04em; }
.ec2-tiles svg { display: block; width: 100%; height: 30px; margin-top: 14px; overflow: visible; }
.ec2-tiles path { fill: none; stroke: #EC565D; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
/* Desktop: title and facts side by side, the store full width beneath, the result tiles overlapping its bottom edge. */
@media (min-width: 1001px) {
  .ec2-case { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .ec2-case > div:first-child { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 72px; align-items: end; }
  .ec2-case > div:first-child > .gm-eyebrow { grid-column: 1 / -1; }
  .ec2-case > div:first-child > .gm-lead, .ec2-case > div:first-child > .v2-facts, .ec2-case > div:first-child > .v2-link { grid-column: 2; }
  .ec2-case > div:first-child > :nth-child(2) { grid-column: 1; grid-row: 2 / span 3; align-self: start; }
  .ec2-shot .img { aspect-ratio: 21 / 9; }
  .ec2-tiles { position: relative; z-index: 2; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: -90px 40px 0; }
  .ec2-tiles > div { background: rgba(23,23,27,.92); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 30px 60px -30px rgba(0,0,0,.8); }
}

/* Checkout stepper */
.ec2-co { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ec2-co li { position: relative; padding: 26px; border-radius: 22px; background: #fff; }
.ec2-co .dot { display: grid; place-items: center; width: 48px; height: 48px; margin-bottom: 18px; border-radius: 50%; background: #0E0E10; color: #fff; font-weight: 900; font-size: 16px;
  box-shadow: 0 0 0 8px #F2F2F3; position: relative; z-index: 1; }
.ec2-co li:last-child .dot { background: #D03C44; }
.ec2-co .s { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ec2-co h3 { margin: 6px 0 8px; font-size: 24px; font-weight: 900; letter-spacing: -.02em; }
.ec2-co p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.ec2-track { display: none; }
@media (min-width: 1001px) {
  .ec2-co { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
  .ec2-co li { padding: 0 8px 0 0; background: transparent; }
  .ec2-track { display: block; position: absolute; left: 24px; right: 24px; top: 23px; height: 3px; border-radius: 2px; background: #DEDCE3; overflow: hidden; }
  .ec2-track i { display: block; height: 100%; background: #EC565D; transform-origin: left; }
}

/* Reviews */
.ec2-rv { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ec2-rv article { display: flex; flex-direction: column; gap: 12px; padding: 30px; border-radius: 24px; background: #fff; }
.ec2-rv .stars { color: #EC565D; font-size: 18px; letter-spacing: 3px; }
.ec2-rv .says { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 24px; line-height: 1.15; font-weight: 800; letter-spacing: -.02em; }
.ec2-rv .who { display: flex; align-items: center; gap: 12px; margin-top: 6px; padding-top: 16px; border-top: 1px solid #E6E4EA; }
.ec2-rv .ic { display: grid; place-items: center; flex: 0 0 auto; width: 44px; height: 44px; border-radius: 50%; background: #0E0E10; color: #fff; }
.ec2-rv .ic svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ec2-rv h3 { margin: 0; font-size: 19px; font-weight: 900; letter-spacing: -.02em; }
.ec2-rv .who small { display: block; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #C4323A; }
.ec2-rv p.b { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.ec2-rv .v2-plats { margin-top: auto; padding-top: 6px; }
.ec2-rv .verified { display: inline-flex; gap: 6px; align-items: center; font-size: 12.5px; font-weight: 700; color: #2E9E62; }
@media (min-width: 1001px) { .ec2-rv { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Results */
.ec2-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ec2-cc { margin: 0; padding: 26px; border-radius: 26px; background: #17171B; border: 1px solid #2A2A30; }
.ec2-cc .ix-chart { --ix-dot-fill: #17171B; }
.ec2-res .gm-lift-card { background: #17171B; border: 1px solid #2A2A30; }
/* Results as an analytics app: sidebar, top bar, KPI tiles, then the chart. */
.ec2-app { display: grid; grid-template-columns: minmax(0, 1fr); border-radius: 26px; overflow: hidden; background: #131317; border: 1px solid #2A2A30; }
.ec2-side { display: none; }
.ec2-main { padding: 20px; display: grid; gap: 16px; }
.ec2-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
.ec2-bar b { font-size: 18px; }
.ec2-tabs { display: flex; gap: 4px; padding: 4px; border-radius: 12px; background: #0E0E10; }
.ec2-tabs span { padding: 7px 12px; border-radius: 9px; font-size: 12.5px; font-weight: 700; color: #8F8C99; }
.ec2-tabs span.on { background: #26262C; color: #fff; }
.ec2-kt { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ec2-k { padding: 20px; border-radius: 18px; background: #1A1A1F; border: 1px solid #26262C; }
.ec2-k .t { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #FF8A8E; }
.ec2-k h3 { margin: 6px 0 14px; font-size: 18px; font-weight: 800; }
.ec2-k .now { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
.ec2-k .now b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(36px, 3.6vw, 50px); line-height: 1; font-weight: 900; letter-spacing: -.04em; }
.ec2-k .now em { font-style: normal; padding: 4px 9px; border-radius: 999px; background: rgba(61,214,140,.14); color: #3DD68C; font-size: 12.5px; font-weight: 800; }
.ec2-k .was { margin-top: 8px; font-size: 13.5px; color: #8F8C99; }
.ec2-k .was s { color: #B9B6C2; }
.ec2-k .meter { height: 6px; margin-top: 14px; border-radius: 3px; background: #26262C; overflow: hidden; }
.ec2-k .meter i { display: block; height: 100%; border-radius: 3px; background: #EC565D; transform-origin: left; }
.ec2-main .ec2-cc { border: 0; background: #1A1A1F; }
@media (min-width: 761px) { .ec2-kt { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1001px) {
  .ec2-app { grid-template-columns: 220px minmax(0, 1fr); }
  .ec2-side { display: flex; flex-direction: column; gap: 4px; padding: 24px 16px; border-right: 1px solid #26262C; background: #0E0E10; }
  .ec2-side b { padding: 0 10px 18px; font-size: 15px; }
  .ec2-side span { padding: 10px 12px; border-radius: 10px; font-size: 14px; font-weight: 600; color: #8F8C99; }
  .ec2-side span.on { background: #1A1A1F; color: #fff; }
  .ec2-main { padding: 28px; gap: 20px; }
}
`;

const BAG = <path d="M6 7h12l-1 13H7L6 7Zm3 0V5a3 3 0 0 1 6 0v2" />;

export default function Ecommerce({ data: d }: { data: D }) {
  const scope = useScope();

  useV2Motion(scope, (once) => {
    gsap.fromTo(".ec2-rc", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 -20px 0)", duration: 1.6, ease: "power2.inOut", scrollTrigger: once(".ec2-rc", "top 80%") });
    gsap.from(".ec2-rc-row, .ec2-rc-tot", { x: -16, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.18, delay: 0.5, scrollTrigger: once(".ec2-rc", "top 80%") });
    gsap.from(".ec2-fr", { scaleX: 0.4, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".ec2-fun") });
    gsap.from(".ec2-shot", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".ec2-shot") });
    gsap.from(".ec2-shot img", { scale: 1.08, duration: 1.8, ease: EASE, scrollTrigger: once(".ec2-shot") });
    gsap.fromTo(".ec2-tiles path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", stagger: 0.15, delay: 0.3, scrollTrigger: once(".ec2-tiles") });
    const co = gsap.timeline({ scrollTrigger: once(".ec2-co", "top 80%") });
    co.from(".ec2-track i", { scaleX: 0, duration: 2, ease: "power1.inOut" }).from(".ec2-co .dot", { scale: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.55 }, 0);
    const res = gsap.timeline({ scrollTrigger: once(".ec2-res", "top 78%") });
    res.from(".ec2-app", { y: 60, opacity: 0, duration: 1, ease: EASE }).from(".ec2-res .v2-bar", { scaleX: 0, duration: 1.4, ease: "power3.out", stagger: 0.3 }, 0.8);
    addChartFlow(scope.current?.querySelector<SVGSVGElement>(".ec2-cc .ix-chart") ?? null, res);
  });

  const snap = d.hero.snap;
  const plats = Array.from(new Set(d.tools.groups.flatMap((g) => g.items)));
  return (
    <Shell scope={scope} css={CSS} cls="ec2">
      <ServiceHero
        data={d.hero}
        aside={
          <aside className="v2-glass" aria-label={snap.title}>
            <div className="v2-glass-top">
              <b>{snap.title}</b>
              <span className="v2-pill">
                <i className="v2-live v2-loop" aria-hidden="true" /> Live orders
              </span>
            </div>
            <div className="ec2-feed" aria-hidden="true">
              <div className="ec2-feed-in v2-loop">
                {[...ORDERS, ...ORDERS.slice(0, 4)].map((o, i) => (
                  <div key={i} className="ec2-o">
                    <span className="ic">
                      <svg viewBox="0 0 24 24">{BAG}</svg>
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <b>{o.item}</b>
                      <small>
                        {o.city} · via {o.src}
                      </small>
                    </span>
                    <em>{o.v}</em>
                  </div>
                ))}
              </div>
            </div>
            <div className="ec2-hk">
              {ok(snap.kpis).map((k) => (
                <div key={k.k}>
                  <small>{k.k}</small>
                  <b>
                    <Count text={k.v} />
                  </b>
                  {k.d ? <em>{k.d}</em> : null}
                </div>
              ))}
            </div>
            <a className="v2-link" style={{ marginTop: 16, fontSize: 15 }} href={snap.link.href}>
              {snap.link.label}
            </a>
          </aside>
        }
      />

      {/* Platforms marquee */}
      <div className="ec2-mq" aria-hidden="true">
        <div className="ec2-mq-in v2-loop">
          {[...plats, ...plats].map((p, i) => (
            <span key={i}>{p}</span>
          ))}
        </div>
      </div>

      {/* Challenge: the margin receipt (each problem is a line item eating the margin) */}
      <section className="gm-sec grey" aria-labelledby="ec2-p">
        <div className="gm-wrap ec2-rc-grid">
          <div className="ec2-rc-side">
            <Head id="ec2-p" eyebrow={d.challenge.eyebrow} title={d.challenge.title} lead={d.challenge.lead} />
          </div>
          <figure className="ec2-rc">
            <div className="ec2-rc-h">
              <b>Your order margin</b>
              <span>Receipt · this month</span>
            </div>
            {d.challenge.items.map((p, i) => (
              <div key={p.title} className="ec2-rc-row">
                <span className="q">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <span className="amt" aria-hidden="true">
                  − margin
                </span>
                <p>{p.body}</p>
              </div>
            ))}
            <div className="ec2-rc-tot">
              <span>Margin left</span>
              <b>Shrinking</b>
            </div>
            <div className="ec2-rc-bar" aria-hidden="true">
              <i />
              MERIITY · FIX THE LEAKS
            </div>
          </figure>
        </div>
      </section>

      {/* Services: product tiles */}
      <section className="gm-band" aria-labelledby="ec2-w">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="ec2-w" eyebrow={d.services.eyebrow} title={d.services.title} lead={d.services.lead} />
            <div className="ec2-pt" data-rise="40">
              {d.services.items.map((s, i) => (
                <a key={s.title} href={s.href} className={`sl${s.dark ? " dark sl-dark" : ""}`}>
                  <span className="ph" aria-hidden="true">
                    <span className="tag">{s.tag}</span>
                    {pad(i)}
                  </span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="add">
                    {d.services.more} <i aria-hidden="true">+</i>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey: funnel */}
      <section className="gm-sec dark" aria-labelledby="ec2-j">
        <div className="gm-wrap">
          <Head id="ec2-j" light eyebrow={d.journey.eyebrow} title={d.journey.title} lead={d.journey.lead} />
          <div className="ec2-fun v2-loop" aria-label={d.journey.label}>
            {d.journey.stages.map((s, i) => (
              <div key={s.title} className="ec2-fr" style={{ ["--w" as string]: `${FUNNEL[i % 4]}%` }}>
                <span className="n">{pad(i)}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case */}
      <section className="gm-sec dark" id="case" aria-labelledby="ec2-c" style={{ borderTop: "1px solid #1F1F24" }}>
        <div className="gm-wrap">
          <div className="ec2-case">
            <div>
              <p className="gm-eyebrow light">{d.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ec2-c">
                  <Title parts={d.caseStudy.title} red="red" />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {d.caseStudy.lead}
              </p>
              <Facts d={d.caseStudy} />
            </div>
            <figure className="ec2-shot">
              {d.caseStudy.imageKind === "site" ? (
                <div className="bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  {d.caseStudy.link ? <span>{d.caseStudy.link.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span> : null}
                </div>
              ) : null}
              <div className="img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.caseStudy.image} alt={d.caseStudy.imageAlt} loading="lazy" />
              </div>
            </figure>
          </div>
          <div className="ec2-tiles" data-rise="30">
            {ok(d.caseStudy.kpis).map((k, i) => (
              <div key={k.k}>
                <small>{k.k}</small>
                <b>
                  <Count text={k.v} />
                </b>
                <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d={SPARK[i % 4]} />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach: checkout stepper */}
      <section className="gm-sec grey" aria-labelledby="ec2-a">
        <div className="gm-wrap">
          <div className="gm-head">
            <div>
              <p className="gm-eyebrow">{d.approach.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 small display">
                <span id="ec2-a">{d.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="gm-lead">{d.approach.lead}</p>
          </div>
          <div style={{ position: "relative" }}>
          <span className="ec2-track" aria-hidden="true">
            <i />
          </span>
          <ol className="ec2-co">
            {d.approach.steps.map((s, i) => (
              <li key={s.title}>
                <span className="dot" aria-hidden="true">
                  {i === d.approach.steps.length - 1 ? "✓" : i + 1}
                </span>
                <span className="s">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Segments: reviews */}
      <section className="gm-sec grey" aria-labelledby="ec2-s" style={{ paddingTop: 0 }}>
        <div className="gm-wrap">
          <Head id="ec2-s" eyebrow={d.segments.eyebrow} title={d.segments.title} lead={d.segments.lead} />
          <div className="ec2-rv" data-rise="40">
            {d.segments.items.map((s) => (
              <article key={s.title} className="sl">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  <span className="verified">✓ {s.label}</span>
                </div>
                <p className="says">{s.says}</p>
                <p className="b">{s.body}</p>
                <div className="who">
                  <span className="ic" aria-hidden="true">
                    <SegIcon icon={s.icon} />
                  </span>
                  <h3 className="display">{s.title}</h3>
                </div>
                <div className="v2-plats">
                  {s.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Results dashboard */}
      <section className="gm-sec dark" aria-labelledby="ec2-r">
        <div className="gm-wrap">
          <Head id="ec2-r" light eyebrow={d.results.eyebrow} title={d.results.title} lead={d.results.lead} />
          <div className="ec2-res ec2-app">
            <nav className="ec2-side" aria-hidden="true">
              <b>Store analytics</b>
              <span className="on">Overview</span>
              <span>Acquisition</span>
              <span>Conversion</span>
              <span>Retention</span>
            </nav>
            <div className="ec2-main">
              <div className="ec2-bar">
                <b>Overview</b>
                <span className="ec2-tabs" aria-hidden="true">
                  <span>30 days</span>
                  <span>90 days</span>
                  <span className="on">6 months</span>
                </span>
              </div>
              <div className="ec2-kt">
                {ok(d.results.lifts).map((r) => (
                  <article key={r.title} className="ec2-k">
                    <span className="t">{r.tag}</span>
                    <h3>{r.title}</h3>
                    <div className="now">
                      <b>
                        <Count text={r.after} />
                      </b>
                      <em>With Meriity</em>
                    </div>
                    <p className="was" style={{ margin: "8px 0 0" }}>
                      Before: <s>{r.before}</s>
                    </p>
                    <div className="meter" aria-hidden="true">
                      <i className="v2-bar" style={{ width: `${r.afterW}%` }} />
                    </div>
                  </article>
                ))}
              </div>
              <figure className="ec2-cc">
                <div className="v2-glass-top">
                  <b>{d.results.chart.title}</b>
                  <span className="v2-pill">
                    <i className="v2-live v2-loop" aria-hidden="true" /> Live
                  </span>
                </div>
                <LineChart c={d.results.chart} id="ec2-chart" />
              </figure>
            </div>
          </div>
          <Quote q={d.results.quote} />
          <Extra e={d.results.extra} />
        </div>
      </section>

      <Why d={d.why} />
      <Tools d={d.tools} variant="stack" />
      <Models d={d.models} />
    </Shell>
  );
}
