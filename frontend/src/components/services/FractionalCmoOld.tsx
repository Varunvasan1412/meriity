"use client";
// Earlier version of the Fractional CMO page (kept for reference; no longer used by app/fractional-cmo).
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fractionalCmo as F } from "@/content/fractionalCmoOld";
import { gsap, ScrollTrigger, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

const pad = (n: number) => String(n + 1).padStart(2, "0");

const Arrow = () => (
  <svg className="fcmo-arr size-4 transition-transform duration-300" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CSS = `
/* =========================================================================
   FRACTIONAL CMO SERVICE PAGE - HIGH-FIDELITY DESIGN SYSTEM
   ========================================================================= */

.fcmo { font-family: var(--font-body-face), 'Inter', sans-serif; color: #111; -webkit-font-smoothing: antialiased; }
.fcmo-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }

/* Typography */
.fcmo-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #C4323A; }
.fcmo-eyebrow.light { color: #FF8A8E; }

.fcmo .fcmo-h2 { margin: 0; font-size: clamp(2.5rem, 12.5vw, 3.25rem); line-height: .97; font-weight: 900; letter-spacing: -0.04em; color: inherit; }
.fcmo-h2 .red { color: #EC565D; }
.fcmo-lead { margin: 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.fcmo-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 56px; margin-bottom: 56px; }
.fcmo-head > div { flex: 1 1 560px; min-width: 0; }
.fcmo-head .fcmo-lead { flex: 0 1 460px; }

/* Sections Rhythm & Spacing */
.fcmo-sec { padding: 80px 0; background: #fff; color: #111; }
.fcmo-sec.grey { background: #F2F2F3; }
.fcmo-sec.dark { background: #0E0E10; color: #fff; }
.fcmo-sec.dark .fcmo-lead { color: #C9C6D1; }

/* Buttons */
.fcmo-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 10px; text-decoration: none;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 700; transition: background-color .3s, border-color .3s; }
.fcmo-btn.red { background: #D03C44; color: #fff; }
.fcmo-btn.red:hover { background: #B8323A; }
.fcmo-btn.ghost { color: #fff; border: 1.5px solid rgba(255,255,255,.55); background: transparent; }
.fcmo-btn.ghost:hover { border-color: #fff; }
.fcmo-btn .fcmo-arr { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.fcmo-btn:hover .fcmo-arr { transform: translateX(5px); }

/* =========================================================================
   S1. SERVICE HERO
   ========================================================================= */
.fcmo-hero { position: relative; isolation: isolate; overflow: hidden; color: #fff; padding: 120px 0 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column;
  background: #0E0E10; }
.fcmo-hero-bg { position: absolute; inset: 0; z-index: -2; }
.fcmo-hero-bg img { width: 100%; height: 100%; object-fit: cover; object-position: center center; display: block; }
.fcmo-hero-shade { position: absolute; inset: 0; z-index: -1;
  background:
    radial-gradient(70% 60% at 88% 8%, rgba(28,42,74,.55) 0%, rgba(28,42,74,0) 70%),
    linear-gradient(180deg, rgba(14,14,16,.78) 0%, rgba(14,14,16,.84) 35%, rgba(14,14,16,.92) 70%, #0E0E10 100%); }
.fcmo-hero > .fcmo-wrap { width: 100%; }
.fcmo-hero-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; align-content: center; }
.fcmo-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 28px; font-size: 14px; color: #D6D3E0; }
.fcmo-crumbs a { color: #F1EFF5; text-decoration: none; }
.fcmo-crumbs a:hover { color: #fff; }

.fcmo .fcmo-h1 { margin: 0; font-size: clamp(2.25rem, 11.2vw, 2.875rem); line-height: .98; font-weight: 900; letter-spacing: -0.042em; color: #fff; text-shadow: 0 2px 30px rgba(0,0,0,.45); }
.fcmo-h1 .red { color: #FF6B72; }

.fcmo-hero-lead { margin: 26px 0 32px; max-width: 640px; font-size: 20px; line-height: 1.6; color: #F1EFF5; text-shadow: 0 1px 16px rgba(0,0,0,.6); }
.fcmo-hero .fcmo-btn.ghost { background: rgba(14,14,16,.5); border-color: rgba(255,255,255,.8); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.fcmo-ctas { display: flex; flex-wrap: wrap; gap: 12px; }

/* Hero At a glance glass card */
.fcmo-glance { margin: 0; background: rgba(14,14,16,.72); border: 1px solid rgba(255,255,255,.16); border-radius: 24px; padding: 26px;
  -webkit-backdrop-filter: blur(16px) saturate(1.2); backdrop-filter: blur(16px) saturate(1.2); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.fcmo-glance dl div { position: relative; padding-left: 34px !important; }
.fcmo-glance dl div::before { content: attr(data-n); position: absolute; left: 0; top: clamp(8px, 1.5vh, 15px); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 12px; font-weight: 800; color: #FF8A8E; }
.fcmo-glance-h { margin: 0 0 18px; font-size: 14px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.fcmo-glance dl { margin: 0; display: flex; flex-direction: column; }
.fcmo-glance dl div { padding: 14px 0; border-top: 1px solid #2A2A30; }
.fcmo-glance dt { font-size: 13px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #8F8C99; }
.fcmo-glance dd { margin: 6px 0 0; font-size: 17px; line-height: 1.45; color: #fff; }

.fcmo-statement { margin: 56px 0 0; padding: 40px 0; border-top: 1px solid rgba(255,255,255,.14); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 28px; line-height: 1.05; font-weight: 900; letter-spacing: -0.036em; text-transform: uppercase; color: #8F8A9C; }
.fcmo-statement span { color: #fff; }

/* =========================================================================
   S1b. FEATURE IMAGE (WHITEBOARD STRATEGY)
   ========================================================================= */
.fcmo-feature { background: linear-gradient(180deg, #0E0E10 0 52%, #fff 52% 100%); padding: 32px 0 64px; }
.fcmo-feature-frame { position: relative; width: 100%; aspect-ratio: 16 / 7; border-radius: 32px; overflow: hidden; background: #0E0E10; box-shadow: 0 40px 80px -40px rgba(0,0,0,.5); border: 1px solid rgba(255,255,255,.12); }
.fcmo-feature-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center 38%; display: block; }
.fcmo-feature-caption { margin-top: 16px; font-size: 14px; font-weight: 600; color: #5A5664; text-align: center; }

/* =========================================================================
   S2. THE PROBLEM (PAIN CARDS)
   ========================================================================= */
.fcmo-pains { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px 20px; }
.fcmo-pain { border-top: 2px solid #111; padding-top: 24px; }
.fcmo-pn { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #C4323A; }
.fcmo-pain h3 { margin: 12px 0 10px; font-size: 26px; line-height: 1.1; font-weight: 900; letter-spacing: -.8px; }
.fcmo-pain p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; }

/* =========================================================================
   S2b. ONE LEADER (CMO HUB) - LIVELY & INTERACTIVE
   ========================================================================= */
.fcmo-hub { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 280px minmax(0, 1.15fr); gap: 36px; align-items: center; background: #F8F8FA; border: 1px solid #E4E2E8; border-radius: 32px; padding: 48px 40px; box-shadow: 0 10px 40px -20px rgba(0,0,0,.06); }
.fcmo-hub-col { display: flex; flex-direction: column; gap: 16px; }
.fcmo-hub-h { margin: 0 0 12px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }

.fcmo-plats { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.fcmo-plats span { padding: 8px 16px; border-radius: 999px; background: #fff; border: 1.5px solid #D6D4DC; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 700; color: #2B2833; box-shadow: 0 2px 8px rgba(0,0,0,.04); transition: all .35s cubic-bezier(.16,1,.3,1); cursor: pointer; }
.fcmo-plats span.active, .fcmo-plats span:hover { background: #0E0E10; color: #fff; border-color: #0E0E10; transform: translateY(-2px); box-shadow: 0 8px 18px -4px rgba(0,0,0,.3); }

/* The Central CMO Core Circle with pulsing flow lines */
.fcmo-hub-core { position: relative; aspect-ratio: 1; border-radius: 50%; background: #0E0E10; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 28px; box-shadow: 0 0 0 14px #F2F2F3, 0 0 0 15px #D9D7DE, 0 20px 50px -10px rgba(236,86,93,.35); transition: transform .4s ease, box-shadow .4s ease; cursor: pointer; }
.fcmo-hub-core:hover { transform: scale(1.04); box-shadow: 0 0 0 14px #E7E6EA, 0 0 0 15px #D03C44, 0 24px 60px -10px rgba(236,86,93,.5); }
.fcmo-hub-core span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 48px; font-weight: 900; letter-spacing: -2px; color: #EC565D; line-height: 1; }
.fcmo-hub-core b { margin-top: 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; }
.fcmo-hub-core em { margin-top: 4px; font-style: normal; font-size: 13px; color: #B9B6C2; }

/* Animated Dash lines connecting the hub */
.fcmo-hub-core .fl { position: absolute; top: 50%; width: 42px; height: 2px; background: repeating-linear-gradient(90deg, #EC565D 0 8px, transparent 8px 14px); background-size: 14px 2px; animation: fcmoDash .8s linear infinite; pointer-events: none; }
.fcmo-hub-core .fl.l { left: -52px; }
.fcmo-hub-core .fl.r { right: -52px; }
@keyframes fcmoDash { to { background-position: 14px 0; } }

.fcmo-hub-out { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.fcmo-hub-out li { padding: 12px 0; border-top: 1px solid #E4E2E8; display: flex; flex-direction: column; gap: 3px; transition: transform .2s ease; }
.fcmo-hub-out li:hover { transform: translateX(4px); }
.fcmo-hub-out li:first-child { border-top: 0; }
.fcmo-hub-out b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; color: #111; }
.fcmo-hub-out span { font-size: 15px; color: #5A5664; line-height: 1.45; }

/* =========================================================================
   S3. WHAT'S INCLUDED (WHITE CARD ON BLACK BAND)
   ========================================================================= */
.fcmo-band { background: #0E0E10; padding: 24px 0; }
.fcmo-band-card { background: #fff; color: #111; border-radius: 24px; padding: 48px 20px 32px; }
.fcmo-inc-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.fcmo-inc-card { background: #F8F8FA; border: 1px solid #E4E2E8; border-radius: 22px; padding: 32px 28px; display: flex; flex-direction: column; gap: 12px; transition: transform .35s cubic-bezier(.16,1,.3,1), box-shadow .35s, border-color .35s, background-color .35s; }
.fcmo-inc-card:hover { transform: translateY(-4px); background: #fff; border-color: #EC565D; box-shadow: 0 24px 44px -20px rgba(0,0,0,.15); }
.fcmo-inc-icon { width: 48px; height: 48px; border-radius: 12px; background: rgba(208,60,68,.08); display: flex; align-items: center; justify-content: center; }
.fcmo-inc-icon svg { width: 26px; height: 26px; stroke: #C4323A; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.fcmo-inc-card h3 { margin: 4px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 24px; font-weight: 900; letter-spacing: -.6px; }
.fcmo-inc-card p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }

/* =========================================================================
   S3b. CREDENTIAL (MELBOURNE BUSINESS SCHOOL ALUMNI)
   ========================================================================= */
.fcmo-cred { background: #14305E; color: #fff; padding: 80px 0; }
.fcmo-cred-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.fcmo-cred-badge { display: inline-flex; align-items: center; gap: 12px; margin: 0; padding: 12px 20px; border: 1px solid rgba(255,255,255,.28); border-radius: 999px;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 16px; font-weight: 700; color: #fff; }
.fcmo-cred-badge i { width: 10px; height: 10px; background: #EC565D; display: inline-block; }
.fcmo-cred-lead { margin: 26px 0 0; max-width: 640px; font-size: 20px; line-height: 1.6; color: #C7CFE0; }
.fcmo-cred-photo { margin-top: 36px; max-width: 640px; aspect-ratio: 16 / 9; border-radius: 24px; overflow: hidden; background: #1C3D73; position: relative; border: 1px solid rgba(255,255,255,.16); box-shadow: 0 30px 60px -20px rgba(0,0,0,.5); }
.fcmo-cred-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fcmo-cred-points { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; }
.fcmo-cred-points li { display: flex; gap: 22px; padding: 28px 0; border-top: 1px solid rgba(255,255,255,.16); }
.fcmo-cred-points li:last-child { border-bottom: 1px solid rgba(255,255,255,.16); }
.fcmo-cred-points span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #FF8A8E; padding-top: 6px; }
.fcmo-cred-points h3 { margin: 0 0 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; font-weight: 900; letter-spacing: -.8px; color: #fff; }
.fcmo-cred-points p { margin: 0; font-size: 17px; line-height: 1.55; color: #C7CFE0; }

/* =========================================================================
   S4. HOW IT WORKS (FIRST 90 DAYS) - SEQUENTIAL HIGHLIGHT
   ========================================================================= */
.fcmo-steps { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.fcmo-step { background: #fff; border-radius: 24px; padding: 30px; display: flex; flex-direction: column; gap: 10px; min-height: 260px;
  outline: 2px solid transparent; outline-offset: 3px; transition: outline-color .4s, box-shadow .4s; }
.fcmo-step.active { outline-color: #EC565D; box-shadow: 0 24px 40px -26px rgba(208,60,68,.5); }
.fcmo-step .when { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; font-weight: 900; letter-spacing: -1.4px; color: #C9C7CF; }
.fcmo-step .st-stage { margin-top: auto; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.fcmo-step h3 { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; font-weight: 900; letter-spacing: -.8px; }
.fcmo-step p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.fcmo-step.dark { background: #111; color: #fff; }
.fcmo-step.dark .when { color: #EC565D; }
.fcmo-step.dark .st-stage { color: #FF8A8E; }
.fcmo-step.dark p { color: #C9C6D1; }

/* =========================================================================
   S5. ENGAGEMENT MODELS
   ========================================================================= */
.fcmo-models { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px 20px; align-items: stretch; }
.fcmo-model { position: relative; background: #17171B; border: 1px solid #2A2A30; border-radius: 26px; padding: 36px 28px; display: flex; flex-direction: column; gap: 12px;
  transition: transform .35s cubic-bezier(.16,1,.3,1); }
.fcmo-model:hover { transform: translateY(-4px); }
.fcmo-model.featured { background: #14305E; border-color: #2C4E86; }
.fcmo-badge { position: absolute; top: -14px; left: 28px; background: #D03C44; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 12px; border-radius: 999px; }
.fcmo-m-name { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 32px; font-weight: 900; letter-spacing: -1px; }
.fcmo-m-type { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #FF8A8E; }
.fcmo-m-desc { margin: 0; font-size: 17px; line-height: 1.55; color: #C9C6D1; }
.fcmo-model ul { margin: 8px 0 18px; padding: 18px 0 0; list-style: none; border-top: 1px solid rgba(255,255,255,.14); display: flex; flex-direction: column; gap: 10px; flex: 1; }
.fcmo-model li { position: relative; padding-left: 24px; font-size: 16px; color: #E4E1EA; }
.fcmo-model li::before { content: ""; position: absolute; left: 0; top: .5em; width: 10px; height: 10px; background: #EC565D; }
.fcmo-model .fcmo-btn { width: 100%; margin-top: auto; }

/* =========================================================================
   S6. COMPARISON TABLE
   ========================================================================= */
.fcmo-cmp-wrap { overflow-x: auto; border-radius: 24px; border: 1px solid #E4E2E8; -webkit-overflow-scrolling: touch; }
.fcmo-cmp { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 17px; }
.fcmo-cmp th, .fcmo-cmp td { padding: 20px 24px; text-align: left; border-bottom: 1px solid #E4E2E8; }
.fcmo-cmp thead th { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; background: #F2F2F3; }
.fcmo-cmp thead .us { background: #D03C44; color: #fff; }
.fcmo-cmp tbody th { font-weight: 700; color: #111; width: 26%; }
.fcmo-cmp td { color: #5A5664; }
.fcmo-cmp .us { background: #111; color: #fff; font-weight: 600; }
.fcmo-cmp tr:last-child th, .fcmo-cmp tr:last-child td { border-bottom: 0; }

/* =========================================================================
   S7. PROOF & TESTIMONIALS
   ========================================================================= */
.fcmo-proof { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; }
.fcmo-case { margin-top: 40px; background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 24px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; align-items: center; color: #fff; }
.fcmo-case-img { aspect-ratio: 4 / 3; border-radius: 18px; overflow: hidden; background: #26262C; }
.fcmo-case-img img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.fcmo-case .tag-sm { color: #FF8A8E; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; margin: 0; }
.fcmo-case h3 { margin: 8px 0 0; font-size: 36px; font-weight: 900; letter-spacing: -1.2px; }
.fcmo-big { margin: 8px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 72px; line-height: .9; font-weight: 900; letter-spacing: -4px; color: #EC565D; }
.fcmo-stat-l { margin: 10px 0 18px; font-size: 16px; line-height: 1.5; color: #C9C6D1; }
.fcmo-case a { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 700; color: #fff; text-decoration: underline; text-underline-offset: 5px; }
.fcmo-case a:hover { color: #FF8A8E; }

.fcmo-quote { margin: 0; background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 32px; color: #fff; }
.fcmo-qmark { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 110px; line-height: .6; font-weight: 900; color: #EC565D; }
.fcmo-quote blockquote { margin: 16px 0 28px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; line-height: 1.3; font-weight: 500; color: #E4E1EA; }
.fcmo-quote mark { background: none; color: #fff; font-weight: 700; box-shadow: inset 0 -.12em 0 rgba(236,86,93,.75); }
.fcmo-quote figcaption { display: flex; align-items: center; gap: 14px; }
.fcmo-face { flex: none; width: 56px; height: 56px; border-radius: 50%; overflow: hidden; background: #26262C; }
.fcmo-face img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fcmo-quote figcaption b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.fcmo-quote figcaption span { font-size: 15px; color: #B9B6C2; }

/* =========================================================================
   S8. WHO IT'S FOR
   ========================================================================= */
.fcmo-fit { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.fcmo-fit-col { border-radius: 24px; padding: 30px; }
.fcmo-fit-col.yes { background: #111; color: #fff; }
.fcmo-fit-col.no { background: #F2F2F3; }
.fcmo-fit-col h3 { margin: 0 0 18px; font-size: 28px; font-weight: 900; letter-spacing: -.8px; }
.fcmo-fit-col ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; }
.fcmo-fit-col li { position: relative; padding-left: 32px; font-size: 18px; line-height: 1.5; }
.fcmo-fit-col.yes li { color: #E4E1EA; }
.fcmo-fit-col.no li { color: #5A5664; }
.fcmo-fit-col.yes li::before { content: "✓"; position: absolute; left: 0; color: #EC565D; font-weight: 800; }
.fcmo-fit-col.no li::before { content: "–"; position: absolute; left: 4px; color: #8F8C99; font-weight: 800; }
.fcmo-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
.fcmo-chips span { border: 1.5px solid #E4E2E8; border-radius: 999px; padding: 10px 18px; font-weight: 600; font-size: 15px; }

/* =========================================================================
   S10. RELATED SERVICES
   ========================================================================= */
.fcmo-related { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.fcmo-related a { display: flex; flex-direction: column; gap: 10px; padding: 32px; border-radius: 24px; background: #F2F2F3; color: #111; text-decoration: none;
  transition: background-color .3s, color .3s, transform .35s cubic-bezier(.16,1,.3,1); }
.fcmo-related a:hover { background: #111; color: #fff; transform: translateY(-4px); }
.fcmo-related span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.fcmo-related a:hover span { color: #FF8A8E; }
.fcmo-related b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 32px; font-weight: 900; letter-spacing: -1px; }
.fcmo-related em { font-style: normal; font-size: 16px; color: #5A5664; transition: color .3s; }
.fcmo-related a:hover em { color: #C9C6D1; }

.fcmo .fcmo-h2.small { font-size: clamp(2rem, 8vw, 3rem); letter-spacing: -1.8px; }

/* =========================================================================
   RESPONSIVE BREAKPOINTS (MATCHING GROWTH MARKETING 1:1)
   ========================================================================= */
@media (min-width: 641px) {
  .fcmo .fcmo-h1 { font-size: clamp(2.875rem, 7vw, 4.5rem); }
  .fcmo-pains, .fcmo-steps, .fcmo-related { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fcmo-band { padding: 80px 0; }
  .fcmo-band-card { padding: 88px 56px 64px; border-radius: 32px; }
  .fcmo-case { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .fcmo-big { font-size: 96px; }
  .fcmo-quote { padding: 40px; }
  .fcmo-quote blockquote { font-size: 26px; }
  .fcmo-fit-col { padding: 36px; }
}

@media (min-width: 761px) {
  .fcmo .fcmo-h2 { font-size: 84px; letter-spacing: -3.6px; }
  .fcmo .fcmo-h2.small { font-size: 48px; }
  .fcmo-sec, .fcmo-cred { padding: 120px 0; }
  .fcmo-hero { padding-top: 150px; }
  .fcmo-statement { margin-top: 96px; font-size: 44px; }
}

@media (min-width: 1001px) {
  .fcmo-fit { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fcmo-models, .fcmo-related, .fcmo-inc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (min-width: 1024px) {
  .fcmo-hero { padding-top: clamp(92px, 14vh, 150px); }
  .fcmo-hero-bg img { object-position: center; }
  .fcmo-hero-shade { background:
    radial-gradient(60% 55% at 90% 6%, rgba(28,42,74,.5) 0%, rgba(28,42,74,0) 70%),
    linear-gradient(90deg, rgba(14,14,16,.94) 0%, rgba(14,14,16,.86) 38%, rgba(14,14,16,.5) 66%, rgba(14,14,16,.6) 100%),
    linear-gradient(180deg, rgba(14,14,16,.7) 0%, rgba(14,14,16,0) 22%, rgba(14,14,16,0) 58%, rgba(14,14,16,.92) 84%, #0E0E10 100%); }
  .fcmo-hero-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: clamp(32px, 3.6vw, 56px); }
  .fcmo-crumbs { margin-bottom: clamp(10px, 2.4vh, 28px); }
  .fcmo-hero .fcmo-eyebrow { margin-bottom: clamp(8px, 1.4vh, 14px); }
  .fcmo .fcmo-h1 { font-size: min(5rem, 5.6vw, 9.4vh); }
  .fcmo-hero-lead { margin: clamp(12px, 2.4vh, 26px) 0 clamp(16px, 3.2vh, 32px); font-size: clamp(16px, 2.2vh, 20px); }
  .fcmo-hero .fcmo-btn { min-height: clamp(46px, 6.2vh, 56px); }
  .fcmo-glance { padding: clamp(16px, 2.8vh, 30px); }
  .fcmo-glance-h { margin-bottom: clamp(8px, 1.6vh, 18px); }
  .fcmo-glance dl div { padding: clamp(5px, 1.3vh, 14px) 0; }
  .fcmo-glance dt { font-size: clamp(11px, 1.6vh, 13px); }
  .fcmo-glance dd { margin-top: clamp(1px, .5vh, 6px); font-size: clamp(13.5px, 1.95vh, 17px); line-height: 1.4; }
  .fcmo-statement { margin-top: clamp(20px, 5.5vh, 96px); padding: clamp(14px, 3.4vh, 40px) 0; font-size: min(44px, 3.2vw, 4.4vh); }
}

@media (min-width: 1101px) {
  .fcmo-pains, .fcmo-steps { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .fcmo-proof { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; }
  .fcmo-cred-grid { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 72px; }
  .fcmo-step { min-height: 300px; }
}

@media (max-width: 1000px) {
  .fcmo-hub { grid-template-columns: 1fr; justify-items: center; text-align: center; gap: 32px; padding: 36px 20px; }
  .fcmo-hub-core .fl { display: none; }
  .fcmo-hub-core { width: min(260px, 80vw); margin: 0 auto; }
  .fcmo-plats { justify-content: center; }
  .fcmo-hub-out li { text-align: left; }
}
`;

const Head = ({
  id,
  eyebrow,
  title,
  lead,
  light = false,
}: {
  id: string;
  eyebrow: string;
  title: { quiet: string; accent?: string };
  lead?: string;
  light?: boolean;
}) => (
  <div className="fcmo-head">
    <div>
      <p className={`fcmo-eyebrow ${light ? "light" : ""}`}>{eyebrow}</p>
      <BlurReveal as="h2" className="fcmo-h2 display">
        <span id={id}>
          {title.quiet}
          {title.accent ? (
            <>
              {" "}
              <span className="red">{title.accent}</span>
            </>
          ) : null}
        </span>
      </BlurReveal>
    </div>
    {lead ? <p className="fcmo-lead">{lead}</p> : null}
  </div>
);

export function FractionalCmoRelated() {
  return (
    <section className="fcmo-sec grey" aria-labelledby="fcmo-rel-title">
      <div className="fcmo-wrap">
        <div className="fcmo-head" style={{ marginBottom: 32 }}>
          <div>
            <p className="fcmo-eyebrow">{F.related.eyebrow}</p>
            <BlurReveal as="h2" className="fcmo-h2 small display">
              <span id="fcmo-rel-title">{F.related.title}</span>
            </BlurReveal>
          </div>
        </div>
        <div className="fcmo-related">
          {F.related.items.map((r) => (
            <Link key={r.title} href={r.href}>
              <span>{r.num}</span>
              <b>{r.title}</b>
              <em>{r.desc}</em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FractionalCmo() {
  const scope = useRef<HTMLDivElement>(null);

  // Active step sequence: cycles through the 4 steps every 2.4s
  const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % F.steps.stages.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  // Active channel in Hub: cycles through the 7 channels every 1.8s for liveliness
  const [activeChannel, setActiveChannel] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveChannel((prev) => (prev + 1) % F.hub.bringsTogether.tags.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({
          trigger,
          start,
          toggleActions: "play none none none" as const,
        });

        // Hero photo settles from slight zoom; copy rises after title; glance card slides up
        gsap.from(".fcmo-hero-bg img", { scale: 1.12, duration: 2.4, ease: EASE });
        gsap.from(".fcmo-crumbs, .fcmo-hero .fcmo-eyebrow", { y: 16, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
        gsap.from(".fcmo-hero-lead, .fcmo-ctas", { y: 24, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, delay: 0.55 });
        gsap.from(".fcmo-glance", { y: 50, opacity: 0, duration: 1.3, ease: EASE, delay: 0.5, clearProps: "transform,opacity" });
        gsap.from(".fcmo-glance dl div", { y: 14, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, delay: 0.75 });
        gsap.from(".fcmo-statement", { y: 30, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".fcmo-statement", "top 95%") });

        // Numbers count up when scrolled into view
        gsap.utils.toArray<HTMLElement>(".fcmo-count").forEach((el) => {
          const raw = el.dataset.value || "0";
          const end = Number(raw);
          const dec = (raw.split(".")[1] || "").length;
          const o = { v: 0 };
          el.textContent = (0).toFixed(dec);
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: once(el, "top 90%"),
            onUpdate: () => {
              el.textContent = o.v.toFixed(dec);
            },
          });
        });

        // Cards rise in, paced apart
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform", scrollTrigger: once(trigger) });

        rise(".fcmo-pain", ".fcmo-pains");
        rise(".fcmo-hub", ".fcmo-hub", 40);
        rise(".fcmo-inc-card", ".fcmo-inc-grid");
        rise(".fcmo-cred-points li", ".fcmo-cred-points", 24);
        rise(".fcmo-step", ".fcmo-steps");
        rise(".fcmo-model", ".fcmo-models", 50);
        rise(".fcmo-cmp-wrap", ".fcmo-cmp-wrap", 40);
        rise(".fcmo-case, .fcmo-quote", ".fcmo-proof", 40);
        rise(".fcmo-fit-col", ".fcmo-fit", 40);
        rise(".fcmo-related a", ".fcmo-related", 30);

        gsap.from(".fcmo-cred-photo", {
          clipPath: "inset(0% 0% 100% 0% round 24px)",
          duration: 1.4,
          ease: EASE,
          scrollTrigger: once(".fcmo-cred-photo"),
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      gsap.utils.toArray<HTMLImageElement>(".fcmo img").forEach((im) => !im.complete && im.addEventListener("load", refresh, { once: true }));
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="fcmo">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* S1. SERVICE HERO */}
      <header className="fcmo-hero" id="top" aria-labelledby="fcmo-hero-title">
        <div className="fcmo-hero-bg" aria-hidden="true">
          <Image
            src={F.hero.image.src}
            alt={F.hero.image.alt}
            fill
            priority
            unoptimized
          />
        </div>
        <div className="fcmo-hero-shade" aria-hidden="true" />

        <div className="fcmo-wrap fcmo-hero-grid">
          <div>
            <nav className="fcmo-crumbs" aria-label="Breadcrumb">
              {F.hero.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? <span aria-hidden="true" className="opacity-40 mr-2.5">/</span> : null}
                  {"href" in c && c.href ? (
                    <Link href={c.href}>{c.label}</Link>
                  ) : (
                    <span aria-current={i === F.hero.crumbs.length - 1 ? "page" : undefined}>{c.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <p className="fcmo-eyebrow light">{F.hero.eyebrow}</p>

            <BlurReveal as="h1" className="fcmo-h1 display" immediate>
              <span id="fcmo-hero-title">
                {F.hero.title.lead} <span className="red">{F.hero.title.punch}</span>
              </span>
            </BlurReveal>

            <p className="fcmo-hero-lead">{F.hero.lead}</p>

            <div className="fcmo-ctas">
              <a className="fcmo-btn red" href={F.hero.ctas[0].href}>
                {F.hero.ctas[0].label} <Arrow />
              </a>
              <a className="fcmo-btn ghost" href={F.hero.ctas[1].href}>
                {F.hero.ctas[1].label}
              </a>
            </div>
          </div>

          <aside className="fcmo-glance" aria-label={F.hero.glanceTitle}>
            <p className="fcmo-glance-h">{F.hero.glanceTitle}</p>
            <dl>
              {F.hero.glance.map((g, i) => (
                <div key={g.dt} data-n={pad(i)}>
                  <dt>{g.dt}</dt>
                  <dd>{g.dd}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="fcmo-wrap">
          <p className="fcmo-statement">
            {F.hero.statement.quiet} <span>{F.hero.statement.loud}</span>
          </p>
        </div>
      </header>

      {/* S1b. FEATURE IMAGE (WHITEBOARD LEADERSHIP SESSION) */}
      <section className="fcmo-feature" aria-label="Strategy & Leadership">
        <div className="fcmo-wrap">
          <div className="fcmo-feature-frame">
            <Image
              src={F.featureImage.src}
              alt={F.featureImage.alt}
              fill
              priority
              unoptimized
            />
          </div>
          <p className="fcmo-feature-caption">{F.featureImage.caption}</p>
        </div>
      </section>

      {/* S2. THE PROBLEM */}
      <section className="fcmo-sec" aria-labelledby="fcmo-p-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-p-title"
            eyebrow={F.problem.eyebrow}
            title={F.problem.title}
            lead={F.problem.lead}
          />

          <div className="fcmo-pains">
            {F.problem.pains.map((p) => (
              <div key={p.num} className="fcmo-pain">
                <span className="fcmo-pn">{p.num}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S2b. ONE LEADER (CMO HUB) - WHAT CHANGES WITH LIVELY MOTION */}
      <section className="fcmo-sec grey" aria-labelledby="fcmo-hub-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-hub-title"
            eyebrow={F.hub.eyebrow}
            title={F.hub.title}
            lead={F.hub.lead}
          />

          <div className="fcmo-hub">
            <div className="fcmo-hub-col">
              <p className="fcmo-hub-h">{F.hub.bringsTogether.heading}</p>
              <div className="fcmo-plats">
                {F.hub.bringsTogether.tags.map((t, idx) => (
                  <span
                    key={t}
                    className={idx === activeChannel ? "active" : ""}
                    onMouseEnter={() => setActiveChannel(idx)}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="fcmo-hub-core group">
              <i className="fl l" aria-hidden="true" />
              <i className="fl r" aria-hidden="true" />
              <span>{F.hub.core.badge}</span>
              <b>{F.hub.core.title}</b>
              <em>{F.hub.core.sub}</em>
            </div>

            <div className="fcmo-hub-col">
              <p className="fcmo-hub-h">{F.hub.delivers.heading}</p>
              <ul className="fcmo-hub-out">
                {F.hub.delivers.items.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    <span>{item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* S3. WHAT'S INCLUDED */}
      <section className="fcmo-band" aria-labelledby="fcmo-w-title">
        <div className="fcmo-wrap">
          <div className="fcmo-band-card">
            <Head
              id="fcmo-w-title"
              eyebrow={F.included.eyebrow}
              title={F.included.title}
              lead={F.included.lead}
            />

            <div className="fcmo-inc-grid">
              {F.included.cards.map((c) => (
                <div key={c.title} className="fcmo-inc-card">
                  <div className="fcmo-inc-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {c.icon === "growth" && <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />}
                      {c.icon === "budget" && (
                        <>
                          <circle cx="12" cy="12" r="8" />
                          <path d="M12 8v8M8 12h8" />
                        </>
                      )}
                      {c.icon === "team" && <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />}
                      {c.icon === "positioning" && <path d="M4 6h16M4 12h10M4 18h7" />}
                      {c.icon === "systems" && (
                        <>
                          <rect x="3" y="4" width="18" height="14" rx="2" />
                          <path d="M7 14v-3M12 14V8M17 14v-5" />
                        </>
                      )}
                      {c.icon === "review" && <path d="M8 4h8l4 4v12H4V4h4zM8 12h8M8 16h5" />}
                    </svg>
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S3b. CREDENTIAL (MELBOURNE BUSINESS SCHOOL ALUMNI) */}
      <section className="fcmo-cred" aria-labelledby="fcmo-cr-title">
        <div className="fcmo-wrap fcmo-cred-grid">
          <div>
            <p className="fcmo-cred-badge">
              <i aria-hidden="true" />
              {F.cred.badge}
            </p>
            <p className="fcmo-eyebrow light" style={{ marginTop: 28 }}>
              {F.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="fcmo-h2 display">
              <span id="fcmo-cr-title">
                {F.cred.title.quiet} <span className="red">{F.cred.title.accent}</span>
              </span>
            </BlurReveal>
            <p className="fcmo-cred-lead">{F.cred.lead}</p>
            <div className="fcmo-cred-photo">
              <Image
                src={F.cred.photo.src}
                alt={F.cred.photo.alt}
                fill
                unoptimized
              />
            </div>
          </div>

          <ul className="fcmo-cred-points">
            {F.cred.points.map((p) => (
              <li key={p.num}>
                <span>{p.num}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* S4. HOW IT WORKS (FIRST 90 DAYS) */}
      <section className="fcmo-sec grey" aria-labelledby="fcmo-h-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-h-title"
            eyebrow={F.steps.eyebrow}
            title={{ quiet: F.steps.title }}
            lead={F.steps.lead}
          />

          <ol className="fcmo-steps">
            {F.steps.stages.map((s, idx) => (
              <li
                key={s.stage}
                className={`fcmo-step ${s.dark ? "dark" : ""} ${idx === activeStep ? "active" : ""}`}
                onMouseEnter={() => setActiveStep(idx)}
              >
                <span className="when">{s.when}</span>
                <span className="st-stage">{s.stage}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* S5. ENGAGEMENT MODELS */}
      <section className="fcmo-sec dark" id="models" aria-labelledby="fcmo-m-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-m-title"
            eyebrow={F.models.eyebrow}
            title={F.models.title}
            lead={F.models.lead}
            light
          />

          <div className="fcmo-models">
            {F.models.cards.map((m) => (
              <article key={m.name} className={`fcmo-model ${m.featured ? "featured" : ""}`}>
                {m.badge && <span className="fcmo-badge">{m.badge}</span>}
                <p className="fcmo-m-name">{m.name}</p>
                <p className="fcmo-m-type">{m.type}</p>
                <p className="fcmo-m-desc">{m.desc}</p>
                <ul>
                  {m.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <a className={`fcmo-btn ${m.featured ? "red" : "outline"}`} href={m.ctaHref}>
                  {m.ctaText}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* S6. COMPARISON TABLE */}
      <section className="fcmo-sec" aria-labelledby="fcmo-c-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-c-title"
            eyebrow={F.comparison.eyebrow}
            title={F.comparison.title}
            lead={F.comparison.lead}
          />

          <div className="fcmo-cmp-wrap">
            <table className="fcmo-cmp">
              <thead>
                <tr>
                  <th scope="col">Criteria</th>
                  <th scope="col">{F.comparison.headers[0]}</th>
                  <th scope="col">{F.comparison.headers[1]}</th>
                  <th scope="col" className="us">
                    {F.comparison.headers[2]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {F.comparison.rows.map((row) => (
                  <tr key={row.criteria}>
                    <th scope="row">{row.criteria}</th>
                    <td>{row.fullTime}</td>
                    <td>{row.agency}</td>
                    <td className="us">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* S7. PROOF & TESTIMONIALS */}
      <section className="fcmo-sec dark" aria-labelledby="fcmo-r-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-r-title"
            eyebrow={F.proof.eyebrow}
            title={F.proof.title}
            light
          />

          <div className="fcmo-proof">
            <div className="fcmo-case">
              <div className="fcmo-case-img">
                <Image
                  src={F.proof.caseStudy.image.src}
                  alt={F.proof.caseStudy.image.alt}
                  fill
                  unoptimized
                />
              </div>
              <div>
                <p className="tag-sm">{F.proof.caseStudy.tag}</p>
                <h3>{F.proof.caseStudy.title}</h3>
                <p className="fcmo-big">
                  <span className="fcmo-count" data-value="5">5</span>×
                </p>
                <p className="fcmo-stat-l">{F.proof.caseStudy.statLabel}</p>
                <Link href={F.proof.caseStudy.linkHref}>{F.proof.caseStudy.linkText}</Link>
              </div>
            </div>

            <figure className="fcmo-quote">
              <span className="fcmo-qmark" aria-hidden="true">&ldquo;</span>
              <blockquote>
                As a start-up, our goal was to boost brand awareness and generate leads. Meriity&apos;s expertise helped us
                achieve remarkable results with high-quality leads.{" "}
                <mark>{F.proof.quote.highlight}</mark>
              </blockquote>
              <figcaption>
                <div className="fcmo-face">
                  <Image
                    src={F.proof.quote.avatar.src}
                    alt={F.proof.quote.avatar.alt}
                    fill
                    unoptimized
                  />
                </div>
                <div>
                  <b>{F.proof.quote.author}</b>
                  <span>{F.proof.quote.role}</span>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* S8. WHO IT'S FOR */}
      <section className="fcmo-sec" aria-labelledby="fcmo-f-title">
        <div className="fcmo-wrap">
          <Head
            id="fcmo-f-title"
            eyebrow={F.fit.eyebrow}
            title={F.fit.title}
          />

          <div className="fcmo-fit">
            <div className="fcmo-fit-col yes">
              <h3>{F.fit.yesTitle}</h3>
              <ul>
                {F.fit.yesList.map((y, i) => (
                  <li key={i}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="fcmo-fit-col no">
              <h3>{F.fit.noTitle}</h3>
              <ul>
                {F.fit.noList.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="fcmo-chips">
            {F.fit.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
