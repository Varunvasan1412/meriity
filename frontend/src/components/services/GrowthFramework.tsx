"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { growthFramework as F } from "@/content/growthFramework";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import BlurReveal from "@/components/motion/BlurReveal";
import ServiceHero from "./ServiceHero";
import { SERVICE_CSS } from "./serviceStyles";
import { usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/**
 * The Meriity Growth Framework page (/growth-framework), built from the client's meriity-growth-framework.html (26 Nov)
 * on the shared service-page system. Page-specific pieces: the four-stage wheel in the hero, tactics vs strategy paths,
 * the four stages with a sticky stage nav, principles, strategy-to-execution rows, the services matrix, the working
 * timeline, and the "find your starting point" picker (which also fills the contact form's stage).
 *
 * Smoothness rules (see components/motion/perf.ts): transform + opacity motion only, hover lifts on `translate`,
 * cycles run outside React and only on screen, looping CSS pauses off-screen.
 */
const GW_CSS = `
/* Hero: the framework wheel (sits where the photo goes on other service pages) */
.gw-wheel { position: relative; margin: 0 auto; width: min(100%, 420px); aspect-ratio: 1; }
/* (Was: a chunky CSS dashed border for the orbit, and segments that simply flipped grey -> red.)
   Now: the HTML's fine dotted orbit with its direction arrow, turning slowly (a rotating layer, so it stays smooth),
   and each stage sweeps in red around the ring in turn; once Scale completes the core pulses and the cycle resets. */
.gw-wheel > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
/* (Was: the orbit spun on its own every 30s, so the arrow and the red sweep were never in step.)
   Now GSAP turns it, in the same timeline as the sweep: the arrow travels just ahead of each red arc and waits with it. */
/* .gw-orbit { position: absolute; inset: 0; animation: gwSpin 30s linear infinite; } */
.gw-orbit { position: absolute; inset: 0; transform: rotate(2deg); }
.gw-orbit svg { display: block; width: 100%; height: 100%; overflow: visible; }
.gw-orbit circle { fill: none; stroke: #3A3A42; stroke-width: 1.5; stroke-dasharray: 4 8; }
.gw-orbit path { fill: none; stroke: #8F8C99; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
@keyframes gwSpin { to { transform: rotate(360deg); } }
.gw-wheel .seg { fill: none; stroke: #26262C; stroke-width: 34; }
.gw-wheel .fill { fill: none; stroke: #D03C44; stroke-width: 34; }
.gw-core { position: absolute; inset: 27%; border-radius: 50%; background: #17171B; border: 1px solid #2E2E35; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #fff; }
.gw-core span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 2px; color: #FF8A8E; }
.gw-core b { margin-top: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(18px, 5vw, 24px); line-height: 1.1; font-weight: 900; letter-spacing: -.6px; max-width: 150px; }
.gw-wl span { position: absolute; display: flex; align-items: center; gap: 8px; padding: 7px 11px; border-radius: 999px; background: #17171B; border: 1px solid #2E2E35; color: #fff;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; transition: background-color .5s, border-color .5s; }
.gw-wl em { font-style: normal; font-size: 12px; color: #FF8A8E; transition: color .5s; }
.gw-wl span:nth-child(1) { top: 6%; right: -2%; }
.gw-wl span:nth-child(2) { bottom: 6%; right: -2%; }
.gw-wl span:nth-child(3) { bottom: 6%; left: -2%; }
.gw-wl span:nth-child(4) { top: 6%; left: -2%; }
.gw-wl span { transition: background-color .5s, border-color .5s, scale .5s cubic-bezier(.34,1.56,.64,1); }
.gw-wl span.on { background: #D03C44; border-color: #D03C44; scale: 1.08; }
.gw-wl span.on em { color: #fff; }

/* Tactics vs strategy */
.gw-paths { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.gw-path { min-width: 0; background: #F2F2F3; border-radius: 28px; padding: 24px; }
.gw-path.good { background: #0E0E10; color: #fff; }
.gw-pk { margin: 0 0 18px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #5A5664; }
.gw-path.good .gw-pk { color: #FF8A8E; }
.gw-draw { width: 100%; height: auto; display: block; }
.gw-draw .ln { fill: none; stroke-width: 4; stroke-linecap: round; }
.gw-draw .ln.grey { stroke: #8F8C99; }
.gw-draw .ln.red { stroke: #EC565D; }
.gw-draw { overflow: visible; }
.gw-draw .ms { fill: #fff; stroke: #EC565D; stroke-width: 3; }
/* The "pen" that draws each line: hidden until it moves (and for reduced motion). */
.gw-draw .head { fill: #fff; stroke: #8F8C99; stroke-width: 3; opacity: 0; }
.gw-draw .halo { fill: rgba(143,140,153,.25); opacity: 0; }
.gw-path.good .gw-draw .head { stroke: #EC565D; }
.gw-path.good .gw-draw .halo { fill: rgba(236,86,93,.28); }
.gw-path.good .gw-tags span { transition: background-color .4s, color .4s; }
.gw-path.good .gw-tags span.on { background: #D03C44; color: #fff; }
.gw-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.gw-tags span { padding: 8px 14px; border-radius: 999px; background: #fff; font-size: 14px; font-weight: 600; }
.gw-path.good .gw-tags span { background: #1F1F24; color: #fff; }
.gw-out { margin: 22px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 24px; font-weight: 900; letter-spacing: -.5px; }
.gw-path.good .gw-out { color: #FF8A8E; }

/* The four stages, with a stage nav that stays in view on wide screens */
.gw-stg-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; align-items: start; }
.gw-stg-nav { position: relative; display: flex; flex-wrap: wrap; gap: 16px; }
.gw-stg-nav a { display: flex; gap: 10px; align-items: baseline; padding: 6px 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 900; letter-spacing: -.4px;
  color: #A9A6B2; text-decoration: none; transition: color .3s; }
.gw-stg-nav a em { font-style: normal; font-size: 13px; color: inherit; }
.gw-stg-nav a.on { color: #111; }
.gw-stg-nav a.on em { color: #C4323A; }
.gw-stg-bar { display: none; position: absolute; left: 0; top: 12px; bottom: 12px; width: 3px; border-radius: 2px; background: #D9D7DE; overflow: hidden; }
.gw-stg-bar i { display: block; width: 100%; height: 100%; border-radius: 2px; background: #EC565D; transform-origin: top center; transform: scaleY(.25); transition: transform .6s ease; }
.gw-stg-list { display: flex; flex-direction: column; gap: 20px; min-width: 0; }
.gw-stg { background: #fff; border-radius: 26px; padding: 26px; transition: box-shadow .5s; }
.gw-stg.on { box-shadow: 0 30px 60px -40px rgba(0,0,0,.35); }
.gw-stg-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-items: start; padding-bottom: 24px; border-bottom: 1px solid #E4E2E8; }
.gw-stg-n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 44px; line-height: .9; font-weight: 900; letter-spacing: -2px; color: #EC565D; }
.gw-stg h3 { margin: 0; font-size: 32px; line-height: 1; font-weight: 900; letter-spacing: -1.2px; }
.gw-stg-q { margin: 10px 0 0; font-size: 18px; line-height: 1.45; color: #5A5664; }
.gw-stg-when { justify-self: start; padding: 8px 14px; border-radius: 999px; background: #F2F2F3; font-size: 13px; font-weight: 700; white-space: nowrap; }
.gw-stg-cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; padding-top: 24px; }
.gw-stg-k { margin: 0 0 12px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gw-stg-cols ul { list-style: none; margin: 0; padding: 0; }
.gw-stg-cols li { position: relative; padding: 8px 0 8px 18px; border-top: 1px solid #ECEBEF; font-size: 15px; line-height: 1.45; }
.gw-stg-cols li::before { content: ""; position: absolute; left: 0; top: 15px; width: 7px; height: 7px; background: #EC565D; }
.gw-tools { display: flex; flex-wrap: wrap; gap: 8px; }
.gw-tools span { padding: 7px 12px; border-radius: 8px; background: #0E0E10; color: #fff; font-size: 13px; font-weight: 600; }
.gw-loop { display: flex; align-items: center; gap: 12px; margin: 12px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 800; }
.gw-loop span { display: flex; flex: none; width: 40px; height: 40px; border-radius: 50%; background: #D03C44; color: #fff; align-items: center; justify-content: center; font-size: 20px; animation: gwSpin 6s linear infinite; }

/* Principles */
.gw-prins { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
/* (Was: the card lifted 4px and a red bar wiped across its top edge.)
   Now, more restrained: a soft light follows the cursor inside the card, and the border picks up the brand red only
   near the cursor. Nothing moves or resizes; only opacity changes, and the light position is two CSS variables. */
/* .gw-prin { position: relative; background: #17171B; border: 1px solid #2A2A30; border-radius: 24px; padding: 28px; overflow: hidden; transition: border-color .35s, translate .35s cubic-bezier(.16,1,.3,1); }
.gw-prin::before { content: ""; position: absolute; left: 0; top: 0; height: 3px; width: 100%; background: #EC565D; transform: scaleX(0); transform-origin: left center; transition: transform .5s ease; }
.gw-prin:hover { border-color: #3A3A42; translate: 0 -4px; }
.gw-prin:hover::before { transform: scaleX(1); } */
.gw-prin { --mx: 50%; --my: 0%; position: relative; isolation: isolate; background: #17171B; border: 1px solid #2A2A30; border-radius: 24px; padding: 28px; overflow: hidden; transition: border-color .4s; }
.gw-prin::before, .gw-prin::after { content: ""; position: absolute; pointer-events: none; opacity: 0; transition: opacity .45s ease; }
/* the light inside the card */
.gw-prin::before { inset: 0; z-index: -1; background: radial-gradient(360px circle at var(--mx) var(--my), rgba(236,86,93,.12), rgba(236,86,93,.04) 40%, transparent 70%); }
/* the border, lit only around the cursor (a 1px ring masked out of a gradient) */
.gw-prin::after { inset: -1px; border-radius: inherit; padding: 1px; background: radial-gradient(240px circle at var(--mx) var(--my), rgba(255,138,142,.9), rgba(236,86,93,.35) 35%, transparent 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.gw-prin span { transition: color .4s; }
@media (hover: hover) {
  .gw-prin:hover { border-color: #33333A; }
  .gw-prin:hover::before, .gw-prin:hover::after { opacity: 1; }
  .gw-prin:hover span { color: #FF8A8E; }
}
.gw-prin span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 44px; font-weight: 900; letter-spacing: -1.5px; color: #EC565D; }
.gw-prin h3 { margin: 14px 0 10px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.6px; }
.gw-prin p { margin: 0; font-size: 16px; line-height: 1.55; color: #C9C6D1; }

/* Strategy into execution */
.gw-s2e { border-top: 2px solid #111; }
.gw-s2e-h { display: none; }
.gw-s2e-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 24px 0; border-top: 1px solid #E4E2E8; align-items: center; }
.gw-s2e-row b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; line-height: 1.15; font-weight: 900; letter-spacing: -.5px; }
.gw-s2e-row p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.gw-s2e-row em { justify-self: start; font-style: normal; font-weight: 700; font-size: 17px; padding: 12px 16px; border-radius: 12px; background: #F2F2F3; }

/* Services across the framework */
.gw-mx-wrap { background: #fff; border-radius: 28px; padding: 16px 20px 24px; overflow-x: auto; }
.gw-mx { width: 100%; border-collapse: collapse; min-width: 640px; }
.gw-mx th, .gw-mx td { padding: 20px 12px; border-bottom: 1px solid #E4E2E8; text-align: center; }
.gw-mx thead th { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #5A5664; }
.gw-mx tbody th { text-align: left; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 800; }
.gw-mx tbody th a { color: #111; text-decoration: none; transition: color .3s; }
.gw-mx tbody th a:hover { color: #C4323A; }
.gw-mx-tag { margin-left: 8px; padding: 4px 8px; border-radius: 999px; background: #D03C44; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: .5px; text-transform: uppercase; vertical-align: middle; }
.gw-d { display: inline-block; width: 18px; height: 18px; border-radius: 50%; vertical-align: middle; }
.gw-d.lead { background: #D03C44; }
.gw-d.sup { border: 3px solid #D03C44; }
.gw-mx-legend { display: flex; flex-wrap: wrap; gap: 12px 28px; margin: 18px 0 0; font-size: 14px; color: #5A5664; }
.gw-mx-legend span { display: flex; align-items: center; gap: 8px; }
.gw-mx-legend .gw-d { width: 14px; height: 14px; }
.gw-mx-legend .gw-d.sup { border-width: 2px; }

/* Working with Meriity: timeline + promises */
.gw-tl-box { position: relative; }
.gw-tl { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; position: relative; }
.gw-tl-line { display: none; position: absolute; left: 0; right: 0; top: 9px; height: 3px; border-radius: 2px; background: #EC565D; transform-origin: left center; }
.gw-tl li { position: relative; padding-left: 34px; }
.gw-tl-dot { position: absolute; left: 0; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 4px solid #EC565D; }
/* 1 Dec (testers): line-height 20px = the dot's height, so "DAY 1", "WEEK 2"… sit level with the centre of their dot on phones. */
.gw-tl-w { display: block; line-height: 20px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.gw-tl b { display: block; margin: 8px 0 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; letter-spacing: -.5px; }
.gw-tl p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.gw-promises { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-top: 48px; }
.gw-promise { min-width: 0; background: #F2F2F3; border-radius: 22px; padding: 28px; }
.gw-ic { display: flex; width: 44px; height: 44px; padding: 10px; border-radius: 12px; background: #111; color: #FF8A8E; }
.gw-ic svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.gw-promise h3 { margin: 16px 0 8px; font-size: 21px; font-weight: 900; letter-spacing: -.4px; }
.gw-promise p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }

/* Find your starting point */
.gw-finder { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: stretch; }
.gw-opts { display: flex; flex-direction: column; gap: 12px; }
.gw-opts button { text-align: left; padding: 20px 22px; border-radius: 18px; background: #17171B; border: 1px solid #2A2A30; color: #E6E4EA; font: inherit; font-size: 17px; line-height: 1.45; cursor: pointer;
  transition: background-color .3s, border-color .3s, color .3s, translate .3s cubic-bezier(.16,1,.3,1); }
.gw-opts button:hover { border-color: #5A5664; translate: 4px 0; }
.gw-opts button.on { background: #fff; color: #111; border-color: #fff; font-weight: 600; }
.gw-opts button:focus-visible { outline: 3px solid #FF8A8E; outline-offset: 3px; }
.gw-result { background: #D03C44; color: #fff; border-radius: 24px; padding: 28px; display: flex; flex-direction: column; justify-content: center; }
.gw-result-in { animation: gwFlash .5s ease; }
@keyframes gwFlash { 0% { transform: scale(.98); opacity: .6; } 100% { transform: none; opacity: 1; } }
.gw-fk { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FFE3E4; }
.gw-result h3 { margin: 10px 0 14px; font-size: 40px; line-height: 1; font-weight: 900; letter-spacing: -2px; }
.gw-result p { margin: 0 0 28px; font-size: 18px; line-height: 1.55; color: #FFF2F2; }
/* .gw-result .gm-btn { align-self: flex-start; background: #0E0E10; color: #fff; }
   1 Dec (testers): on phones "Book a Growth Assessment →" wrapped inside a button with no top/bottom padding. */
.gw-result .gm-btn { align-self: flex-start; max-width: 100%; padding: 14px 24px; line-height: 1.3; text-align: center; background: #0E0E10; color: #fff; }
@media (max-width: 640px) { .gw-result { padding: 24px 20px; } .gw-result .gm-btn { align-self: stretch; } }
.gw-result .gm-btn:hover { background: #000; }

@media (min-width: 641px) {
  .gw-wl span { padding: 9px 14px; font-size: 15px; }
  .gw-path { padding: 36px; }
  .gw-prins, .gw-promises { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gw-tl { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 40px; }
  .gw-tl li { padding-left: 0; padding-top: 34px; }
  .gw-stg { padding: 34px; }
  .gw-stg-head { grid-template-columns: auto minmax(0, 1fr) auto; gap: 24px; }
  .gw-stg-n { font-size: 64px; }
  .gw-stg h3 { font-size: 40px; }
  .gw-mx-wrap { padding: 16px 32px 28px; }
  .gw-result { padding: 40px; }
  .gw-result h3 { font-size: 56px; }
}
@media (min-width: 901px) {
  .gw-paths, .gw-finder { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gw-stg-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
  .gw-s2e-h, .gw-s2e-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1fr); gap: 40px; }
  .gw-s2e-h { padding: 18px 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
  .gw-s2e-row { padding: 28px 0; }
  .gw-s2e-row b, .gw-s2e-row p { position: relative; }
  .gw-s2e-row b::after, .gw-s2e-row p::after { content: "→"; position: absolute; right: -28px; top: 50%; transform: translateY(-50%); color: #EC565D; font-weight: 900; }
  .gw-s2e-row b { font-size: 24px; }
}
@media (min-width: 1001px) {
  .gw-prins { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .gw-promises { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 64px; }
  .gw-tl { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px; }
  .gw-tl-line { display: block; }
  /* Stage nav on the left, staying in view while the four stages scroll past. */
  .gw-stg-grid { grid-template-columns: 240px minmax(0, 1fr); gap: 56px; }
  .gw-stg-nav { position: sticky; top: 120px; flex-direction: column; flex-wrap: nowrap; gap: 6px; padding-left: 22px; }
  .gw-stg-nav a { padding: 12px 0; font-size: 24px; letter-spacing: -.6px; }
  .gw-stg-bar { display: block; }
  .gw-stg { padding: 40px; border-radius: 28px; scroll-margin-top: 120px; }
}
/* Laptops and up: the wheel follows the screen height so the hero fits on short and zoomed screens. */
@media (min-width: 1024px) {
  .gw-wheel { width: min(100%, 460px, 58vh); }
  .gw-core span { font-size: clamp(11px, 1.6vh, 13px); }
  .gw-core b { font-size: clamp(16px, 2.8vh, 24px); }
  .gw-wl span { padding: clamp(6px, 1vh, 9px) clamp(10px, 1.6vh, 14px); font-size: clamp(12px, 1.9vh, 15px); }
}
@media (prefers-reduced-motion: reduce) {
  .gw-orbit, .gw-loop span { animation: none !important; }
  .gw-result-in { animation: none; }
}
`;

const ICONS: Record<string, ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
  chart: <path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-6" />,
  lines: <path d="M4 6h16M4 12h10M4 18h7" />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
};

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
/** "692+": the number counts up from 0, suffix kept. */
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

