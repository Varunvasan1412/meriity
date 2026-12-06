"use client";
import { useRef } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { refreshAfterImages } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, Title, pad, ok, countUps, SegIcon, LineChart, CHART_CSS, addChartFlow, type Kpi } from "./kit";

/**
 * HEALTHCARE & CLINICS: "Care, booked."
 * A light, calm, clinical design (soft blue-white, navy type, coral accents, generous rounded shapes), unlike the
 * dark Law Firms page. Signature motion: an appointment book in the hero whose week fills with bookings, a care
 * pathway drawn as a heartbeat line with a pulse travelling along it, and vital-sign style figures.
 * Content: the client's meriity-industry-healthcare.html, every section kept.
 */
const CSS = `
.hc { --navy: #14305E; --ink: #0F1B2D; --soft: #F3F7FB; --line: #DCE5F0; --muted: #5B6678; --coral: #EC565D; --coral-d: #C4323A;
  color: var(--ink); background: #fff; }
.hc-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.hc-eyebrow { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 18px; font-size: 13px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.hc-eyebrow::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--coral); box-shadow: 0 0 0 4px rgba(236,86,93,.18); }
.hc .hc-h2 { margin: 0; font-size: clamp(2.3rem, 4.6vw, 3.9rem); line-height: 1; letter-spacing: -.04em; color: var(--navy); }
.hc .ix-red { color: var(--coral); }
.hc-lead { margin: 18px 0 0; max-width: 54ch; font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.6; color: var(--muted); }
.hc-sec { padding: 96px 0; }
.hc-sec.soft { background: var(--soft); }
.hc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 999px; font-weight: 700; font-size: 17px;
  text-decoration: none; transition: background-color .3s, color .3s, border-color .3s; }
.hc-btn.red { background: #D03C44; color: #fff; }
.hc-btn.red:hover { background: #B8323A; }
.hc-btn.line { border: 1.5px solid var(--navy); color: var(--navy); }
.hc-btn.line:hover { background: var(--navy); color: #fff; }
.hc-btn span { transition: translate .45s cubic-bezier(.16,1,.3,1); }
.hc-btn:hover span { translate: 4px 0; }

/* HERO: light, photo in an arch, a live appointment book and the clinic's "vitals". */
.hc-hero { position: relative; overflow: hidden; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center;
  padding: 116px 0 40px; background: radial-gradient(80% 70% at 85% 20%, #E3ECF7 0%, rgba(227,236,247,0) 70%), linear-gradient(180deg, #F7FAFD 0%, #EEF3F9 100%); }
.hc-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.hc-crumbs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; font-size: 14px; color: var(--muted); }
.hc-crumbs a { color: var(--navy); text-decoration: none; }
.hc-crumbs a:hover { color: var(--coral-d); }
.hc .hc-h1 { margin: 0; font-size: clamp(2.8rem, 6.2vw, 5.6rem); line-height: .95; letter-spacing: -.045em; color: var(--navy); }
.hc-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.hc-vitals-h { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; margin: 34px 0 12px; font-size: 13px; font-weight: 700; color: var(--muted); }
.hc-vitals-h a { color: var(--coral-d); text-decoration: none; }
.hc-vitals { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.hc-vital { background: #fff; border: 1px solid var(--line); border-radius: 18px; padding: 14px 16px; }
.hc-vital small { display: block; font-size: 12.5px; color: var(--muted); }
.hc-vital b { display: block; margin-top: 4px; font-size: clamp(24px, 2.2vw, 30px); line-height: 1; letter-spacing: -.03em; color: var(--navy); }
.hc-vital em { display: block; margin-top: 4px; font-style: normal; font-size: 12.5px; font-weight: 700; color: #1E9E62; }
.hc-visual { position: relative; }
.hc-arch { position: relative; aspect-ratio: 4 / 4.4; max-height: 70vh; margin-left: auto; width: min(100%, 520px); border-radius: 260px 260px 36px 36px; overflow: hidden;
  background: #DCE5F0; box-shadow: 0 40px 80px -50px rgba(20,48,94,.55); }
.hc-arch img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hc-book { position: absolute; left: 0; bottom: 6%; width: min(84%, 360px); background: #fff; border-radius: 22px; padding: 16px 16px 14px;
  box-shadow: 0 30px 60px -30px rgba(20,48,94,.5); border: 1px solid var(--line); }
.hc-book-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; }
.hc-book-top b { font-size: 14px; color: var(--navy); }
.hc-book-top span { font-size: 12px; font-weight: 700; color: #1E9E62; }
.hc-days { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
.hc-day > small { display: block; text-align: center; font-size: 11px; font-weight: 700; color: var(--muted); margin-bottom: 6px; }
.hc-slot { height: 18px; border-radius: 6px; background: #EEF3F9; margin-bottom: 5px; position: relative; overflow: hidden; }
.hc-slot i { position: absolute; inset: 0; background: var(--coral); border-radius: 6px; transform: scaleX(0); transform-origin: left; }
.hc-statement { position: relative; margin: 48px 0 0; padding-top: 24px; border-top: 1px solid var(--line); font-size: clamp(1.4rem, 2.6vw, 2.4rem); line-height: 1.05;
  letter-spacing: -.03em; font-weight: 900; color: var(--muted); }
.hc-statement span { color: var(--navy); }
@media (min-width: 640px) { .hc-vitals { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (min-width: 1024px) {
  .hc-hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 56px; }
  .hc-arch { aspect-ratio: auto; height: min(64vh, 600px); }
}
@media (min-width: 1024px) and (max-height: 860px) {
  .hc-hero { padding: 104px 0 28px; }
  .hc .hc-h1 { font-size: clamp(2.6rem, 5vw, 4.4rem); }
  .hc-lead { margin-top: 14px; }
  .hc-ctas { margin-top: 22px; }
  .hc-vitals-h { margin-top: 22px; }
  .hc-vital { padding: 10px 14px; }
  .hc-statement { margin-top: 28px; padding-top: 16px; font-size: clamp(1.3rem, 2.2vw, 2rem); }
  .hc-arch { height: min(60vh, 520px); }
}
/* Short laptop screens (1366×657, 1280×620): tighter still so the whole hero fits in one screen. */
@media (min-width: 1024px) and (max-height: 760px) {
  .hc-hero { padding: 88px 0 14px; }
  .hc-crumbs { margin-bottom: 10px; font-size: 13px; }
  .hc .hc-h1 { font-size: clamp(2.3rem, 4.1vw, 3.5rem); }
  .hc-lead { margin-top: 10px; font-size: 1rem; line-height: 1.5; }
  .hc-ctas { margin-top: 16px; }
  .hc-ctas a { min-height: 46px; }
  .hc-vitals-h { margin: 14px 0 8px; }
  .hc-vital { padding: 8px 12px; border-radius: 14px; }
  .hc-vital b { font-size: 22px; }
  .hc-statement { margin-top: 14px; padding-top: 10px; font-size: clamp(1.1rem, 1.7vw, 1.5rem); }
  .hc-arch { height: min(66vh, 460px); }
}

/* CHALLENGE: heading column + four "symptom" cards. */
.hc-chal { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.hc-symptoms { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.hc-symptom { position: relative; border-radius: 24px; padding: 26px; background: var(--soft); border: 1px solid var(--line); }
.hc-symptom span { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #fff; border: 1.5px solid var(--coral); font-size: 13px; font-weight: 800; color: var(--coral-d); }
.hc-symptom h3 { margin: 16px 0 8px; font-size: 22px; letter-spacing: -.02em; color: var(--navy); }
.hc-symptom p { margin: 0; font-size: 16px; line-height: 1.55; color: var(--muted); }
@media (min-width: 700px) { .hc-symptoms { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .hc-chal { grid-template-columns: minmax(0, .9fr) minmax(0, 1.2fr); gap: 64px; align-items: start; } .hc-chal-head { position: sticky; top: 120px; } }

/* SERVICES: a care plan, one row per service. */
.hc-plan { margin-top: 44px; border-radius: 30px; background: #fff; border: 1px solid var(--line); overflow: hidden; }
.hc-plan a { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px 24px; align-items: center; padding: 22px 24px; text-decoration: none; color: var(--ink);
  border-top: 1px solid var(--line); }
.hc-plan a:first-child { border-top: 0; }
.hc-plan a.dark { background: var(--navy); color: #fff; }
.hc-plan-tag { justify-self: start; padding: 6px 12px; border-radius: 999px; background: var(--soft); font-size: 11.5px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.hc-plan a.dark .hc-plan-tag { background: rgba(255,255,255,.12); color: #FFB3B6; }
.hc-plan h3 { margin: 0; font-size: 22px; letter-spacing: -.02em; }
.hc-plan p { margin: 0; font-size: 16px; line-height: 1.5; color: var(--muted); }
.hc-plan a.dark p { color: #C7CFE0; }
.hc-plan em { font-style: normal; font-weight: 700; color: var(--coral-d); white-space: nowrap; }
.hc-plan a.dark em { color: #FFB3B6; }
.hc-plan em span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
.hc-plan a:hover em span { translate: 4px 0; }
@media (min-width: 900px) { .hc-plan a { grid-template-columns: 140px minmax(0, .9fr) minmax(0, 1.4fr) auto; padding: 26px 34px; } }

/* JOURNEY: the care pathway, a heartbeat line with four stages. */
.hc-path { position: relative; margin-top: 48px; }
.hc-ecg { display: none; width: 100%; height: 90px; overflow: visible; }
.hc-ecg path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.hc-ecg .base { stroke: var(--line); stroke-width: 3; }
.hc-ecg .beat { stroke: var(--coral); stroke-width: 3.5; }
.hc-ecg .pulse { fill: var(--coral); opacity: 0; }
.hc-stages { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.hc-stage { background: #fff; border-radius: 24px; padding: 24px; border: 1px solid var(--line); }
.hc-stage small { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--coral-d); }
.hc-stage h3 { margin: 8px 0 8px; font-size: 26px; letter-spacing: -.03em; color: var(--navy); }
.hc-stage p { margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--muted); }
.hc-stage b { display: block; margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--line); font-size: 13px; color: var(--navy); }
@media (min-width: 700px) { .hc-stages { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .hc-ecg { display: block; margin-bottom: 18px; } .hc-stages { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; } }

/* CASE STUDY: light, photo with a floating rating, figures as vital tiles. */
.hc-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.hc-photo { position: relative; border-radius: 32px; overflow: hidden; aspect-ratio: 4 / 3; background: #DCE5F0; }
.hc-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hc-photo.site img { object-position: 0 0; }
.hc-photo-badge { position: absolute; left: 18px; bottom: 18px; background: #fff; border-radius: 16px; padding: 12px 16px; box-shadow: 0 20px 40px -24px rgba(20,48,94,.6); }
.hc-photo-badge b { display: block; font-size: 26px; line-height: 1; color: var(--navy); }
.hc-photo-badge small { font-size: 12.5px; color: var(--muted); }
.hc-facts { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0; padding: 0; list-style: none; }
.hc-facts li { padding: 8px 14px; border-radius: 999px; background: var(--soft); border: 1px solid var(--line); font-size: 14px; color: var(--ink); }
.hc-facts li b { color: var(--coral-d); font-weight: 700; margin-right: 6px; }
.hc-link { color: var(--navy); font-weight: 700; text-decoration: underline; text-decoration-color: var(--coral); text-underline-offset: 5px; }
.hc-figs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 48px; }
.hc-fig { border-radius: 22px; padding: 22px; background: #fff; border: 1px solid var(--line); border-top: 4px solid var(--coral); }
.hc-fig b { display: block; font-size: clamp(34px, 3.6vw, 48px); line-height: 1; letter-spacing: -.04em; color: var(--navy); }
.hc-fig span { display: block; margin-top: 10px; font-size: 15px; line-height: 1.4; color: var(--muted); }
@media (min-width: 1024px) { .hc-case { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; } .hc-figs { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* APPROACH: treatment plan, four steps along a track. */
.hc-plan2 { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.hc-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; counter-reset: s; }
.hc-steps li { display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 16px; align-items: start; background: var(--soft); border-radius: 22px; padding: 20px; }
.hc-steps li > span { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 18px; background: var(--navy); color: #fff; font-weight: 800; }
.hc-steps small { font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.hc-steps b { display: block; margin: 4px 0; font-size: 20px; color: var(--navy); }
.hc-steps p { margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--muted); }
@media (min-width: 1024px) { .hc-plan2 { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 64px; align-items: start; } }

/* SEGMENTS: patient profiles with a speech bubble. */
.hc-profiles { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 44px; }
.hc-profile { display: flex; flex-direction: column; gap: 12px; border-radius: 28px; padding: 28px; background: #fff; border: 1px solid var(--line); }
.hc-avatar { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: var(--soft); color: var(--navy); border: 2px solid #fff; box-shadow: 0 0 0 2px var(--line); }
.hc-avatar svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.hc-profile small { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--coral-d); }
.hc-profile h3 { margin: 0; font-size: 24px; letter-spacing: -.02em; color: var(--navy); }
.hc-profile p { margin: 0; font-size: 16px; line-height: 1.5; color: var(--muted); }
.hc-bubble { position: relative; margin: 6px 0 4px; padding: 14px 16px; border-radius: 18px 18px 18px 4px; background: var(--navy); color: #fff; font-weight: 800; font-size: 17px; }
.hc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; }
.hc-chips span { padding: 6px 12px; border-radius: 999px; background: var(--soft); font-size: 13px; font-weight: 600; color: var(--navy); }
@media (min-width: 1024px) { .hc-profiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RESULTS: light chart card + lifts as soft gauges. */
.hc-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 44px; }
.hc-chart-card { margin: 0; border-radius: 28px; padding: 26px; background: #fff; border: 1px solid var(--line);
  --ix-grid: #E3EAF3; --ix-axis: #7A8597; --ix-area: rgba(236,86,93,.10); --ix-line: #EC565D; --ix-dot-fill: #fff; --ix-dot-ring: #fff; --ix-v1: #14305E; --ix-v2: #C4323A; }
.hc-chart-card > b { display: block; margin-bottom: 10px; color: var(--navy); }
.hc-lifts { display: grid; gap: 16px; }
.hc-lift { border-radius: 28px; padding: 26px; background: var(--navy); color: #fff; display: flex; flex-direction: column; justify-content: center; }
.hc-lift small { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FFB3B6; }
.hc-lift h3 { margin: 6px 0 18px; font-size: 24px; letter-spacing: -.02em; }
.hc-meter { display: grid; grid-template-columns: 96px minmax(0, 1fr) auto; gap: 12px; align-items: center; font-size: 14px; color: #C7CFE0; }
.hc-meter + .hc-meter { margin-top: 12px; }
.hc-meter > i { display: block; height: 12px; border-radius: 99px; background: rgba(255,255,255,.12); overflow: hidden; }
.hc-meter > i > i { display: block; height: 100%; border-radius: 99px; background: #8FA3C7; transform-origin: left; }
.hc-meter.after > i > i { background: var(--coral); }
.hc-meter b { font-size: 20px; color: #fff; }
.hc-meter.after b { color: #FF8A8E; font-size: 26px; }
.hc-quote { margin: 20px 0 0; border-radius: 28px; padding: 32px; background: var(--soft); }
.hc-quote blockquote { margin: 0 0 20px; font-size: clamp(1.15rem, 1.8vw, 1.5rem); line-height: 1.4; color: var(--navy); }
.hc-quote mark { background: none; font-weight: 700; color: var(--navy); box-shadow: inset 0 -.14em 0 rgba(236,86,93,.6); }
.hc-quote figcaption { display: flex; align-items: center; gap: 12px; font-size: 15px; color: var(--muted); }
.hc-quote figcaption img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.hc-quote figcaption b { display: block; color: var(--navy); }
@media (min-width: 1024px) { .hc-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } .hc-chart-card { padding: 32px; } }

/* WHY: navy band with three check cards. */
.hc-why { background: var(--navy); color: #fff; padding: 96px 0; }
.hc-why .hc-h2 { color: #fff; }
.hc-why .hc-lead { color: #C7CFE0; }
.hc-badge { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 26px; padding: 10px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,.28); font-weight: 700; font-size: 15px; }
.hc-badge::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--coral); }
.hc-checks { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-top: 44px; }
.hc-check { border-radius: 24px; padding: 26px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); }
.hc-check i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--coral); color: #fff; font-style: normal; font-weight: 900; }
.hc-check h3 { margin: 16px 0 8px; font-size: 22px; letter-spacing: -.02em; }
.hc-check p { margin: 0; font-size: 16px; line-height: 1.55; color: #C7CFE0; }
@media (min-width: 900px) { .hc-checks { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* TOOLS + MODELS */
.hc-tools { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 40px; }
.hc-tools > div { border-radius: 22px; padding: 22px; background: #fff; border: 1px solid var(--line); }
.hc-tools h3 { margin: 0 0 12px; font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--navy); }
@media (min-width: 640px) { .hc-tools { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .hc-tools { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.hc-models { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 44px; align-items: stretch; }
.hc-model { position: relative; display: flex; flex-direction: column; gap: 10px; border-radius: 30px; padding: 32px 28px; background: #fff; border: 1px solid var(--line); }
.hc-model.featured { background: var(--navy); color: #fff; border-color: var(--navy); }
.hc-model-badge { position: absolute; top: -13px; left: 28px; padding: 6px 12px; border-radius: 999px; background: #D03C44; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.hc-model h3 { margin: 0; font-size: 28px; letter-spacing: -.03em; color: var(--navy); }
.hc-model.featured h3 { color: #fff; }
.hc-model small { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--coral-d); }
.hc-model.featured small { color: #FFB3B6; }
.hc-model p { margin: 0; font-size: 16px; line-height: 1.5; color: var(--muted); }
.hc-model.featured p { color: #C7CFE0; }
.hc-model ul { list-style: none; margin: 6px 0 18px; padding: 16px 0 0; border-top: 1px solid var(--line); display: grid; gap: 10px; flex: 1; }
.hc-model.featured ul { border-color: rgba(255,255,255,.16); }
.hc-model li { position: relative; padding-left: 26px; font-size: 15.5px; }
.hc-model li::before { content: "✓"; position: absolute; left: 0; color: var(--coral); font-weight: 900; }
.hc-model .hc-btn { width: 100%; }
.hc-model.featured .hc-btn.line { border-color: rgba(255,255,255,.6); color: #fff; }
@media (min-width: 1024px) { .hc-models { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 761px) { .hc-sec, .hc-why { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .hc-sec, .hc-why { padding: 96px 0; } }
`;

