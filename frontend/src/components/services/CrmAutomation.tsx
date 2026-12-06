"use client";
import { useRef, type ReactNode } from "react";
import { crmAutomation as C } from "@/content/crmAutomation";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import ServiceHero from "./ServiceHero";
import { SERVICE_CSS } from "./serviceStyles";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/**
 * CRM & AI Automation service page, built from the client's meriity-crm-ai-automation.html (26 Nov) on the shared
 * service-page system (same look and motion as the other service pages).
 * Page-specific pieces: the live automation feed in the hero, the six-step workflow, the AI use cases with the
 * "Responsible by design" panel, the OpsNav board, the CRM hub and the before/after race.
 *
 * Smoothness rules used throughout (see components/motion/perf.ts):
 *  - motion is transform + opacity only (no clip-path, no layout properties per frame);
 *  - hover lifts use the separate `translate` property, never `transform`, so they can't fight the GSAP reveals;
 *  - "lights up in turn" sequences run outside React and only while on screen; looping CSS pauses off-screen.
 */
const CA_CSS = `
/* Hero: live automation feed (sits where the photo goes on other service pages) */
.ca-feed { background: rgba(255,255,255,.04); border: 1px solid #2E2E35; border-radius: 22px; padding: 18px; color: #fff; box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.ca-feed-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.ca-live { display: flex; align-items: center; gap: 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; }
.ca-live i { position: relative; width: 9px; height: 9px; border-radius: 50%; background: #7FD39A; }
.ca-live i::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #7FD39A; animation: caPing 1.8s ease-out infinite; }
@keyframes caPing { 0% { transform: scale(1); opacity: .6; } 80%, 100% { transform: scale(2.6); opacity: 0; } }
.ca-tag { font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; color: #B9B6C2; border: 1px solid #3A3A42; border-radius: 999px; padding: 5px 9px; }
.ca-feed ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.ca-feed li { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 14px; background: #17171B; }
.ca-fi { width: 34px; height: 34px; border-radius: 10px; background: #26262C; display: flex; align-items: center; justify-content: center; }
.ca-feed li.ai .ca-fi { background: #D03C44; }
.ca-feed li.win { background: #1C2B22; }
.ca-feed li.win .ca-fi { background: #2F8F4E; }
.ca-feed b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; }
.ca-feed em { display: block; font-style: normal; font-size: 13px; color: #B9B6C2; }
.ca-feed time { font-size: 12px; font-variant-numeric: tabular-nums; color: #8F8C99; }
.ca-feed-foot { display: flex; justify-content: space-between; align-items: baseline; margin-top: 14px; padding-top: 12px; border-top: 1px solid #2E2E35; font-size: 14px; color: #B9B6C2; }
.ca-feed-foot b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; font-weight: 900; color: #FF8A8E; font-variant-numeric: tabular-nums; }
.ca-svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

/* Feature banner (dark-to-white split, as in the HTML) */
.ca-feature { background: linear-gradient(180deg, #0E0E10 0 55%, #fff 55% 100%); }
.ca-feature-img { position: relative; aspect-ratio: 4 / 3; border-radius: 22px; overflow: hidden; background: #1A1A1E; box-shadow: 0 40px 80px -40px rgba(0,0,0,.5); }
.ca-feature-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 40%; display: block; }
.ca-feature + .gm-sec { padding-top: 72px; }

/* What's included */
.ca-inc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ca-inc-card { background: #F2F2F3; border-radius: 24px; padding: 30px 28px; transition: translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.ca-inc-card:hover { translate: 0 -4px; box-shadow: 0 24px 40px -28px rgba(0,0,0,.3); }
.ca-ic { width: 44px; height: 44px; padding: 10px; border-radius: 12px; background: #111; color: #FF8A8E; display: flex; }
.ca-ic .ca-svg { width: 24px; height: 24px; stroke-width: 2; }
.ca-inc-card h3 { margin: 20px 0 10px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.7px; }
.ca-inc-card p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }

/* Workflow: six steps, lit in turn; the track fills to the lit step */
.ca-wf { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ca-wf li { position: relative; background: #F2F2F3; border-radius: 22px; padding: 24px 22px; display: flex; flex-direction: column; gap: 8px;
  outline: 2px solid transparent; outline-offset: 3px; transition: outline-color .4s, box-shadow .4s; }
.ca-wf li.ai { background: #0E0E10; color: #fff; }
.ca-wf li.on { outline-color: #EC565D; box-shadow: 0 24px 40px -24px rgba(208,60,68,.55); }
.ca-wn { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.2px; color: #C4323A; }
.ca-wf li.ai .ca-wn { color: #FF8A8E; }
.ca-wi { display: flex; width: 40px; height: 40px; border-radius: 12px; background: #fff; align-items: center; justify-content: center; color: #111; margin: 2px 0 4px; }
.ca-wi .ca-svg { width: 20px; height: 20px; }
.ca-wf li.ai .ca-wi { background: #D03C44; color: #fff; }
.ca-wf h3 { margin: 0; font-size: 21px; line-height: 1.1; font-weight: 900; letter-spacing: -.5px; }
.ca-wf p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.ca-wf li.ai p { color: #C9C6D1; }
.ca-wt { margin-top: auto; align-self: flex-start; padding: 6px 11px; border-radius: 999px; border: 1px solid #CFCDD6; font-size: 12px; font-weight: 700; }
.ca-wf li.ai .ca-wt { background: #D03C44; border-color: #D03C44; color: #fff; }
.ca-wf-track { margin-top: 22px; height: 4px; border-radius: 2px; background: #F2F2F3; overflow: hidden; }
.ca-wf-track i { display: block; height: 100%; width: 100%; background: #EC565D; transform-origin: left center; transform: scaleX(1); transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
.ca-wf.cycling + .ca-wf-track i { transform: scaleX(.02); }
.ca-wf:has(> li:nth-child(1).on) + .ca-wf-track i { transform: scaleX(.1667); }
.ca-wf:has(> li:nth-child(2).on) + .ca-wf-track i { transform: scaleX(.3333); }
.ca-wf:has(> li:nth-child(3).on) + .ca-wf-track i { transform: scaleX(.5); }
.ca-wf:has(> li:nth-child(4).on) + .ca-wf-track i { transform: scaleX(.6667); }
.ca-wf:has(> li:nth-child(5).on) + .ca-wf-track i { transform: scaleX(.8333); }
.ca-wf:has(> li:nth-child(6).on) + .ca-wf-track i { transform: scaleX(1); }
.ca-wf-note { display: flex; align-items: center; gap: 10px; margin: 22px 0 0; font-size: 14px; color: #5A5664; }
.ca-wf-note i { width: 14px; height: 14px; border-radius: 4px; background: #0E0E10; }

/* Custom AI: use-case cards (shared gm-camp) + icon, then the "Responsible by design" panel */
.ca-cico { display: flex; width: 44px; height: 44px; border-radius: 12px; background: #0E0E10; color: #fff; align-items: center; justify-content: center; margin-bottom: 16px; transition: background-color .3s; }
.ca-cico .ca-svg { width: 20px; height: 20px; }
.gm-camp:hover .ca-cico { background: #D03C44; }
.ca-rai { margin-top: 32px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; background: #14305E; color: #fff; border-radius: 26px; padding: 28px 24px; }
.ca-rai-k { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.ca-rai h3 { margin: 10px 0 0; font-size: 28px; line-height: 1.1; font-weight: 900; letter-spacing: -.8px; }
.ca-rai ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ca-rai li { border-top: 1px solid rgba(255,255,255,.3); padding-top: 16px; display: flex; flex-direction: column; gap: 6px; }
.ca-rai li b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.ca-rai li span { font-size: 15px; line-height: 1.5; color: #C7CFE0; }

/* OpsNav
   Was: all the copy in one tall column beside the board (copy ~1000px, board ~370px, so ~600px of empty space).
   Now: heading and intro across the top, then the board beside the feature list (same height), then the partner note. */
/* .ca-ops { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: center; } */
.ca-ops { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.ca-ops-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px 56px; }
.ca-ops-head > div { flex: 1 1 560px; min-width: 0; }
.ca-ops-head .gm-lead { flex: 0 1 520px; margin: 0; }
.ca-ops-side { display: flex; flex-direction: column; justify-content: space-between; gap: 28px; min-width: 0; }
.ca-ops-badge { display: inline-block; margin: 0 0 20px; padding: 8px 14px; border-radius: 999px; border: 1px solid #3A3A42; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.ca-ops .gm-lead { color: #C9C6D1; }
.ca-ops-list { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid #2A2A30; }
.ca-ops-list li { display: flex; flex-direction: column; gap: 2px; padding: 14px 0; border-top: 1px solid #2A2A30; font-size: 16px; line-height: 1.5; }
.ca-ops-list b { flex: none; width: 190px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; }
.ca-ops-list span { color: #C9C6D1; }
.ca-ops-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.ca-ops-more { margin: 0; padding-top: 20px; border-top: 1px solid #2A2A30; font-size: 15px; line-height: 1.55; color: #B9B6C2; max-width: 900px; }
.ca-board { position: relative; display: flex; flex-direction: column; background: #17171B; border: 1px solid #2A2A30; border-radius: 24px; padding: 18px 18px 74px; overflow: hidden; }
.ca-board-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.ca-board-top b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.ca-cols { flex: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.ca-col { background: #0E0E10; border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.ca-col p { margin: 0 0 4px; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #8F8C99; }
.ca-tk { background: #26262C; border-radius: 10px; padding: 10px; font-size: 13px; line-height: 1.35; font-weight: 600; border-left: 3px solid #5A5664; }
.ca-tk em { display: block; margin-top: 4px; font-style: normal; font-weight: 500; font-size: 12px; color: #E8A13A; }
.ca-tk.ap { border-left-color: #E8A13A; }
.ca-tk.dn { border-left-color: #2F8F4E; color: #B9B6C2; }
.ca-tk.mv { border-left-color: #EC565D; background: #2E2125; position: relative; z-index: 2; }
.ca-toast { position: absolute; left: 18px; right: 18px; bottom: 16px; display: flex; gap: 10px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #D03C44; color: #fff; font-size: 13px; font-weight: 600;
  animation: caToast 7s ease-in-out infinite; }
@keyframes caToast { 0%, 30% { opacity: 0; transform: translateY(16px); } 38%, 62% { opacity: 1; transform: none; } 70%, 100% { opacity: 0; transform: translateY(16px); } }
/* The engagement letter moves across the board (wide boards only: four columns side by side). */
@keyframes caMove { 0%, 20% { transform: translate(0, 0); } 35%, 60% { transform: translate(calc(100% + 34px), 0); } 75%, 100% { transform: translate(calc(200% + 68px), 56px); } }

/* CRM hub (same build as the Fractional CMO hub) */
.ca-hub { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ca-hub-h { margin: 0 0 16px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.ca-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.ca-chips span { padding: 10px 16px; border-radius: 999px; background: #F2F2F3; font-size: 15px; font-weight: 600; color: #111; transition: background-color .45s, color .45s; }
.ca-chips span.on { background: #0E0E10; color: #fff; }
.ca-core { position: relative; width: 280px; max-width: 100%; margin: 12px auto; aspect-ratio: 1; border-radius: 50%; background: #0E0E10; color: #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 36px;
  box-shadow: 0 0 0 14px #F2F2F3, 0 0 0 15px #D9D7DE; }
.ca-core::before, .ca-core::after { content: ""; position: absolute; inset: -15px; border-radius: 50%; border: 1.5px solid #EC565D; opacity: 0; animation: caRing 3s ease-out infinite; }
.ca-core::after { animation-delay: 1.5s; }
@keyframes caRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.25); opacity: 0; } }
.ca-core span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 56px; font-weight: 900; letter-spacing: -2px; color: #EC565D; line-height: 1; }
.ca-core b { margin-top: 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; }
.ca-core em { margin-top: 6px; font-style: normal; font-size: 14px; color: #B9B6C2; }
.ca-core i { display: none; position: absolute; top: 50%; height: 2px; background: repeating-linear-gradient(90deg, #EC565D 0 8px, transparent 8px 14px); background-size: 14px 2px; animation: caDash .8s linear infinite; }
@keyframes caDash { to { background-position: 14px 0; } }
.ca-out { list-style: none; margin: 0; padding: 0; }
.ca-out li { padding: 14px 0; border-top: 1px solid #E4E2E8; display: flex; flex-direction: column; gap: 2px; }
.ca-out b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 800; }
.ca-out span { font-size: 15px; color: #5A5664; }

/* Proof: the response-time race, then before / after */
.ca-race { margin-bottom: 24px; background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 22px; }
.ca-race-row { display: grid; grid-template-columns: 60px minmax(0, 1fr); gap: 8px 16px; align-items: center; padding: 10px 0; }
.ca-race-row span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; color: #B9B6C2; }
.ca-race-row b { grid-column: 1 / -1; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 900; }
.ca-race-row.after b { color: #FF8A8E; }
.ca-track { height: 14px; border-radius: 7px; background: #26262C; overflow: hidden; }
.ca-track i { display: block; height: 100%; border-radius: 7px; transform-origin: left center; }
.ca-track .slow { width: 100%; background: #5A5664; }
.ca-track .fast { width: 3%; min-width: 8px; background: #EC565D; }
.ca-race p { margin: 10px 0 0; font-size: 13px; color: #8F8C99; }
.ca-ba { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ca-ba-col { background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 26px; }
.ca-ba-col.after { background: #fff; color: #111; border-color: #fff; }
.ca-ba-k { margin: 0 0 18px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #B9B6C2; }
.ca-ba-col.after .ca-ba-k { color: #C4323A; }
.ca-ba ol { list-style: none; margin: 0; padding: 0; }
.ca-ba li { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; padding: 14px 0; border-top: 1px solid #2A2A30; font-size: 16px; line-height: 1.5; }
.ca-ba-col.after li { border-color: #E4E2E8; }
.ca-ba li b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; }
.ca-ba-col:not(.after) li span { color: #C9C6D1; }
.ca-ba-col:not(.after) li:last-child span { color: #FF8A8E; font-weight: 600; }
.ca-ba-col.after li:last-child span { color: #111; font-weight: 700; }

@media (min-width: 541px) {
  .ca-wf { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 641px) {
  .ca-inc { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ca-feature-img { border-radius: 32px; }
  .ca-feed { padding: 24px; border-radius: 26px; }
  .ca-feed li { grid-template-columns: 36px minmax(0, 1fr) auto; padding: 11px 12px; }
  .ca-fi { width: 36px; height: 36px; }
  .ca-feed em { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ca-feed-foot b { font-size: 28px; }
  .ca-cols { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .ca-col { min-height: 230px; }
  .ca-tk.mv { animation: caMove 7s ease-in-out infinite; }
  .ca-board { padding: 22px 22px 76px; }
  .ca-race { padding: 30px 36px; }
  .ca-race-row { grid-template-columns: 80px minmax(0, 1fr) 170px; gap: 20px; }
  .ca-race-row b { grid-column: auto; text-align: right; font-size: 26px; }
  .ca-rai { padding: 40px; }
  .ca-ba-col { padding: 36px; }
  .ca-ba li { grid-template-columns: 150px minmax(0, 1fr); gap: 16px; }
}
@media (min-width: 761px) {
  .ca-feature + .gm-sec { padding-top: 96px; }
  .ca-wf { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ca-ops-list li { flex-direction: row; gap: 16px; }
  .ca-ba { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 901px) { .ca-feature-img { aspect-ratio: 21 / 8; } }
@media (min-width: 1001px) {
  .ca-inc { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  /* .ca-ops { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 56px; } */
  .ca-ops { grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr); gap: 48px 56px; align-items: stretch; }
  .ca-ops-head, .ca-ops-more { grid-column: 1 / -1; }
  .ca-ops-head { margin-bottom: 8px; }
  .ca-ops-list li b { width: 170px; }
  .ca-rai { grid-template-columns: minmax(0, .8fr) minmax(0, 2fr); gap: 40px; align-items: center; }
  .ca-rai h3 { font-size: 30px; }
  .ca-rai ul { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
}
/* Laptops and up: the feed sits beside the copy and, like the photo on other pages, follows the screen height so the hero fits. */
@media (min-width: 1024px) {
  .ca-feed { padding: clamp(14px, 2.4vh, 26px); }
  .ca-feed-top { margin-bottom: clamp(8px, 1.6vh, 16px); }
  .ca-feed ol { gap: clamp(5px, .9vh, 8px); }
  .ca-feed li { padding: clamp(6px, 1.05vh, 11px) 12px; }
  .ca-fi { width: clamp(28px, 4.4vh, 36px); height: clamp(28px, 4.4vh, 36px); }
  .ca-feed b { font-size: clamp(13.5px, 1.9vh, 15px); }
  .ca-feed em { font-size: clamp(12px, 1.7vh, 13px); }
  .ca-feed-foot { margin-top: clamp(8px, 1.6vh, 16px); padding-top: clamp(8px, 1.4vh, 14px); }
  .ca-feed-foot b { font-size: clamp(20px, 3.4vh, 28px); }
}
@media (min-width: 1101px) {
  /* Wide gap either side of the circle, with the dashed connectors inside it (as on the Fractional CMO page). */
  .ca-hub { --g: clamp(88px, 8vw, 128px); grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); column-gap: var(--g); }
  .ca-core { width: 300px; margin: 0; }
  .ca-core i { display: block; width: calc(var(--g) - 52px); }
  .ca-core i.l { left: calc(-1 * var(--g) + 12px); }
  .ca-core i.r { right: calc(-1 * var(--g) + 12px); }
}
@media (min-width: 1201px) {
  .ca-wf { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; }
  .ca-wf li { min-height: 250px; }
  .ca-wf li:not(:last-child)::after { content: ""; position: absolute; right: -12px; top: 44px; width: 10px; height: 10px; border-top: 2.5px solid #111; border-right: 2.5px solid #111; transform: rotate(45deg); z-index: 2; }
}
@media (prefers-reduced-motion: reduce) {
  .ca-live i::after, .ca-toast, .ca-tk.mv, .ca-core::before, .ca-core::after, .ca-core i { animation: none !important; }
  .ca-toast { opacity: 1; }
}
`;