/** Hero panel: four stages around one core; the lit stage moves round the wheel. */
function Wheel() {
  const W = F.wheel;
  return (
    <figure className="gw-wheel" aria-label={W.label}>
      <div className="gw-orbit" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="186" />
          {/* chevron tip sits exactly at the top (x = 200), so its angle is the orbit's rotation */}
          <path d="M190 8 l10 6 -10 6" />
        </svg>
      </div>
      {/* Grey ring of four segments, with a red copy of each on top that the animation sweeps in turn.
          Without motion the red copies are simply full, as in the HTML's static version. */}
      <svg viewBox="0 0 400 400" aria-hidden="true">
        {[-88, 2, 92, 182].map((r) => (
          <circle key={`s${r}`} className="seg" cx="200" cy="200" r="148" strokeDasharray="222 708" transform={`rotate(${r} 200 200)`} />
        ))}
        {[-88, 2, 92, 182].map((r) => (
          <circle key={`f${r}`} className="fill" cx="200" cy="200" r="148" strokeDasharray="222 708" transform={`rotate(${r} 200 200)`} />
        ))}
      </svg>
      <div className="gw-core">
        <span>{W.core.tag}</span>
        <b>{W.core.title}</b>
      </div>
      <div className="gw-wl">
        {W.stages.map((s, i) => (
          <span key={s}>
            <em>{pad(i)}</em>
            {s}
          </span>
        ))}
      </div>
    </figure>
  );
}

