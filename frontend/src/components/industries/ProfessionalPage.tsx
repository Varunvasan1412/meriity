"use client";
import { useRef } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { refreshAfterImages } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, Title, pad, ok, countUps, SegIcon, LineChart, CHART_CSS, addChartFlow, type Kpi } from "./kit";

/**
 * PROFESSIONAL SERVICES: "The feature."
 * An editorial, magazine-style design for expert firms: cream paper, a masthead and byline rule, a cover photo with
 * caption, "contents" for the challenges, the client journey told in chapters with a reading-progress rule, the
 * Hills & Shores case as a feature story and the client's words as a serif pull quote.
 * Content: the client's meriity-industry-professional-services.html, every section kept.
 */
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

const CSS = `
.ps { --ink: #1A1714; --paper: #F5F1EA; --paper-2: #EDE6DA; --rule: #D8CFC0; --muted: #6A6259; --coral: #EC565D; --coral-d: #C4323A; --serif: Georgia, "Times New Roman", serif;
  color: var(--ink); background: var(--paper); }
.ps-wrap { max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.ps-kicker { margin: 0 0 14px; font-size: 12.5px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: var(--coral-d); }
.ps .ps-h2 { margin: 0; font-size: clamp(2.3rem, 4.6vw, 4rem); line-height: .98; letter-spacing: -.04em; }
.ps .ix-red { font-family: var(--serif); font-style: italic; font-weight: 400; letter-spacing: -.02em; color: var(--coral-d); }
.ps-lead { margin: 18px 0 0; max-width: 58ch; font-family: var(--serif); font-size: clamp(1.1rem, 1.4vw, 1.3rem); line-height: 1.6; color: var(--muted); }
.ps-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; margin-bottom: 48px; padding-top: 18px; border-top: 3px double var(--ink); }
@media (min-width: 1024px) { .ps-head { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 56px; align-items: end; } .ps-head .ps-lead { margin: 0; } }
.ps-sec { padding: 96px 0; }
.ps-sec.alt { background: var(--paper-2); }
.ps-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 2px; font-weight: 700; font-size: 17px;
  text-decoration: none; transition: background-color .3s, color .3s; }
.ps-btn.red { background: #D03C44; color: #fff; }
.ps-btn.red:hover { background: #B8323A; }
.ps-btn.ink { background: var(--ink); color: #fff; }
.ps-btn.ink:hover { background: #3A332C; }
.ps-btn.line { border: 1px solid var(--ink); color: var(--ink); }
.ps-btn.line:hover { background: var(--ink); color: #fff; }
.ps-btn span { transition: translate .45s cubic-bezier(.16,1,.3,1); }
.ps-btn:hover span { translate: 4px 0; }

/* HERO: masthead, headline, byline rule, cover photo and an "in this issue" sidebar. */
.ps-hero { min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 108px 0 36px; }
.ps-mast { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 20px; padding: 10px 0; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--ink);
  font-size: 12.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.ps-mast a { color: var(--ink); text-decoration: none; }
.ps-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; margin-top: 28px; }
.ps .ps-h1 { margin: 0; font-size: clamp(3rem, 7.4vw, 7rem); line-height: .9; letter-spacing: -.05em; }
.ps-byline { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--rule); }
.ps-byline p { margin: 0; flex: 1 1 380px; font-family: var(--serif); font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.55; color: var(--muted); }
.ps-byline p::first-letter { float: left; font-size: 3.4em; line-height: .85; padding: 4px 8px 0 0; color: var(--coral-d); font-weight: 700; }
.ps-ctas { display: flex; flex-wrap: wrap; gap: 10px; }
.ps-cover { margin: 0; }
.ps-cover-img { position: relative; overflow: hidden; aspect-ratio: 4 / 3; background: var(--paper-2); }
.ps-cover-img img { width: 100%; height: 100%; object-fit: cover; display: block; transform-origin: 50% 50%; }
.ps-cover figcaption { margin-top: 10px; font-family: var(--serif); font-style: italic; font-size: 14px; color: var(--muted); }
.ps-issue { border-top: 3px solid var(--ink); padding-top: 12px; }
.ps-issue > b { display: block; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; }
.ps-issue > span { display: block; margin-top: 4px; font-family: var(--serif); font-style: italic; color: var(--muted); }
.ps-issue ul { list-style: none; margin: 12px 0 0; padding: 0; }
.ps-issue li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 2px 12px; padding: 12px 0; border-bottom: 1px solid var(--rule); }
.ps-issue li small { font-size: 14px; }
.ps-issue li b { font-size: clamp(24px, 2.4vw, 32px); line-height: 1; letter-spacing: -.03em; }
.ps-issue li em { grid-column: 1 / -1; font-family: var(--serif); font-size: 13.5px; color: var(--muted); }
.ps-issue > a { display: inline-block; margin-top: 14px; color: var(--coral-d); font-weight: 700; text-decoration: none; }
.ps-statement { margin: 34px 0 0; padding: 18px 0; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--ink); text-align: center;
  font-family: var(--serif); font-size: clamp(1.2rem, 2.2vw, 1.9rem); line-height: 1.25; color: var(--muted); }
.ps-statement span { color: var(--ink); font-style: italic; }
@media (min-width: 900px) { .ps-hero-grid { grid-template-columns: minmax(0, 1.3fr) minmax(0, .7fr); } .ps-hero-grid .ps-cover { grid-column: 1; } }
@media (min-width: 1200px) { .ps-hero-grid { grid-template-columns: minmax(0, 1.25fr) minmax(0, .8fr) minmax(0, .55fr); align-items: end; gap: 36px; } .ps-hero-grid .ps-cover { grid-column: auto; } }
@media (min-width: 1024px) and (max-height: 860px) {
  .ps-hero { padding: 96px 0 20px; } .ps .ps-h1 { font-size: clamp(2.8rem, 5.6vw, 5.4rem); } .ps-hero-grid { margin-top: 18px; } .ps-byline { margin-top: 16px; }
  .ps-issue li { padding: 8px 0; } .ps-statement { margin-top: 20px; padding: 12px 0; } .ps-cover-img { aspect-ratio: 5 / 4; }
}
@media (min-width: 1024px) and (max-height: 680px) {
  .ps-hero { padding: 88px 0 12px; } .ps .ps-h1 { font-size: clamp(2.5rem, 5vw, 4.6rem); } .ps-byline p { font-size: 1rem; } .ps-issue li { padding: 6px 0; } .ps-statement { margin-top: 14px; padding: 8px 0; font-size: 1.15rem; }
}

/* CHALLENGE: contents. */
.ps-contents { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 48px; }
.ps-contents li { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 4px 16px; padding: 22px 0; border-bottom: 1px solid var(--rule); }
.ps-contents span { font-family: var(--serif); font-size: 38px; line-height: 1; color: var(--coral-d); }
.ps-contents h3 { margin: 0; font-size: 22px; letter-spacing: -.02em; }
.ps-contents p { grid-column: 2; margin: 4px 0 0; font-family: var(--serif); font-size: 16.5px; line-height: 1.55; color: var(--muted); }
@media (min-width: 900px) { .ps-contents { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* SERVICES: departments. */
.ps-depts { display: grid; grid-template-columns: minmax(0, 1fr); border-top: 1px solid var(--ink); }
.ps-dept { display: flex; flex-direction: column; gap: 10px; padding: 26px 0; border-bottom: 1px solid var(--rule); color: var(--ink); text-decoration: none; }
.ps-dept small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.ps-dept h3 { margin: 0; font-size: 26px; letter-spacing: -.03em; }
.ps-dept p { margin: 0; font-family: var(--serif); font-size: 16px; line-height: 1.55; color: var(--muted); }
.ps-dept em { margin-top: auto; font-style: normal; font-weight: 700; }
.ps-dept em span { display: inline-block; transition: translate .45s cubic-bezier(.16,1,.3,1); }
.ps-dept:hover em span { translate: 4px 0; }
.ps-dept.dark { background: var(--ink); color: #fff; padding: 26px 22px; }
.ps-dept.dark p { color: #CFC6B8; }
.ps-dept.dark small { color: #FF9A9E; }
@media (min-width: 700px) { .ps-depts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px; } }
@media (min-width: 1200px) { .ps-depts { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0; } .ps-dept { padding: 26px 22px; border-bottom: 0; border-right: 1px solid var(--rule); min-height: 300px; } .ps-dept:last-child { border-right: 0; } }

/* JOURNEY: chapters with a reading-progress rule. */
.ps-progress { position: relative; height: 3px; background: var(--rule); margin-bottom: 36px; }
.ps-progress i { position: absolute; inset: 0; background: var(--coral-d); transform-origin: left; transform: scaleX(0); }
.ps-chapters { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px; }
.ps-chap { position: relative; }
.ps-chap > span { display: block; font-family: var(--serif); font-size: clamp(56px, 6vw, 92px); line-height: .9; color: var(--coral-d); }
.ps-chap small { display: block; margin-top: 10px; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.ps-chap h3 { margin: 6px 0 8px; font-size: 26px; letter-spacing: -.03em; }
.ps-chap p { margin: 0; font-family: var(--serif); font-size: 17px; line-height: 1.55; color: var(--muted); }
.ps-chap b { display: block; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--rule); font-size: 14px; }
@media (min-width: 700px) { .ps-chapters { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .ps-chapters { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; } .ps-chap { padding: 0 24px; border-left: 1px solid var(--rule); } .ps-chap:first-child { padding-left: 0; border-left: 0; } }

/* CASE: a feature story. */
.ps-feature-img { margin: 0 0 32px; }
.ps-feature-img > div { overflow: hidden; aspect-ratio: 21 / 9; background: #fff; border: 1px solid var(--rule); }
.ps-feature-img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; display: block; }
.ps-feature-img figcaption { margin-top: 10px; font-family: var(--serif); font-style: italic; font-size: 14px; color: var(--muted); }
.ps-feature { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.ps-feature-body .ps-lead { margin-top: 0; }
.ps-facts { margin: 24px 0; }
.ps-facts div { display: grid; grid-template-columns: 110px minmax(0, 1fr); gap: 14px; padding: 10px 0; border-top: 1px solid var(--rule); }
.ps-facts dt { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); padding-top: 3px; }
.ps-facts dd { margin: 0; font-family: var(--serif); font-size: 17px; }
.ps-link { color: var(--ink); font-weight: 700; text-decoration: underline; text-decoration-color: var(--coral); text-underline-offset: 5px; }
.ps-numbers { border-top: 3px solid var(--ink); padding-top: 12px; }
.ps-numbers > b { font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; }
.ps-numbers > div { padding: 16px 0; border-bottom: 1px solid var(--rule); }
.ps-numbers strong { display: block; font-size: clamp(40px, 4vw, 60px); line-height: 1; letter-spacing: -.04em; }
.ps-numbers span { display: block; margin-top: 6px; font-family: var(--serif); font-size: 15.5px; color: var(--muted); }
@media (min-width: 1024px) { .ps-feature { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr) minmax(0, .6fr); gap: 48px; } }

/* APPROACH: the method. */
.ps-method { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 40px; counter-reset: m; }
.ps-method li { position: relative; padding: 24px 0 24px 64px; border-top: 1px solid var(--ink); }
.ps-method li::before { counter-increment: m; content: counter(m, decimal-leading-zero); position: absolute; left: 0; top: 24px; font-family: var(--serif); font-size: 30px; line-height: 1; color: var(--coral-d); }
.ps-method small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.ps-method b { display: block; margin: 4px 0; font-size: 22px; }
.ps-method p { margin: 0; font-family: var(--serif); font-size: 16.5px; line-height: 1.55; color: var(--muted); }
@media (min-width: 900px) { .ps-method { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* SEGMENTS: profiles. */
.ps-profiles { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.ps-prof { display: flex; flex-direction: column; gap: 12px; padding: 28px; background: #FBF8F3; border: 1px solid var(--rule); }
.ps-prof-top { display: flex; align-items: center; gap: 14px; }
.ps-prof-top span { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; background: var(--ink); }
.ps-prof-top svg { width: 26px; height: 26px; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ps-prof-top small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.ps-prof h3 { margin: 6px 0 0; font-size: 25px; letter-spacing: -.03em; }
.ps-prof p { margin: 0; font-family: var(--serif); font-size: 16.5px; line-height: 1.55; color: var(--muted); }
.ps-prof blockquote { margin: 6px 0; font-family: var(--serif); font-style: italic; font-size: 20px; line-height: 1.35; }
.ps-prof blockquote::before { content: "“"; color: var(--coral-d); }
.ps-prof blockquote::after { content: "”"; color: var(--coral-d); }
.ps-tags { display: flex; flex-wrap: wrap; gap: 6px 14px; margin-top: auto; padding-top: 12px; border-top: 1px solid var(--rule); font-size: 13px; font-weight: 700; letter-spacing: .04em; }
@media (min-width: 1024px) { .ps-profiles { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RESULTS: a chart, before/after figures and the pull quote. */
.ps-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
.ps-chart { margin: 0; padding: 24px; background: #FBF8F3; border: 1px solid var(--rule);
  --ix-grid: #E2DACC; --ix-axis: #8A8177; --ix-area: rgba(196,50,58,.08); --ix-line: #C4323A; --ix-dot-fill: #FBF8F3; --ix-dot-ring: #fff; --ix-v1: #1A1714; --ix-v2: #C4323A; }
.ps-chart > b { display: block; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 12px; }
.ps-figs { display: grid; gap: 0; border-top: 3px solid var(--ink); }
.ps-fig { padding: 20px 0; border-bottom: 1px solid var(--rule); }
.ps-fig small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.ps-fig h3 { margin: 4px 0 12px; font-size: 21px; }
.ps-fig-row { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.ps-fig-row s { font-family: var(--serif); font-size: 26px; color: var(--muted); text-decoration-color: var(--coral-d); }
.ps-fig-row b { font-size: 48px; line-height: 1; letter-spacing: -.04em; }
.ps-fig-row span { font-family: var(--serif); font-style: italic; color: var(--muted); }
.ps-pull { margin: 56px 0 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: center; padding: 40px 0; border-top: 3px double var(--ink); border-bottom: 3px double var(--ink); }
.ps-pull blockquote { margin: 0; font-family: var(--serif); font-size: clamp(1.4rem, 2.6vw, 2.3rem); line-height: 1.3; }
.ps-pull blockquote b { font-weight: 400; font-style: italic; color: var(--coral-d); }
.ps-pull figcaption { display: flex; align-items: center; gap: 14px; }
.ps-pull img { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; }
.ps-pull figcaption b { display: block; }
.ps-pull figcaption span { font-family: var(--serif); font-style: italic; color: var(--muted); }
.ps-extra { display: inline-block; margin-top: 24px; color: var(--ink); font-weight: 700; text-decoration: underline; text-decoration-color: var(--coral); text-underline-offset: 5px; }
@media (min-width: 1024px) { .ps-res { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 48px; } .ps-pull { grid-template-columns: minmax(0, 1fr) auto; gap: 48px; } }

/* WHY: an editor's letter. */
.ps-why { background: var(--ink); color: #fff; padding: 96px 0; }
.ps-why .ps-h2 { color: #fff; }
.ps-why .ix-red { color: #FF9A9E; }
.ps-why .ps-lead { color: #CFC6B8; }
.ps-why .ps-kicker { color: #FF9A9E; }
.ps-why .ps-head { border-color: rgba(255,255,255,.6); }
.ps-badge { display: inline-block; margin-bottom: 22px; font-family: var(--serif); font-style: italic; font-size: 18px; color: #E8DFD1; }
.ps-badge::before { content: "— "; }
.ps-cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
.ps-cols > div { padding-top: 16px; border-top: 1px solid rgba(255,255,255,.25); }
.ps-cols span { font-family: var(--serif); font-size: 30px; color: #FF9A9E; }
.ps-cols h3 { margin: 6px 0 8px; font-size: 22px; }
.ps-cols p { margin: 0; font-family: var(--serif); font-size: 16.5px; line-height: 1.6; color: #CFC6B8; }
@media (min-width: 900px) { .ps-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; } }

/* TOOLS: an index. MODELS: editions. */
.ps-index { columns: 1; column-gap: 40px; }
.ps-index > div { break-inside: avoid; padding: 16px 0; border-top: 1px solid var(--rule); }
.ps-index h3 { margin: 0 0 6px; font-size: 13px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--coral-d); }
.ps-index p { margin: 0; font-family: var(--serif); font-size: 17px; line-height: 1.6; }
@media (min-width: 700px) { .ps-index { columns: 2; } }
@media (min-width: 1100px) { .ps-index { columns: 4; } }
.ps-editions { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; align-items: stretch; }
.ps-ed { display: flex; flex-direction: column; padding: 30px 26px; background: #FBF8F3; border: 1px solid var(--rule); }
.ps-ed.featured { background: #fff; border: 2px solid var(--ink); }
.ps-ed .b { align-self: flex-start; margin-bottom: 14px; padding: 4px 10px; background: var(--coral-d); color: #fff; font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.ps-ed small { font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.ps-ed h3 { margin: 6px 0; font-size: 28px; letter-spacing: -.03em; }
.ps-ed > p { margin: 0 0 18px; font-family: var(--serif); font-size: 16.5px; color: var(--muted); }
.ps-ed ul { list-style: none; margin: 0 0 22px; padding: 0; flex: 1; border-top: 1px solid var(--ink); }
.ps-ed li { padding: 9px 0; border-bottom: 1px solid var(--rule); font-size: 15px; }
.ps-ed li::before { content: "— "; color: var(--coral-d); }
@media (min-width: 1024px) { .ps-editions { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 761px) { .ps-sec, .ps-why { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .ps-sec, .ps-why { padding: 96px 0; } }
`;