const ICONS: Record<string, ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2z" />
      <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
  send: <path d="M3 11 21 3l-8 18-2-8z" />,
  booked: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
      <path d="m9 15 2 2 4-4" />
    </>
  ),
  nodes: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M8 7.5 10.5 16M16 7.5 13.5 16M8.5 6h7" />
    </>
  ),
  loop: (
    <>
      <path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" />
      <path d="M18 3v4h-4M6 21v-4h4" />
    </>
  ),
  blocks: (
    <>
      <rect x="3" y="4" width="7" height="7" rx="1.5" />
      <rect x="14" y="4" width="7" height="7" rx="1.5" />
      <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
      <path d="M10 7.5h4M12 11v3" />
    </>
  ),
  chart: <path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-6" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  doc: (
    <>
      <path d="M6 3h9l3 3v15H6z" />
      <path d="M9 10h6M9 14h6M9 18h4" />
    </>
  ),
  scan: <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" />,
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
      <path d="M4 19V5" />
    </>
  ),
};
const Icon = ({ name }: { name: string }) => (
  <svg className="ca-svg" viewBox="0 0 24 24" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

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

/** Hero panel: an enquiry handled end to end, one step after another, on a loop. */
function Feed() {
  const F = C.feed;
  return (
    <aside className="ca-feed" aria-label={F.label}>
      <div className="ca-feed-top">
        <span className="ca-live">
          <i aria-hidden="true" />
          {F.live}
        </span>
        <span className="ca-tag">{F.tag}</span>
      </div>
      <ol>
        {F.items.map((it) => (
          <li key={it.title} className={"kind" in it && it.kind ? it.kind : undefined}>
            <span className="ca-fi">
              <Icon name={it.icon} />
            </span>
            <div>
              <b>{it.title}</b>
              <em>{it.note}</em>
            </div>
            <time>{it.time}</time>
          </li>
        ))}
      </ol>
      <div className="ca-feed-foot">
        <span>{F.footLabel}</span>
        <b className="ca-feed-n">{F.footValue}</b>
      </div>
    </aside>
  );
}

export default function CrmAutomation() {
  const scope = useRef<HTMLDivElement>(null);
  useCycleClass(scope, ".ca-wf", "li", 1700);
  useCycleClass(scope, ".ca-chips", "span", 1000);
  useCycleClass(scope, ".gm-steps", "li", 1700);
  usePauseOffscreen(scope, ".ca-board, .ca-core, .ca-feed");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        // Workflow track starts nearly empty and follows the lit step (with reduced motion it simply shows full).
        const wf = document.querySelector(".ca-wf");
        wf?.classList.add("cycling");

        // Hero feed: each step lands in turn, the response time counts up with the reply, then the run repeats.
        // It pauses whenever the hero is off screen.
        const feedItems = gsap.utils.toArray<HTMLElement>(".ca-feed li");
        const feedN = document.querySelector<HTMLElement>(".ca-feed-n");
        if (feedItems.length && feedN) {
          const n = { v: 0 };
          const tl = gsap.timeline({
            repeat: -1,
            delay: 1.1,
            scrollTrigger: { trigger: ".ca-feed", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
          });
          tl.set(feedItems, { opacity: 0, y: 10 })
            .call(() => {
              n.v = 0;
              feedN.textContent = "0 sec";
            })
            .to(feedItems, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 1.1 })
            .to(n, { v: 41, duration: 3.3, ease: "power1.out", onUpdate: () => (feedN.textContent = `${Math.round(n.v)} sec`) }, 0.6)
            .to(feedItems, { opacity: 0, y: -6, duration: 0.5, ease: "power2.in", stagger: 0.05 }, "+=3.5");
        }

        // Feature banner rises in while the picture settles (transform only).
        gsap.from(".ca-feature-img", { y: 60, opacity: 0, duration: 1.4, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".ca-feature", "top 92%") });
        gsap.from(".ca-feature-img img", { scale: 1.12, duration: 1.8, ease: EASE, clearProps: "transform", scrollTrigger: once(".ca-feature", "top 92%") });

        // Hub: the core pops in, the columns slide in from each side.
        gsap.from(".ca-core", { scale: 0.85, opacity: 0, duration: 1.2, ease: "back.out(1.4)", clearProps: "transform,opacity", scrollTrigger: once(".ca-hub") });
        gsap.from(".ca-hub > div:first-child", { x: -40, opacity: 0, duration: 1.1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".ca-hub") });
        gsap.from(".ca-hub > div:last-child", { x: 40, opacity: 0, duration: 1.1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".ca-hub") });

        // Race: the slow bar crawls the whole way, the fast one is done almost at once.
        gsap.from(".ca-track .slow", { scaleX: 0, duration: 2.6, ease: "power2.inOut", scrollTrigger: once(".ca-race") });
        gsap.from(".ca-track .fast", { scaleX: 0, duration: 0.5, delay: 0.3, ease: "power3.out", scrollTrigger: once(".ca-race") });

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".gm-pain", ".gm-pains");
        rise(".ca-inc-card", ".ca-inc");
        rise(".ca-wf li", ".ca-wf", 30);
        rise(".gm-camp", ".gm-camps");
        rise(".ca-rai", ".ca-rai", 40);
        rise(".ca-ops-list li", ".ca-ops-list", 20);
        rise(".ca-board", ".ca-board", 50);
        rise(".ca-ops-ctas, .ca-ops-more", ".ca-ops-ctas", 24);
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-steps li", ".gm-steps");
        rise(".gm-model", ".gm-models", 50);
        rise(".gm-cmp-wrap", ".gm-cmp-wrap", 40);
        rise(".ca-race", ".ca-race", 40);
        rise(".ca-ba-col", ".ca-ba", 40);
        rise(".gm-fit-col", ".gm-fit", 40);
        rise(".gm-chips span", ".gm-chips", 16);
        rise(".gm-cred-photo", ".gm-cred-photo", 50);
        return () => wf?.classList.remove("cycling");
      });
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
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + CA_CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* S1. HERO (shared): copy beside the live automation feed */}
      <ServiceHero data={C.hero} aside={<Feed />} />

      {/* S1b. FEATURE IMAGE */}
      <div className="ca-feature">
        <div className="gm-wrap">
          <div className="ca-feature-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={C.feature.image} alt={C.feature.alt} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>

      {/* S2. THE PROBLEM */}
      <section className="gm-sec" aria-labelledby="ca-p-title">
        <div className="gm-wrap">
          <Head id="ca-p-title" eyebrow={C.problem.eyebrow} title={C.problem.title} lead={C.problem.lead} />
          <div className="gm-pains">
            {C.problem.items.map((p, i) => (
              <div key={p.title} className="gm-pain">
                <span className="gm-pn">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3. WHAT'S INCLUDED */}
      <section className="gm-band" aria-labelledby="ca-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="ca-w-title" eyebrow={C.included.eyebrow} title={C.included.title} lead={C.included.lead} />
            <div className="ca-inc">
              {C.included.items.map((c) => (
                <div key={c.title} className="ca-inc-card">
                  <span className="ca-ic">
                    <Icon name={c.icon} />
                  </span>
                  <h3 className="display">{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S3a. WORKFLOW */}
      <section className="gm-sec" id="workflow" aria-labelledby="ca-wf-title">
        <div className="gm-wrap">
          <Head id="ca-wf-title" eyebrow={C.workflow.eyebrow} title={C.workflow.title} lead={C.workflow.lead} />
          {/* "on" is toggled by useCycleClass, outside React; the track below follows it in CSS */}
          <ol className="ca-wf">
            {C.workflow.steps.map((s, i) => (
              <li key={s.title} className={"ai" in s && s.ai ? "ai" : undefined}>
                <span className="ca-wn">{pad(i)}</span>
                <span className="ca-wi">
                  <Icon name={s.icon} />
                </span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <span className="ca-wt">{s.tag}</span>
              </li>
            ))}
          </ol>
          <div className="ca-wf-track" aria-hidden="true">
            <i />
          </div>
          <p className="ca-wf-note">
            <i aria-hidden="true" />
            {C.workflow.note}
          </p>
        </div>
      </section>

      {/* S3b. CUSTOM AI AUTOMATION */}
      <section className="gm-sec grey" aria-labelledby="ca-ai-title">
        <div className="gm-wrap">
          <Head id="ca-ai-title" eyebrow={C.ai.eyebrow} title={C.ai.title} lead={C.ai.lead} />
          <div className="gm-camps">
            {C.ai.items.map((c) => (
              <article key={c.title} className="gm-camp">
                <span className="ca-cico">
                  <Icon name={c.icon} />
                </span>
                <p className="gm-ct">{c.tag}</p>
                <h3 className="display">{c.title}</h3>
                <p className="gm-cb">{c.body}</p>
                <p className="gm-cfoot">{c.foot}</p>
              </article>
            ))}
          </div>
          <div className="ca-rai">
            <div>
              <p className="ca-rai-k">{C.ai.responsible.kicker}</p>
              <h3 className="display">{C.ai.responsible.title}</h3>
            </div>
            <ul>
              {C.ai.responsible.points.map((p) => (
                <li key={p.k}>
                  <b>{p.k}</b>
                  <span>{p.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* S3c. OPSNAV: heading + intro on top, board beside the feature list, partner note underneath */}
      <section className="gm-sec dark" aria-labelledby="ca-ops-title">
        <div className="gm-wrap ca-ops">
          <div className="ca-ops-head">
            <div>
              <p className="ca-ops-badge">{C.opsnav.badge}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ca-ops-title">
                  <Title parts={C.opsnav.title} />
                </span>
              </BlurReveal>
            </div>
            <p className="gm-lead">{C.opsnav.lead}</p>
          </div>
          <div className="ca-board" aria-label={C.opsnav.board.label} role="img">
            <div className="ca-board-top">
              <b>{C.opsnav.board.title}</b>
              <span className="ca-tag">{C.opsnav.board.tag}</span>
            </div>
            <div className="ca-cols">
              {C.opsnav.board.cols.map((col) => (
                <div key={col.name} className="ca-col">
                  <p>{col.name}</p>
                  {col.cards.map((k) => (
                    <div key={k.t} className={`ca-tk${"kind" in k && k.kind ? ` ${k.kind}` : ""}`}>
                      {k.t}
                      {"note" in k && k.note ? <em>{k.note}</em> : null}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="ca-toast">
              <span aria-hidden="true">⚡</span>
              {C.opsnav.board.toast}
            </div>
          </div>
          <div className="ca-ops-side">
            <ul className="ca-ops-list">
              {C.opsnav.points.map((p) => (
                <li key={p.k}>
                  <b>{p.k}</b>
                  <span>{p.v}</span>
                </li>
              ))}
            </ul>
            <div className="ca-ops-ctas">
              <a className="gm-btn red" href={C.opsnav.ctas[0].href}>
                {C.opsnav.ctas[0].label}
                <Arrow />
              </a>
              <a className="gm-btn ghost" href={C.opsnav.ctas[1].href} target="_blank" rel="noopener noreferrer">
                {C.opsnav.ctas[1].label}
              </a>
            </div>
          </div>
          <p className="ca-ops-more">{C.opsnav.more}</p>
        </div>
      </section>

      {/* S3d. DATA IN ONE PLACE */}
      <section className="gm-sec" aria-labelledby="ca-data-title">
        <div className="gm-wrap">
          <Head id="ca-data-title" eyebrow={C.data.eyebrow} title={C.data.title} lead={C.data.lead} />
          <div className="ca-hub">
            <div>
              <p className="ca-hub-h">{C.data.inTitle}</p>
              {/* "on" is toggled by useCycleClass, outside React */}
              <div className="ca-chips">
                {C.data.inputs.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div className="ca-core">
              <i className="l" aria-hidden="true" />
              <i className="r" aria-hidden="true" />
              <span>{C.data.core.tag}</span>
              <b>{C.data.core.title}</b>
              <em>{C.data.core.body}</em>
            </div>
            <div>
              <p className="ca-hub-h">{C.data.outTitle}</p>
              <ul className="ca-out">
                {C.data.outputs.map((o) => (
                  <li key={o.k}>
                    <b>{o.k}</b>
                    <span>{o.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* S3e. CREDENTIAL */}
      <section className="gm-cred" aria-labelledby="ca-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {C.cred.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {C.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="ca-cr-title">
                <Title parts={C.cred.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{C.cred.lead}</p>
            <div className="gm-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={C.cred.image} alt={C.cred.imageAlt} loading="lazy" decoding="async" />
            </div>
          </div>
          <ul className="gm-cred-points">
            {C.cred.points.map((p, i) => (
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

      {/* S4. YOUR FIRST 90 DAYS */}
      <section className="gm-sec grey" aria-labelledby="ca-h-title">
        <div className="gm-wrap">
          <Head id="ca-h-title" eyebrow={C.steps.eyebrow} title={C.steps.title} lead={C.steps.lead} />
          {/* "on" is toggled by useCycleClass, outside React */}
          <ol className="gm-steps">
            {C.steps.items.map((s) => (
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
      <section className="gm-sec dark" id="models" aria-labelledby="ca-m-title">
        <div className="gm-wrap">
          <Head id="ca-m-title" light eyebrow={C.models.eyebrow} title={C.models.title} lead={C.models.lead} />
          <div className="gm-models">
            {C.models.items.map((m) => (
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
      <section className="gm-sec" aria-labelledby="ca-c-title">
        <div className="gm-wrap">
          <Head id="ca-c-title" eyebrow={C.compare.eyebrow} title={C.compare.title} lead={C.compare.lead} />
          <div className="gm-cmp-wrap">
            <table className="gm-cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="gm-sr">Criteria</span>
                  </th>
                  {C.compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={i === 2 ? "us" : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {C.compare.rows.map((r) => (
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

      {/* S7. PROOF: EXAMPLE SCENARIO */}
      <section className="gm-sec dark" aria-labelledby="ca-r-title">
        <div className="gm-wrap">
          <Head id="ca-r-title" light eyebrow={C.proof.eyebrow} title={C.proof.title} lead={C.proof.lead} />
          <div className="ca-race" aria-label={C.proof.race.label}>
            <div className="ca-race-row">
              <span>{C.proof.race.before.k}</span>
              <div className="ca-track">
                <i className="slow" />
              </div>
              <b>{C.proof.race.before.v}</b>
            </div>
            <div className="ca-race-row after">
              <span>{C.proof.race.after.k}</span>
              <div className="ca-track">
                <i className="fast" />
              </div>
              <b>{C.proof.race.after.v}</b>
            </div>
            <p>{C.proof.race.caption}</p>
          </div>
          <div className="ca-ba">
            {[C.proof.before, C.proof.after].map((col, ci) => (
              <div key={col.title} className={`ca-ba-col${ci ? " after" : ""}`}>
                <p className="ca-ba-k">{col.title}</p>
                <ol>
                  {col.items.map((it) => (
                    <li key={it.t}>
                      <b>{it.t}</b>
                      <span>{it.v}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S8. WHO IT'S FOR */}
      <section className="gm-sec" aria-labelledby="ca-f-title">
        <div className="gm-wrap">
          <div className="gm-head" style={{ marginBottom: 36 }}>
            <div>
              <p className="gm-eyebrow">{C.fit.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ca-f-title">
                  <Title parts={C.fit.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <div className="gm-fit">
            <div className="gm-fit-col yes">
              <h3 className="display">{C.fit.yesTitle}</h3>
              <ul>
                {C.fit.yes.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="gm-fit-col no">
              <h3 className="display">{C.fit.noTitle}</h3>
              <ul>
                {C.fit.no.map((n) => (
                  <li key={n.text}>
                    {n.text}
                    {"link" in n && n.link ? (
                      <>
                        <a href={n.link.href}>{n.link.label}</a>
                        {n.after}
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gm-chips">
            {C.fit.industries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** S10. Related services: after the FAQ, before Contact (as in the HTML). */
export function CrmAutomationRelated() {
  return (
    <section className="gm gm-sec" aria-labelledby="ca-rel-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 32 }}>
          <h2 className="gm-h2 small display" id="ca-rel-title">
            {C.related.title}
          </h2>
        </div>
        <div className="gm-related">
          {C.related.items.map((r) => (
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