/** "Find your starting point": the only part of the page in React state, so picking re-renders just this. */
function Finder() {
  const D = F.finder;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false);
  const r = D.options[i];
  // The HTML writes the chosen stage into the contact form's hidden "stage" field.
  useEffect(() => {
    if (!picked) return;
    const input = document.getElementById("fw-stage") as HTMLInputElement | null;
    if (input) input.value = r.stage;
  }, [picked, r.stage]);
  return (
    <div className="gw-finder">
      <div className="gw-opts" role="radiogroup" aria-label={D.label}>
        {D.options.map((o, k) => (
          <button
            key={o.n}
            type="button"
            role="radio"
            aria-checked={k === i}
            className={k === i ? "on" : undefined}
            onClick={() => {
              setI(k);
              setPicked(true);
            }}
          >
            {o.say}
          </button>
        ))}
      </div>
      <div className="gw-result" aria-live="polite">
        {/* keyed by the pick, so the little settle animation replays on every change */}
        <div key={i} className={picked ? "gw-result-in" : undefined} style={{ display: "flex", flexDirection: "column" }}>
          <p className="gw-fk">
            {D.kicker} <b>{r.n}</b>
          </p>
          <h3 className="display">{r.stage}</h3>
          <p>{r.body}</p>
          <a className="gm-btn" href={r.cta.href}>
            {r.cta.label}
          </a>
        </div>
      </div>
    </div>
  );
}