function Head({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string[]; lead?: string }) {
  return (
    <div className="ps-head">
      <div>
        <p className="ps-kicker">{eyebrow}</p>
        <BlurReveal as="h2" className="ps-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="ps-lead">{lead}</p> : null}
    </div>
  );
}

export default function ProfessionalPage({ data: D }: { data: IndustryPageData }) {
  const scope = useRef<HTMLDivElement>(null);
  useSpotlight(scope);
  const H = D.hero;
  const lifts = ok(D.results.lifts);
  const Q = D.results.quote;

  useGSAP(
    () => {
      const root = scope.current!;
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        const undo = countUps(root, (el) => (el.closest(".ps-hero") ? 1.1 : 0));

        // Hero: the masthead rules draw, the cover un-crops, the byline and sidebar set in like type.
        const hero = gsap.timeline({ delay: 0.15 });
        hero
          .from(".ps-mast", { clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "power3.inOut" })
          .from(".ps-cover-img", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut" }, 0.3)
          .from(".ps-cover-img img", { scale: 1.15, duration: 1.8, ease: EASE }, 0.3)
          .from(".ps-byline, .ps-cover figcaption", { y: 18, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1 }, 0.6)
          .from(".ps-issue", { y: 24, opacity: 0, duration: 0.9, ease: EASE }, 0.7)
          .from(".ps-issue li", { y: 12, opacity: 0, duration: 0.5, ease: EASE, stagger: 0.1 }, 0.9)
          .from(".ps-statement", { opacity: 0, duration: 0.9 }, 1.2);

        const rise = (sel: string, trigger: string, y = 28) =>
          gsap.from(sel, { y, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(trigger) });
        rise(".ps-contents li", ".ps-contents");
        rise(".ps-dept", ".ps-depts", 36);
        rise(".ps-chap", ".ps-chapters", 36);
        // Reading progress: the rule fills as you read through the chapters.
        gsap.to(".ps-progress i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".ps-chapters", start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
        gsap.from(".ps-feature-img > div", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut", scrollTrigger: once(".ps-feature-img") });
        rise(".ps-feature > *", ".ps-feature");
        rise(".ps-method li", ".ps-method");
        rise(".ps-prof", ".ps-profiles", 36);
        rise(".ps-cols > div", ".ps-cols");
        rise(".ps-index > div", ".ps-index", 18);
        rise(".ps-ed", ".ps-editions", 36);
        gsap.from(".ps-pull blockquote", { y: 30, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".ps-pull") });

        // Results: chart flows month by month, figures set in.
        const res = gsap.timeline({ scrollTrigger: { trigger: ".ps-res", start: "top 78%", toggleActions: "play none none none" } });
        res.from(".ps-chart", { y: 40, opacity: 0, duration: 1, ease: EASE }).from(".ps-fig", { y: 30, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.15, clearProps: "transform,opacity" }, 0.3);
        addChartFlow(root.querySelector<SVGSVGElement>(".ps-chart .ix-chart"), res, 0.7);
        return undo;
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
    <div ref={scope} className="ps">
      <style dangerouslySetInnerHTML={{ __html: CSS + CHART_CSS + SPOTLIGHT_CSS }} />

      {/* HERO */}
      <header className="ps-hero" id="top" aria-labelledby="ps-title">
        <div className="ps-wrap">
          <nav className="ps-mast" aria-label="Breadcrumb">
            <span>
              {H.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i ? " / " : ""}
                  {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
                </span>
              ))}
            </span>
            <span>{H.eyebrow}</span>
          </nav>
          <div className="ps-hero-grid">
            <div>
              <BlurReveal as="h1" className="ps-h1 display" immediate>
                <span id="ps-title">
                  <Title parts={H.title} />
                </span>
              </BlurReveal>
              <div className="ps-byline">
                <p>{H.lead}</p>
                <div className="ps-ctas">
                  <a className="ps-btn red" href={H.ctas[0].href}>
                    {H.ctas[0].label} <span aria-hidden="true">→</span>
                  </a>
                  <a className="ps-btn line" href={H.ctas[1].href}>
                    {H.ctas[1].label}
                  </a>
                </div>
              </div>
            </div>
            <figure className="ps-cover">
              <div className="ps-cover-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={H.bg} alt="" />
              </div>
              <figcaption>{D.name}</figcaption>
            </figure>
            <aside className="ps-issue" aria-label={H.snap.title}>
              <b>{H.snap.title}</b>
              <span>{H.snap.tag}</span>
              <ul>
                {ok<Kpi>(H.snap.kpis).map((k) => (
                  <li key={k.k}>
                    <small>{k.k}</small>
                    <b className="display">
                      <Count text={k.v} />
                    </b>
                    {k.d ? <em>{k.d}</em> : null}
                  </li>
                ))}
              </ul>
              <a href={H.snap.link.href}>{H.snap.link.label}</a>
            </aside>
          </div>
          <p className="ps-statement">
            {H.statement[0]} <span>{H.statement[1]}</span>
          </p>
        </div>
      </header>

      {/* CHALLENGE: contents */}
      <section className="ps-sec" aria-labelledby="ps-p">
        <div className="ps-wrap">
          <Head id="ps-p" eyebrow={D.challenge.eyebrow} title={D.challenge.title} lead={D.challenge.lead} />
          <ol className="ps-contents">
            {D.challenge.items.map((p, i) => (
              <li key={p.title}>
                <span>{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SERVICES: departments */}
      <section className="ps-sec alt" aria-labelledby="ps-w">
        <div className="ps-wrap">
          <Head id="ps-w" eyebrow={D.services.eyebrow} title={D.services.title} lead={D.services.lead} />
          <div className="ps-depts">
            {D.services.items.map((s) => (
              <a key={s.title} href={s.href} className={`ps-dept sl${s.dark ? " dark sl-dark" : ""}`}>
                <small>{s.tag}</small>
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

      {/* JOURNEY: chapters */}
      <section className="ps-sec" aria-labelledby="ps-j">
        <div className="ps-wrap">
          <Head id="ps-j" eyebrow={D.journey.eyebrow} title={D.journey.title} lead={D.journey.lead} />
          <div className="ps-progress" aria-hidden="true">
            <i />
          </div>
          <ol className="ps-chapters" aria-label={D.journey.label} style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {D.journey.stages.map((s, i) => (
              <li key={s.title} className="ps-chap">
                <span aria-hidden="true">{ROMAN[i]}</span>
                <small>Chapter {i + 1}</small>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASE: feature story */}
      <section className="ps-sec alt" id="case" aria-labelledby="ps-case">
        <div className="ps-wrap">
          <div className="ps-head">
            <div>
              <p className="ps-kicker">{D.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="ps-h2 display">
                <span id="ps-case">
                  <Title parts={D.caseStudy.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <figure className="ps-feature-img">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D.caseStudy.image} alt={D.caseStudy.imageAlt} loading="lazy" />
            </div>
            <figcaption>{D.caseStudy.imageAlt}</figcaption>
          </figure>
          <div className="ps-feature">
            <div className="ps-feature-body">
              <p className="ps-lead">{D.caseStudy.lead}</p>
            </div>
            <div>
              <dl className="ps-facts">
                {D.caseStudy.facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              {D.caseStudy.link ? (
                <a className="ps-link" href={D.caseStudy.link.href} target="_blank" rel="noopener noreferrer">
                  {D.caseStudy.link.label}
                </a>
              ) : null}
            </div>
            <aside className="ps-numbers">
              <b>By the numbers</b>
              {ok<Kpi>(D.caseStudy.kpis).map((k) => (
                <div key={k.k}>
                  <strong className="display">
                    <Count text={k.v} />
                  </strong>
                  <span>
                    {k.k}
                    {k.d ? `, ${k.d}` : ""}
                  </span>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>

      {/* APPROACH: method */}
      <section className="ps-sec" aria-labelledby="ps-ap">
        <div className="ps-wrap">
          <div className="ps-head">
            <div>
              <p className="ps-kicker">{D.approach.eyebrow}</p>
              <BlurReveal as="h2" className="ps-h2 display">
                <span id="ps-ap">{D.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="ps-lead">{D.approach.lead}</p>
          </div>
          <ol className="ps-method">
            {D.approach.steps.map((s) => (
              <li key={s.title}>
                <small>{s.stage}</small>
                <b className="display">{s.title}</b>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SEGMENTS: profiles */}
      <section className="ps-sec alt" aria-labelledby="ps-sg">
        <div className="ps-wrap">
          <Head id="ps-sg" eyebrow={D.segments.eyebrow} title={D.segments.title} lead={D.segments.lead} />
          <div className="ps-profiles">
            {D.segments.items.map((s) => (
              <article key={s.title} className="ps-prof sl">
                <div className="ps-prof-top">
                  <span>
                    <SegIcon icon={s.icon} />
                  </span>
                  <small>{s.label}</small>
                </div>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <blockquote>{s.says.replace(/^[“"]|[”"]$/g, "")}</blockquote>
                <div className="ps-tags">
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
      <section className="ps-sec" aria-labelledby="ps-rs">
        <div className="ps-wrap">
          <Head id="ps-rs" eyebrow={D.results.eyebrow} title={D.results.title} lead={D.results.lead} />
          <div className="ps-res">
            <figure className="ps-chart">
              <b>{D.results.chart.title}</b>
              <LineChart c={D.results.chart} id="ps-c" />
            </figure>
            <div className="ps-figs">
              {lifts.map((r) => (
                <article key={r.title} className="ps-fig">
                  <small>{r.tag}</small>
                  <h3 className="display">{r.title}</h3>
                  <div className="ps-fig-row">
                    <s aria-label={`Before: ${r.before}`}>{r.before}</s>
                    <b className="display">
                      <Count text={r.after} />
                    </b>
                    <span>with Meriity</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          {Q ? (
            <figure className="ps-pull">
              <blockquote>
                “{Q.before}
                <b>{Q.highlight}</b>
                {Q.after}”
              </blockquote>
              <figcaption>
                {Q.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={Q.photo} alt="" loading="lazy" />
                ) : null}
                <div>
                  <b>{Q.name}</b>
                  <span>{Q.role}</span>
                </div>
              </figcaption>
            </figure>
          ) : null}
          {D.results.extra ? (
            <a className="ps-extra" href={D.results.extra.href} target="_blank" rel="noopener noreferrer">
              {D.results.extra.label} ↗
            </a>
          ) : null}
        </div>
      </section>

      {/* WHY */}
      <section className="ps-why" aria-labelledby="ps-cr">
        <div className="ps-wrap">
          <p className="ps-badge">{D.why.badge}</p>
          <Head id="ps-cr" eyebrow={D.why.eyebrow} title={D.why.title} lead={D.why.lead} />
          <div className="ps-cols">
            {D.why.points.map((p, i) => (
              <div key={p.title}>
                <span>{ROMAN[i]}.</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS: index */}
      <section className="ps-sec alt" aria-labelledby="ps-tl">
        <div className="ps-wrap">
          <Head id="ps-tl" eyebrow={D.tools.eyebrow} title={D.tools.title} />
          <div className="ps-index">
            {D.tools.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE TO START: editions */}
      <section className="ps-sec" id="models" aria-labelledby="ps-m">
        <div className="ps-wrap">
          <Head id="ps-m" eyebrow={D.models.eyebrow} title={D.models.title} lead={D.models.lead} />
          <div className="ps-editions">
            {D.models.items.map((m) => (
              <article key={m.name} className={`ps-ed sl${m.featured ? " featured" : ""}`}>
                {m.badge ? <span className="b">{m.badge}</span> : null}
                <small>{m.type}</small>
                <h3 className="display">{m.name}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`ps-btn ${m.featured ? "red" : "ink"}`} href="#contact">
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