function Head({ id, eyebrow, title, lead, light }: { id: string; eyebrow: string; title: string[]; lead?: string; light?: boolean }) {
  return (
    <div>
      <p className="hc-eyebrow" style={light ? { color: "#FFB3B6" } : undefined}>
        {eyebrow}
      </p>
      <BlurReveal as="h2" className="hc-h2 display">
        <span id={id}>
          <Title parts={title} />
        </span>
      </BlurReveal>
      {lead ? <p className="hc-lead">{lead}</p> : null}
    </div>
  );
}

export default function HealthcarePage({ data: D }: { data: IndustryPageData }) {
  const scope = useRef<HTMLDivElement>(null);
  useSpotlight(scope);
  const H = D.hero;
  const lifts = ok(D.results.lifts);
  const rating = D.caseStudy.kpis.find((k) => /★|rating/i.test(k.v + k.k));

  useGSAP(
    () => {
      const root = scope.current!;
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        const undoCounts = countUps(root, (el) => (el.closest(".hc-hero") ? 1 : 0));

        // Hero: copy rises, the arch photo settles, the appointment book slides up, then the week fills with bookings.
        gsap.from(".hc-crumbs, .hc-hero .hc-eyebrow, .hc-hero .hc-lead, .hc-ctas, .hc-vitals-h, .hc-vital, .hc-statement", {
          y: 24, opacity: 0, duration: 1, ease: EASE, stagger: 0.06, delay: 0.2,
        });
        gsap.from(".hc-arch", { y: 40, opacity: 0, duration: 1.3, ease: EASE, delay: 0.1 });
        gsap.from(".hc-arch img", { scale: 1.15, duration: 2.2, ease: EASE });
        gsap.from(".hc-book", { y: 40, opacity: 0, duration: 1.1, ease: EASE, delay: 0.6 });
        const slots = gsap.utils.toArray<HTMLElement>(".hc-slot i");
        const order = slots.map((_, i) => i).sort((a, b) => ((a * 7) % 11) - ((b * 7) % 11));
        const week = gsap.timeline({ repeat: -1, repeatDelay: 1.4, delay: 1.2 });
        order.forEach((k, j) => week.to(slots[k], { scaleX: 1, duration: 0.35, ease: "power2.out" }, j * 0.22));
        week.to(slots, { scaleX: 0, duration: 0.5, ease: "power2.in", stagger: 0.01 }, "+=1.6");
        ScrollTrigger.create({ trigger: ".hc-hero", start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? week.play() : week.pause()) });

        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".hc-symptom", ".hc-symptoms");
        rise(".hc-plan a", ".hc-plan", 24);
        rise(".hc-stage", ".hc-stages", 30);
        rise(".hc-facts li, .hc-link", ".hc-facts", 16);
        rise(".hc-fig", ".hc-figs", 30);
        rise(".hc-steps li", ".hc-steps", 30);
        rise(".hc-profile", ".hc-profiles", 40);
        rise(".hc-check", ".hc-checks", 30);
        rise(".hc-tools > div", ".hc-tools", 24);
        rise(".hc-model", ".hc-models", 40);
        gsap.from(".hc-photo", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".hc-photo") });
        gsap.from(".hc-photo img", { scale: 1.1, duration: 1.8, ease: EASE, scrollTrigger: once(".hc-photo") });
        gsap.from(".hc-photo-badge", { y: 20, opacity: 0, duration: 0.8, ease: "back.out(1.8)", delay: 0.6, scrollTrigger: once(".hc-photo") });

        // Care pathway: the heartbeat draws across, then a pulse keeps travelling along it.
        const beat = root.querySelector<SVGPathElement>(".hc-ecg .beat");
        const pulse = root.querySelector<SVGCircleElement>(".hc-ecg .pulse");
        if (beat && pulse && getComputedStyle(root.querySelector(".hc-ecg")!).display !== "none") {
          const L = beat.getTotalLength();
          gsap.set(beat, { strokeDasharray: L, strokeDashoffset: L });
          const p = { t: 0 };
          const travel = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.6 });
          travel
            .set(pulse, { opacity: 1 })
            .to(p, {
              t: 1, duration: 3.2, ease: "none",
              onUpdate: () => {
                const pt = beat.getPointAtLength(L * p.t);
                pulse.setAttribute("cx", pt.x.toFixed(1));
                pulse.setAttribute("cy", pt.y.toFixed(1));
              },
            })
            .set(pulse, { opacity: 0 });
          gsap.to(beat, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", scrollTrigger: once(".hc-path"), onComplete: () => void travel.play() });
          ScrollTrigger.create({ trigger: ".hc-path", start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? travel.progress() > 0 && travel.play() : travel.pause()) });
        }

        // Results: chart card rises and the line flows month by month; the gauges fill.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".hc-res", start: "top 78%", toggleActions: "play none none none" } });
        res.from(".hc-chart-card", { y: 60, opacity: 0, duration: 1, ease: EASE }).from(".hc-lift", { y: 60, opacity: 0, duration: 1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.2)
          .from(".hc-meter > i > i", { scaleX: 0, duration: 1.3, ease: "power3.out", stagger: 0.2 }, 0.8);
        addChartFlow(root.querySelector<SVGSVGElement>(".hc-chart-card .ix-chart"), res);
        if (root.querySelector(".hc-quote")) gsap.from(".hc-quote", { y: 40, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".hc-quote", "top 88%") });
        return () => undoCounts();
      });
      const stop = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(root.querySelectorAll("img")));
      return () => {
        stop();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="hc">
      <style dangerouslySetInnerHTML={{ __html: CSS + CHART_CSS + SPOTLIGHT_CSS }} />

      {/* HERO */}
      <header className="hc-hero" id="top" aria-labelledby="hc-title">
        <div className="hc-wrap hc-hero-grid">
          <div>
            <nav className="hc-crumbs" aria-label="Breadcrumb">
              {H.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? <span aria-hidden="true" style={{ marginRight: 8 }}>/</span> : null}
                  {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </nav>
            <p className="hc-eyebrow">{H.eyebrow}</p>
            <BlurReveal as="h1" className="hc-h1 display" immediate>
              <span id="hc-title">
                <Title parts={H.title} />
              </span>
            </BlurReveal>
            <p className="hc-lead">{H.lead}</p>
            <div className="hc-ctas">
              <a className="hc-btn red" href={H.ctas[0].href}>
                {H.ctas[0].label} <span aria-hidden="true">→</span>
              </a>
              <a className="hc-btn line" href={H.ctas[1].href}>
                {H.ctas[1].label}
              </a>
            </div>
            <div className="hc-vitals-h">
              <span>{H.snap.title}</span>
              <a href={H.snap.link.href}>{H.snap.link.label}</a>
            </div>
            <div className="hc-vitals">
              {ok<Kpi>(H.snap.kpis).map((k) => (
                <div key={k.k} className="hc-vital">
                  <small>{k.k}</small>
                  <b>
                    <Count text={k.v} />
                  </b>
                  {k.d ? <em>{k.d}</em> : null}
                </div>
              ))}
            </div>
          </div>
          <div className="hc-visual">
            <div className="hc-arch">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={H.bg} alt="" fetchPriority="high" />
            </div>
            <div className="hc-book" aria-hidden="true">
              <div className="hc-book-top">
                <b>Appointments this week</b>
                <span>● Booking online</span>
              </div>
              <div className="hc-days">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
                  <div key={d} className="hc-day">
                    <small>{d}</small>
                    {[0, 1, 2, 3].map((s) => (
                      <div key={s} className="hc-slot">
                        <i />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="hc-wrap">
          <p className="hc-statement display">
            {H.statement[0]} <span>{H.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* CHALLENGE */}
      <section className="hc-sec" aria-labelledby="hc-p">
        <div className="hc-wrap hc-chal">
          <div className="hc-chal-head">
            <Head id="hc-p" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          </div>
          <div className="hc-symptoms">
            {D.challenge.items.map((p, i) => (
              <div key={p.title} className="hc-symptom">
                <span>{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES: the care plan */}
      <section className="hc-sec soft" aria-labelledby="hc-w">
        <div className="hc-wrap">
          <Head id="hc-w" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
          <div className="hc-plan">
            {D.services.items.map((s) => (
              <a key={s.title} href={s.href} className={s.dark ? "dark sl sl-dark" : "sl"}>
                <span className="hc-plan-tag">{s.tag}</span>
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

      {/* JOURNEY: the care pathway */}
      <section className="hc-sec" aria-labelledby="hc-j">
        <div className="hc-wrap">
          <Head id="hc-j" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <div className="hc-path" aria-label={D.journey.label}>
            <svg className="hc-ecg" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
              <path className="base" d="M0 60 H1200" />
              <path
                className="beat"
                d="M0 60 H90 l18 -38 l20 64 l16 -26 H390 l18 -38 l20 64 l16 -26 H690 l18 -38 l20 64 l16 -26 H990 l18 -38 l20 64 l16 -26 H1200"
              />
              <circle className="pulse" r="6" cx="0" cy="60" />
            </svg>
            <ol className="hc-stages">
              {D.journey.stages.map((s, i) => (
                <li key={s.title} className="hc-stage">
                  <small>Stage {pad(i)}</small>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <b>{s.kpi}</b>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="hc-sec soft" id="case" aria-labelledby="hc-case">
        <div className="hc-wrap">
          <div className="hc-case">
            <figure className={`hc-photo${D.caseStudy.imageKind === "site" ? " site" : ""}`} style={{ margin: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
              {rating ? (
                <figcaption className="hc-photo-badge">
                  <b>{rating.v}</b>
                  <small>{rating.k}</small>
                </figcaption>
              ) : null}
            </figure>
            <div>
              <Head id="hc-case" eyebrow={D.caseStudy.eyebrow} title={D.caseStudy.title} lead={D.caseStudy.lead} />
              <ul className="hc-facts">
                {D.caseStudy.facts.map((f) => (
                  <li key={f.k}>
                    <b>{f.k}</b>
                    {f.v}
                  </li>
                ))}
              </ul>
              {D.caseStudy.link ? (
                <a className="hc-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                  {D.caseStudy.link.label}
                </a>
              ) : null}
            </div>
          </div>
          <div className="hc-figs">
            {ok<Kpi>(D.caseStudy.kpis).map((k) => (
              <div key={k.k} className="hc-fig">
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

      {/* APPROACH */}
      <section className="hc-sec" aria-labelledby="hc-ap">
        <div className="hc-wrap hc-plan2">
          <div>
            <p className="hc-eyebrow">{D.approach.eyebrow}</p>
            <BlurReveal as="h2" className="hc-h2 display">
              <span id="hc-ap">{D.approach.title}</span>
            </BlurReveal>
            <p className="hc-lead">{D.approach.lead}</p>
          </div>
          <ol className="hc-steps">
            {D.approach.steps.map((s, i) => (
              <li key={s.title}>
                <span>{pad(i)}</span>
                <div>
                  <small>{s.stage.replace(/^\d+\s*·\s*/, "")}</small>
                  <b className="display">{s.title}</b>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEGMENTS: patient profiles */}
      <section className="hc-sec soft" aria-labelledby="hc-sg">
        <div className="hc-wrap">
          <Head id="hc-sg" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="hc-profiles">
            {D.segments.items.map((s) => (
              <article key={s.title} className="hc-profile sl">
                <span className="hc-avatar">
                  <SegIcon icon={s.icon} />
                </span>
                <small>{s.label}</small>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <p className="hc-bubble">{s.says}</p>
                <div className="hc-chips">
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
      <section className="hc-sec" aria-labelledby="hc-rs">
        <div className="hc-wrap">
          <Head id="hc-rs" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="hc-res">
            <figure className="hc-chart-card">
              <b>{D.results.chart.title}</b>
              <LineChart c={D.results.chart} id="hc-ch" />
            </figure>
            <div className="hc-lifts">
              {lifts.map((r) => (
                <article key={r.title} className="hc-lift">
                  <small>{r.tag}</small>
                  <h3 className="display">{r.title}</h3>
                  <div className="hc-meter">
                    <span>Before</span>
                    <i>
                      <i style={{ width: `${r.beforeW}%` }} />
                    </i>
                    <b>
                      <Count text={r.before} />
                    </b>
                  </div>
                  <div className="hc-meter after">
                    <span>With Meriity</span>
                    <i>
                      <i style={{ width: `${r.afterW}%` }} />
                    </i>
                    <b>
                      <Count text={r.after} />
                    </b>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {D.results.quote ? (
            <figure className="hc-quote">
              <blockquote>
                {D.results.quote.before}
                <mark>{D.results.quote.highlight}</mark>
                {D.results.quote.after}
              </blockquote>
              <figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {D.results.quote.photo ? <img src={D.results.quote.photo} alt="" loading="lazy" /> : null}
                <span>
                  <b>{D.results.quote.name}</b>
                  {D.results.quote.role}
                </span>
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {/* WHY MERIITY */}
      <section className="hc-why" aria-labelledby="hc-cr">
        <div className="hc-wrap">
          <p className="hc-badge">{D.why.badge}</p>
          <Head id="hc-cr" light eyebrow={D.why.eyebrow} title={D.why.title} lead={D.why.lead} />
          <div className="hc-checks">
            {D.why.points.map((p) => (
              <div key={p.title} className="hc-check">
                <i aria-hidden="true">✓</i>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="hc-sec soft" aria-labelledby="hc-tl">
        <div className="hc-wrap">
          <Head id="hc-tl" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          <div className="hc-tools">
            {D.tools.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <div className="hc-chips">
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE TO START */}
      <section className="hc-sec" id="models" aria-labelledby="hc-m">
        <div className="hc-wrap">
          <Head id="hc-m" eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="hc-models">
            {D.models.items.map((m) => (
              <article key={m.name} className={`hc-model sl${m.featured ? " featured sl-dark" : ""}`}>
                {m.badge ? <span className="hc-model-badge">{m.badge}</span> : null}
                <h3 className="display">{m.name}</h3>
                <small>{m.type}</small>
                <p>{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`hc-btn ${m.featured ? "red" : "line"}`} href="#contact">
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