export default function GrowthFramework() {
  const scope = useRef<HTMLDivElement>(null);
  // (The wheel used to cycle with useCycleClass; it now runs a GSAP sweep, see useGSAP below.)
  // useCycleClass(scope, ".gw-wheel svg", "circle", 1800);
  // useCycleClass(scope, ".gw-wl", "span", 1800);
  usePauseOffscreen(scope, ".gw-wheel, .gw-loop");

  // Stage nav follows the stage in the middle of the screen; the red bar fills to it.
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const links: HTMLAnchorElement[] = Array.from(root.querySelectorAll<HTMLAnchorElement>(".gw-stg-nav a"));
    const stages: HTMLElement[] = Array.from(root.querySelectorAll<HTMLElement>(".gw-stg"));
    const bar = root.querySelector<HTMLElement>(".gw-stg-bar i");
    const setOn = (k: number) => {
      links.forEach((a, j) => a.classList.toggle("on", j === k));
      stages.forEach((s, j) => s.classList.toggle("on", j === k));
      if (bar) bar.style.transform = `scaleY(${(k + 1) / stages.length})`;
    };
    setOn(0);
    const io = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))), {
      rootMargin: "-45% 0px -50% 0px",
    });
    stages.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Principle cards: the hover light follows the cursor (two CSS variables; no React re-render).
  const spotlight = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -110 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        // ---- Hero wheel ----------------------------------------------------------------------------------
        // Entrance: the grey ring draws itself round, labels and core pop in. Then (paused while off screen) the
        // arrow travels round continuously and the red follows it; each stage's label lights while the arrow is in it.
        const fills = gsap.utils.toArray<SVGCircleElement>(".gw-wheel .fill");
        const labels = gsap.utils.toArray<HTMLElement>(".gw-wl span");
        const EMPTY = "0 930";
        if (fills.length === 4) {
          gsap.set(fills, { attr: { "stroke-dasharray": EMPTY } });
          gsap.from(".gw-wheel .seg", { attr: { "stroke-dasharray": EMPTY }, duration: 1.2, ease: "power3.out", stagger: 0.12, delay: 0.35 });
          gsap.from(".gw-core", { scale: 0.85, opacity: 0, duration: 1, ease: "back.out(1.5)", delay: 0.45, clearProps: "transform,opacity" });
          gsap.from(labels, { opacity: 0, y: 10, duration: 0.8, ease: "back.out(1.8)", stagger: 0.1, delay: 0.7, clearProps: "transform,opacity" });
          const setOn = (k: number) => labels.forEach((l, j) => l.classList.toggle("on", j === k));
          // The arrow travels round at one steady speed, forever; the red is drawn straight from the arrow's angle,
          // so it can never run ahead of it. The red is a trail: it follows the arrow and its far end clears as the
          // arrow comes back round, so there is never a reset or a jump.
          // (Before this: a stepped GSAP timeline, the arrow pausing at each stage and the red sweeping per stage.)
          const orbit = document.querySelector<HTMLElement>(".gw-orbit");
          const C = 930; // circumference of the ring, in the same units as the dash pattern
          const SEG = (222 / C) * 360; // each stage's arc, in degrees
          const TRAIL = 285; // how much of the ring the red trail covers behind the arrow, in degrees
          const LAP = 10; // seconds per full turn
          const START = 2; // angles are clockwise from 12 o'clock; stage k's arc starts at 2 + 90k degrees
          let lastOn = -1;
          let lap = 0; // the trail only wraps back past 12 o'clock once the arrow has been all the way round once
          const draw = (a: number) => {
            gsap.set(orbit, { rotation: a });
            fills.forEach((f, k) => {
              const s0 = START + 90 * k;
              const s1 = s0 + SEG;
              let from = 0;
              let to = 0;
              // the trail [a - TRAIL, a] may wrap past 12 o'clock, so check it and its copy one turn on
              for (const shift of lap > 0 ? [0, 360] : [0]) {
                const lo = Math.max(s0, a - TRAIL + shift);
                const hi = Math.min(s1, a + shift);
                if (hi > lo) {
                  from = lo - s0;
                  to = hi - s0;
                }
              }
              const gap = (from / 360) * C;
              const len = ((to - from) / 360) * C;
              f.setAttribute("stroke-dasharray", len > 0.05 ? `0 ${gap.toFixed(2)} ${len.toFixed(2)} ${C}` : "0 930");
            });
            const inside = fills.findIndex((_, k) => a >= START + 90 * k && a <= START + 90 * k + SEG);
            if (inside !== -1 && inside !== lastOn) {
              lastOn = inside;
              setOn(inside);
            }
          };
          const arrow = { a: 0 };
          draw(0);
          gsap.to(arrow, {
            a: 360,
            duration: LAP,
            ease: "none",
            repeat: -1,
            delay: 1.4,
            onUpdate: () => draw(arrow.a),
            onRepeat: () => {
              lap += 1;
            },
            scrollTrigger: { trigger: ".gw-wheel", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
          });
        }

        // ---- Tactics vs strategy ------------------------------------------------------------------------
        // (Was: both lines simply drew in, and the milestones popped on a fixed timer.)
        // Now a pen travels along each line as it draws. Strategy: each milestone pops as the pen reaches it and its
        // stage tag lights up at the same moment, then the outcome lands. Tactics: the pen wanders, the tags land
        // crooked at random moments, and the pen fades out going nowhere.
        // gsap.utils.toArray<HTMLElement>(".gw-path").forEach((card) => {
        //   gsap.fromTo(card.querySelectorAll(".ln"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut", delay: 0.3, scrollTrigger: once(card) });
        //   gsap.from(card.querySelectorAll("circle"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)", stagger: 0.6, delay: 0.6, scrollTrigger: once(card) });
        // });
        gsap.utils.toArray<HTMLElement>(".gw-path").forEach((card) => {
          const path = card.querySelector<SVGPathElement>(".ln");
          const head = card.querySelector<SVGCircleElement>(".head");
          const halo = card.querySelector<SVGCircleElement>(".halo");
          if (!path || !head || !halo) return;
          const good = card.classList.contains("good");
          const len = path.getTotalLength();
          const dur = good ? 2.8 : 2.6;
          const ease = good ? "power1.inOut" : "none";
          const pen = { t: 0 };
          const move = () => {
            const pt = path.getPointAtLength(pen.t * len);
            head.setAttribute("cx", String(pt.x));
            head.setAttribute("cy", String(pt.y));
            halo.setAttribute("cx", String(pt.x));
            halo.setAttribute("cy", String(pt.y));
          };
          const tags = gsap.utils.toArray<HTMLElement>(card.querySelectorAll(".gw-tags span"));
          const out = card.querySelector(".gw-out");
          gsap.set(path, { attr: { "stroke-dashoffset": 1 } });
          const tl = gsap.timeline({ delay: 0.25, scrollTrigger: once(card, "top 75%") });
          tl.set([head, halo], { opacity: 1 })
            .to(path, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease }, 0)
            .to(pen, { t: 1, duration: dur, ease, onUpdate: move }, 0);

          if (good) {
            // Where along the line is each milestone? (nearest sampled point, as a 0–1 progress value)
            const samples = Array.from({ length: 241 }, (_, i) => {
              const pt = path.getPointAtLength((i / 240) * len);
              return { t: i / 240, x: pt.x, y: pt.y };
            });
            const at = (cx: number, cy: number) => samples.reduce((b, s) => ((s.x - cx) ** 2 + (s.y - cy) ** 2 < (b.x - cx) ** 2 + (b.y - cy) ** 2 ? s : b)).t;
            // Progress -> time, for the same ease the pen uses.
            const timeAt = (t: number) => {
              let lo = 0;
              let hi = 1;
              const fn = gsap.parseEase(ease);
              for (let i = 0; i < 24; i++) {
                const mid = (lo + hi) / 2;
                if (fn(mid) < t) lo = mid;
                else hi = mid;
              }
              return lo * dur;
            };
            gsap.utils.toArray<SVGCircleElement>(card.querySelectorAll(".ms")).forEach((m, k) => {
              const when = timeAt(at(Number(m.getAttribute("cx")), Number(m.getAttribute("cy"))));
              tl.fromTo(m, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(2.4)", immediateRender: true }, when);
              if (tags[k]) tl.call(() => tags[k].classList.add("on"), undefined, when);
            });
            tl.to(halo, { attr: { r: 20 }, opacity: 0, duration: 0.8, ease: "power2.out" }, dur);
          } else {
            const tilt = [-6, 4, -3, 7];
            tags.forEach((tag, k) =>
              tl.fromTo(
                tag,
                { y: -16, rotation: 0, opacity: 0 },
                { y: 0, rotation: tilt[k % tilt.length], opacity: 1, duration: 0.5, ease: "back.out(2.2)", immediateRender: true },
                0.3 + [0.1, 0.9, 0.45, 1.6][k % 4] * (dur / 2),
              ),
            );
            tl.to([head, halo], { opacity: 0, duration: 0.5, ease: "power1.in" }, dur - 0.1);
          }
          if (out) tl.fromTo(out, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE, immediateRender: true }, dur - 0.1);
        });

        // Services matrix: the dots pop in, column by column.
        gsap.from(".gw-mx td .gw-d", {
          scale: 0,
          duration: 0.45,
          ease: "back.out(2.2)",
          stagger: (k, el) => (Array.from((el as HTMLElement).closest("tr")!.children).indexOf((el as HTMLElement).closest("td")!) - 1) * 0.15 + k * 0.005,
          scrollTrigger: once(".gw-mx-wrap"),
        });

        // Working timeline: the line draws across, then each milestone pops on.
        gsap.from(".gw-tl-line", { scaleX: 0, duration: 1.8, ease: "power2.inOut", delay: 0.2, scrollTrigger: once(".gw-tl-box") });
        gsap.from(".gw-tl-dot", { scale: 0, duration: 0.4, ease: "back.out(2.2)", stagger: 0.4, delay: 0.2, scrollTrigger: once(".gw-tl-box") });

        // Results: numbers count up, bars grow.
        gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
          const raw = el.dataset.value || "0";
          const end = Number(raw);
          const o = { v: 0 };
          el.textContent = "0";
          gsap.to(o, { v: end, duration: 1.5, ease: "power3.out", scrollTrigger: once(el, "top 90%"), onUpdate: () => (el.textContent = String(Math.round(o.v))) });
        });
        gsap.utils.toArray<HTMLElement>(".gm-lift-card").forEach((card) =>
          gsap.from(card.querySelectorAll(".gm-bar i"), { scaleX: 0, transformOrigin: "left center", duration: 1.6, ease: "power3.out", stagger: 0.25, delay: 0.2, scrollTrigger: once(card) }),
        );

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".gw-path", ".gw-paths", 50);
        // (the paths' own timelines start a moment later, once each card has risen in)
        rise(".gw-stg", ".gw-stg-list", 40);
        rise(".gw-prin", ".gw-prins", 40);
        rise(".gw-s2e-row", ".gw-s2e", 24);
        rise(".gw-mx-wrap", ".gw-mx-wrap", 40);
        rise(".gw-tl li", ".gw-tl-box", 24);
        rise(".gw-promise", ".gw-promises", 36);
        rise(".gw-opts button", ".gw-finder", 24);
        rise(".gw-result", ".gw-finder", 40);
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-cred-photo", ".gm-cred-photo", 50);
        rise(".gm-lift-card", ".gm-lift", 50);

        return () => {
          labels.forEach((l) => l.classList.remove("on"));
          gsap.utils.toArray<HTMLElement>(".gw-path.good .gw-tags span").forEach((t) => t.classList.remove("on"));
          gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
        };
      });
      const stopRefresh = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(".gm img"));
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  const S = F.stages;
  return (
    <div ref={scope} className="gm">
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + GW_CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* F1. HERO (shared): copy beside the framework wheel */}
      <ServiceHero data={F.hero} aside={<Wheel />} />

      {/* F2. TACTICS VS STRATEGY */}
      <section className="gm-sec" aria-labelledby="gw-ts-title">
        <div className="gm-wrap">
          <Head id="gw-ts-title" eyebrow={F.paths.eyebrow} title={F.paths.title} lead={F.paths.lead} />
          <div className="gw-paths">
            <article className="gw-path">
              <p className="gw-pk">{F.paths.tactics.k}</p>
              <svg className="gw-draw" viewBox="0 0 340 190" aria-hidden="true">
                {/* Was "M14 150 C40 40 70 175 … S330 120 326 104": its smooth-curve joins swung below the card and got cut off.
                    Rebuilt from plain curves (uneven on purpose) whose control points stay inside the drawing, so the line never leaves it. */}
                <path
                  className="ln grey"
                  pathLength={1}
                  strokeDasharray="1"
                  d="M14 130 C26 70 40 66 52 110 C62 150 72 160 86 96 C98 40 118 32 128 84 C136 126 150 150 168 120 C184 92 190 40 206 52 C222 64 220 150 238 158 C254 166 262 70 276 60 C290 50 300 110 306 128 C312 146 322 112 326 100"
                />
                <circle className="halo" cx="14" cy="130" r="14" />
                <circle className="head" cx="14" cy="130" r="7" />
              </svg>
              <div className="gw-tags">
                {F.paths.tactics.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p className="gw-out">{F.paths.tactics.out}</p>
            </article>
            <article className="gw-path good">
              <p className="gw-pk">{F.paths.strategy.k}</p>
              <svg className="gw-draw" viewBox="0 0 340 190" aria-hidden="true">
                <path className="ln red" pathLength={1} strokeDasharray="1" d="M14 172 C110 168 190 130 250 80 S310 28 326 20" />
                <circle className="ms" cx="30" cy="171" r="6" />
                <circle className="ms" cx="120" cy="160" r="6" />
                <circle className="ms" cx="215" cy="108" r="6" />
                <circle className="ms" cx="300" cy="38" r="6" />
                <circle className="halo" cx="14" cy="172" r="14" />
                <circle className="head" cx="14" cy="172" r="7" />
              </svg>
              <div className="gw-tags">
                {F.paths.strategy.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p className="gw-out">{F.paths.strategy.out}</p>
            </article>
          </div>
        </div>
      </section>

      {/* F3. THE FOUR STAGES */}
      <section className="gm-sec grey" id="stages" aria-labelledby="gw-st-title">
        <div className="gm-wrap">
          <Head id="gw-st-title" eyebrow={S.eyebrow} title={S.title} lead={S.lead} />
          <div className="gw-stg-grid">
            <nav className="gw-stg-nav" aria-label="Framework stages">
              {S.items.map((s, i) => (
                <a key={s.name} href={`#stage-${i + 1}`} onClick={(e) => goTo(e, `stage-${i + 1}`)}>
                  <em>{pad(i)}</em>
                  {s.name}
                </a>
              ))}
              <span className="gw-stg-bar" aria-hidden="true">
                <i />
              </span>
            </nav>
            <div className="gw-stg-list">
              {S.items.map((s, i) => (
                <article key={s.name} className="gw-stg" id={`stage-${i + 1}`} data-i={i}>
                  <div className="gw-stg-head">
                    <span className="gw-stg-n">{pad(i)}</span>
                    <div>
                      <h3 className="display">{s.name}</h3>
                      <p className="gw-stg-q">{s.q}</p>
                    </div>
                    <span className="gw-stg-when">{s.when}</span>
                  </div>
                  <div className="gw-stg-cols">
                    <div>
                      <p className="gw-stg-k">{S.labels.do}</p>
                      <ul>
                        {s.do.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="gw-stg-k">{S.labels.get}</p>
                      <ul>
                        {s.get.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="gw-stg-k">{S.labels.tools}</p>
                      <div className="gw-tools">
                        {s.tools.map((x) => (
                          <span key={x}>{x}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
              <p className="gw-loop">
                <span aria-hidden="true">↻</span>
                {S.loop}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F4. PRINCIPLES */}
      <section className="gm-sec dark" aria-labelledby="gw-pr-title">
        <div className="gm-wrap">
          <Head id="gw-pr-title" light eyebrow={F.principles.eyebrow} title={F.principles.title} lead={F.principles.lead} />
          <div className="gw-prins">
            {F.principles.items.map((p, i) => (
              <article key={p.title} className="gw-prin" onPointerMove={spotlight}>
                <span>{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F5. STRATEGY INTO EXECUTION */}
      <section className="gm-sec" aria-labelledby="gw-se-title">
        <div className="gm-wrap">
          <Head id="gw-se-title" eyebrow={F.execution.eyebrow} title={F.execution.title} lead={F.execution.lead} />
          <div className="gw-s2e">
            <div className="gw-s2e-h">
              {F.execution.cols.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            {F.execution.rows.map((r) => (
              <div key={r.choice} className="gw-s2e-row">
                <b>{r.choice}</b>
                <p>{r.work}</p>
                <em>{r.change}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F6. SERVICES ACROSS THE FRAMEWORK */}
      <section className="gm-sec grey" aria-labelledby="gw-mx-title">
        <div className="gm-wrap">
          <Head id="gw-mx-title" eyebrow={F.matrix.eyebrow} title={F.matrix.title} lead={F.matrix.lead} />
          <div className="gw-mx-wrap">
            <table className="gw-mx">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="gm-sr">Service</span>
                  </th>
                  {F.matrix.cols.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {F.matrix.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      <a href={r.href}>{r.name}</a>
                      {"tag" in r && r.tag ? <span className="gw-mx-tag">{r.tag}</span> : null}
                    </th>
                    {r.cells.map((c, k) => (
                      <td key={k}>
                        {c ? (
                          <i
                            className={`gw-d ${c === "L" ? "lead" : "sup"}`}
                            role="img"
                            aria-label={c === "L" ? F.matrix.legend.lead : F.matrix.legend.sup}
                          />
                        ) : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="gw-mx-legend">
              <span>
                <i className="gw-d lead" aria-hidden="true" />
                {F.matrix.legend.lead}
              </span>
              <span>
                <i className="gw-d sup" aria-hidden="true" />
                {F.matrix.legend.sup}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* F7. WORKING WITH US */}
      <section className="gm-sec" aria-labelledby="gw-wk-title">
        <div className="gm-wrap">
          <Head id="gw-wk-title" eyebrow={F.working.eyebrow} title={F.working.title} lead={F.working.lead} />
          <div className="gw-tl-box">
            <span className="gw-tl-line" aria-hidden="true" />
            <ol className="gw-tl">
            {F.working.timeline.map((t) => (
              <li key={t.title}>
                <span className="gw-tl-dot" aria-hidden="true" />
                <span className="gw-tl-w">{t.when}</span>
                <b>{t.title}</b>
                <p>{t.body}</p>
              </li>
            ))}
            </ol>
          </div>
          <div className="gw-promises">
            {F.working.promises.map((p) => (
              <div key={p.title} className="gw-promise">
                <span className="gw-ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[p.icon]}
                  </svg>
                </span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F8. STAGE FINDER */}
      <section className="gm-sec dark" id="finder" aria-labelledby="gw-fd-title">
        <div className="gm-wrap">
          <Head id="gw-fd-title" light eyebrow={F.finder.eyebrow} title={F.finder.title} lead={F.finder.lead} />
          <Finder />
        </div>
      </section>

      {/* F9. CREDENTIAL */}
      <section className="gm-cred" aria-labelledby="gw-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {F.cred.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {F.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="gw-cr-title">
                <Title parts={F.cred.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{F.cred.lead}</p>
            <div className="gm-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={F.cred.image} alt={F.cred.imageAlt} loading="lazy" decoding="async" />
            </div>
          </div>
          <ul className="gm-cred-points">
            {F.cred.points.map((p, i) => (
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

      {/* F10. RESULTS */}
      <section className="gm-sec" aria-labelledby="gw-rs-title">
        <div className="gm-wrap">
          <Head id="gw-rs-title" eyebrow={F.results.eyebrow} title={F.results.title} lead={F.results.lead} />
          <div className="gm-lift">
            {F.results.items.map((r) => (
              <article key={r.name} className="gm-lift-card">
                <p className="gm-tag">{r.tag}</p>
                <h3 className="display">{r.name}</h3>
                <p className="gm-metric">{r.metric}</p>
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
                    <i style={{ width: "100%" }} />
                  </div>
                </div>
                <a href={r.href} target="_blank" rel="noopener noreferrer">
                  {F.results.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
