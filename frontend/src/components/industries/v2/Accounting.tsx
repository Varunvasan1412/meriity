"use client";
import { useState } from "react";
import ServiceHero from "@/components/services/ServiceHero";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { ColumnChart, addColumnFlow, SegIcon } from "../kit";
import { type D, Count, ok, pad, Title, Head, Lifts, Quote, Extra, Facts, Why, Tools, Models, Shell, useScope, useV2Motion } from "./shared";

/**
 * ACCOUNTING & TAX FIRMS, v2: "The financial year".
 * Site design system, own concept: the hero shows enquiries across the financial year (the tax-time spike vs a
 * steady year with Meriity) · challenges as audit flags · services as a bento grid · the client journey as a year
 * dial whose hand sweeps through the four stages · the case "reviewed" with a stamp and a ruled ledger of results ·
 * the approach as four quarters filling in · client types as tabs · results as month-by-month columns.
 */
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const AFTER = [72, 84, 70, 80, 62, 54, 52, 58, 64, 68, 70, 76];

const CSS = `
/* Hero: the financial year */
.ac2-yr { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 5px; align-items: end; height: 170px; padding: 6px 0 0; border-bottom: 1px solid rgba(255,255,255,.16); }
.ac2-yr > div { position: relative; height: 100%; display: flex; align-items: flex-end; justify-content: center; }
.ac2-yr i, .ac2-yr s { position: absolute; bottom: 0; left: 0; right: 0; margin: 0 auto; width: 64%; border-radius: 6px 6px 0 0; transform-origin: bottom; }
/* Each month: a full-height grey track, with the coral bar filling up inside it (same width, same position). */
.ac2-yr s { height: 100%; background: rgba(255,255,255,.08); }
.ac2-yr i { z-index: 1; background: linear-gradient(180deg, #FF6B71 0%, #D03C44 100%); }
.ac2-mo { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 5px; margin-top: 6px; font-size: 10.5px; color: #8F8C99; text-align: center; }
.ac2-key { display: flex; flex-wrap: wrap; gap: 16px; margin: 14px 0 18px; font-size: 12.5px; color: #B9B6C2; }
.ac2-key span::before { content: ""; display: inline-block; width: 10px; height: 10px; margin-right: 7px; border-radius: 3px; vertical-align: -1px; background: #EC565D; }

.ac2-hk { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,.12); border-radius: 14px; overflow: hidden; }
.ac2-hk > div { padding: 12px 14px; background: #141417; }
.ac2-hk small { display: block; font-size: 12px; color: #B9B6C2; }
.ac2-hk b { display: block; margin-top: 4px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; line-height: 1; }
.ac2-hk em { font-style: normal; font-size: 12px; font-weight: 700; color: #7FD39A; }

/* Audit flags */
.ac2-flags { display: grid; grid-template-columns: minmax(0, 1fr); border-top: 2px solid #111; }
.ac2-flags article { display: grid; grid-template-columns: 52px minmax(0, 1fr); gap: 4px 18px; padding: 28px 0; border-bottom: 1px solid #DEDCE3; }
.ac2-flags .fl { grid-row: span 2; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: #FDECEC; color: #C4323A; }
.ac2-flags .fl svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ac2-flags h3 { margin: 0; font-size: 26px; font-weight: 900; letter-spacing: -.03em; line-height: 1.1; }
.ac2-flags p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; }
.ac2-flags .k { margin-left: 10px; font-size: 12px; font-weight: 800; letter-spacing: .1em; color: #C4323A; vertical-align: middle; }
@media (min-width: 900px) { .ac2-flags { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 56px; } }

/* Bento services */
.ac2-bento { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ac2-bento a { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 28px 26px; border-radius: 24px; background: #F2F2F3; color: #111; text-decoration: none; }
.ac2-bento .tag { align-self: flex-start; padding: 5px 10px; border-radius: 999px; background: #fff; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ac2-bento h3 { margin: 6px 0 0; font-size: 26px; line-height: 1.05; font-weight: 900; letter-spacing: -.03em; }
.ac2-bento p { margin: 0; font-size: 16px; line-height: 1.5; color: #5A5664; }
.ac2-bento em { margin-top: auto; padding-top: 10px; font-style: normal; font-weight: 700; color: #C4323A; }
.ac2-bento em span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
.ac2-bento a:hover em span { translate: 5px 0; }
.ac2-bento a.big { background: #0E0E10; color: #fff; }
.ac2-bento a.big h3 { font-size: clamp(32px, 3.6vw, 52px); }
.ac2-bento a.big p { color: #C9C6D1; font-size: 18px; max-width: 34ch; }
.ac2-bento a.big .tag { background: #D03C44; color: #fff; }
.ac2-bento a.big em { color: #FF8A8E; }
.ac2-bento a.coral { background: #D03C44; color: #fff; }
.ac2-bento a.coral p { color: #FFE3E4; } .ac2-bento a.coral em { color: #fff; } .ac2-bento a.coral .tag { color: #C4323A; }
.ac2-bento .stk { list-style: none; margin: 14px 0 4px; padding: 0; display: flex; flex-direction: column-reverse; gap: 6px; }
.ac2-bento .stk li { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; background: #17171B; border: 1px solid #26262C; font-size: 15px; font-weight: 700; }
.ac2-bento .stk li:first-child { background: #D03C44; border-color: #D03C44; }
.ac2-bento .stk .ck { display: grid; place-items: center; flex: 0 0 auto; width: 24px; height: 24px; border-radius: 7px; background: rgba(255,255,255,.1); color: #FF8A8E; font-size: 13px; }
.ac2-bento .stk li:first-child .ck { color: #fff; background: rgba(255,255,255,.2); }
.ac2-bento .stk .lv { margin-left: auto; font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #8F8C99; }
.ac2-bento .stk li:first-child .lv { color: #FFE3E4; }
@media (min-width: 761px) {
  .ac2-bento { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ac2-bento a.big { grid-column: span 2; }
}
@media (min-width: 1100px) {
  .ac2-bento { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: minmax(240px, auto); }
  .ac2-bento a.big { grid-column: span 2; grid-row: span 2; padding: 40px; }
}

/* Journey: the reconciliation sheet. A highlighter sweeps each row as you scroll; its status flips to reconciled. */
.ac2-rec { border-radius: 26px; background: #141417; border: 1px solid #2A2A30; overflow: hidden; font-variant-numeric: tabular-nums; }
.ac2-rec-h { display: none; }
.ac2-row { position: relative; isolation: isolate; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 6px 14px; padding: 24px 22px; border-top: 1px solid #26262C; }
.ac2-rec-h + .ac2-row { border-top: 0; }
.ac2-hl { position: absolute; inset: 10px 8px; z-index: -1; border-radius: 16px; background: linear-gradient(90deg, rgba(236,86,93,.26), rgba(236,86,93,.1)); transform-origin: left; transform: scaleX(0); }
.ac2-row .n { grid-row: span 4; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #FF8A8E; padding-top: 6px; }
.ac2-row h3 { margin: 0; font-size: clamp(24px, 2.2vw, 32px); font-weight: 900; letter-spacing: -.03em; }
.ac2-row p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #C9C6D1; }
.ac2-row .m { font-size: 13.5px; color: #8F8C99; }
.ac2-st2 { position: relative; display: inline-grid; justify-self: start; margin-top: 8px; }
.ac2-st2 > span { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 7px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800;
  letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
.ac2-st2 .open { border: 1px dashed #3A3A42; color: #8F8C99; }
.ac2-st2 .done { background: #D03C44; color: #fff; opacity: 0; transform: scale(.7); }
.ac2-tally { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding: 22px; border-top: 2px solid #fff; }
.ac2-tally > span:first-child { font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.ac2-boxes { display: flex; gap: 8px; }
.ac2-boxes i { position: relative; width: 34px; height: 34px; border-radius: 9px; border: 1.5px solid #3A3A42; }
.ac2-boxes i::after { content: "✓"; position: absolute; inset: -1.5px; display: grid; place-items: center; border-radius: 9px; background: #D03C44; color: #fff; font-style: normal; font-weight: 900;
  transform: scale(var(--on, 0)); }
@media (min-width: 1001px) {
  .ac2-rec-h, .ac2-row { grid-template-columns: 70px minmax(0, .9fr) minmax(0, 1.1fr) minmax(0, 1fr) 170px; gap: 24px; align-items: center; padding: 26px 32px; }
  .ac2-rec-h { display: grid; padding-top: 18px; padding-bottom: 18px; border-bottom: 1px solid #26262C; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
  .ac2-row .n { grid-row: auto; padding: 0; font-size: 18px; }
  .ac2-st2 { justify-self: end; margin: 0; }
  .ac2-hl { inset: 8px 14px; }
  .ac2-tally { padding: 24px 32px; }
}

/* Case: reviewed, stamped */
.ac2-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.ac2-ph { position: relative; margin: 0; }
.ac2-ph .img { border-radius: 26px; overflow: hidden; aspect-ratio: 4 / 3; }
.ac2-ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ac2-stamp { position: absolute; right: -6px; bottom: -22px; display: grid; place-items: center; width: 132px; height: 132px; border-radius: 50%; border: 3px solid #EC565D;
  color: #EC565D; background: rgba(14,14,16,.88); rotate: -12deg; text-align: center; font-size: 12px; font-weight: 900; letter-spacing: .14em; text-transform: uppercase; line-height: 1.3; }
.ac2-stamp::before { content: ""; position: absolute; inset: 6px; border-radius: 50%; border: 1px dashed rgba(236,86,93,.6); }
.ac2-stamp b { display: block; font-size: 26px; letter-spacing: 0; }
.ac2-ledger { margin-top: 56px; border-top: 2px solid #fff; }
.ac2-ledger > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 16px; align-items: baseline; padding: 18px 0; border-bottom: 1px solid #2A2A30; }
.ac2-ledger > div > span { font-size: 17px; color: #C9C6D1; }
.ac2-ledger > div > span small { display: block; margin-top: 2px; font-size: 13.5px; color: #8F8C99; }
.ac2-ledger b { font-size: clamp(32px, 4vw, 52px); font-weight: 900; letter-spacing: -.04em; color: #EC565D; font-variant-numeric: tabular-nums; }
.ac2-ledger::after { content: ""; display: block; height: 6px; border-bottom: 2px solid #fff; transform-origin: left; }
@media (min-width: 900px) { .ac2-ledger { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 56px; } .ac2-ledger::after { grid-column: 1 / -1; } }
@media (min-width: 1001px) { .ac2-case { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 64px; } }

/* Quarters */
.ac2-q { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.ac2-q article { padding: 26px; border-radius: 22px; background: #F2F2F3; }
.ac2-q .bar { height: 6px; border-radius: 3px; background: #DEDCE3; overflow: hidden; margin-bottom: 22px; }
.ac2-q .bar i { display: block; height: 100%; background: #EC565D; transform-origin: left; }
.ac2-q .s { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.ac2-q h3 { margin: 8px 0 8px; font-size: 24px; font-weight: 900; letter-spacing: -.02em; }
.ac2-q p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
@media (min-width: 761px) { .ac2-q { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .ac2-q { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* Tabs */
.ac2-tabs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ac2-tl { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; }
.ac2-tl button { flex: 0 0 auto; display: flex; align-items: center; gap: 12px; padding: 14px 18px; border: 0; border-radius: 18px; background: #fff; color: #111; cursor: pointer; text-align: left;
  font: inherit; font-weight: 800; font-size: 16px; transition: background-color .35s, color .35s; }
.ac2-tl button .ic { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #F2F2F3; color: #111; transition: background-color .35s, color .35s; }
.ac2-tl svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ac2-tl button[aria-selected="true"] { background: #0E0E10; color: #fff; }
.ac2-tl button[aria-selected="true"] .ic { background: #D03C44; color: #fff; }
.ac2-tl small { display: block; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8F8C99; }
.ac2-panel { padding: 32px 28px; border-radius: 26px; background: #0E0E10; color: #fff; display: grid; gap: 18px; animation: ac2-in .6s cubic-bezier(.16,1,.3,1); }
@keyframes ac2-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
.ac2-panel h3 { margin: 0; font-size: clamp(28px, 3vw, 40px); font-weight: 900; letter-spacing: -.03em; line-height: 1.05; }
.ac2-panel p { margin: 0; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.ac2-panel blockquote { margin: 0; padding: 22px 24px; border-radius: 18px; background: #17171B; font-size: clamp(20px, 2vw, 26px); font-weight: 800; line-height: 1.3; }
@media (min-width: 1001px) {
  .ac2-tabs { grid-template-columns: 340px minmax(0, 1fr); gap: 24px; }
  .ac2-tl { flex-direction: column; overflow: visible; }
  .ac2-tl button { padding: 18px 20px; }
  .ac2-panel { padding: 48px; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 40px; align-content: start; }
  .ac2-panel .full { grid-column: 1 / -1; }
}

/* Results */
.ac2-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.ac2-cc { margin: 0; padding: 26px; border-radius: 26px; background: #F2F2F3; }
.ac2-cc .v2-glass-top b { color: #111; }
.ac2-cc .ix-cols { --ix-bar: #DEDCE3; --ix-grid: #E6E4EA; }
@media (min-width: 1001px) { .ac2-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } .ac2-cc { padding: 32px; } }
`;

const FLAG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
  </svg>
);

export default function Accounting({ data: d }: { data: D }) {
  const scope = useScope();
  const [tab, setTab] = useState(0);

  useV2Motion(scope, (once) => {
    gsap.from(".ac2-yr i", { scaleY: 0, duration: 1.1, ease: "power3.out", stagger: 0.05, delay: 1.3 });
    gsap.from(".ac2-stamp", { scale: 2.2, opacity: 0, rotate: 8, duration: 0.6, ease: "power4.in", delay: 0.6, scrollTrigger: once(".ac2-ph", "top 70%") });
    gsap.from(".ac2-ph .img", { clipPath: "inset(0 0 0 100% round 26px)", duration: 1.4, ease: EASE, scrollTrigger: once(".ac2-ph") });
    gsap.from(".ac2-ledger > div", { y: 18, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.12, scrollTrigger: once(".ac2-ledger") });
    gsap.from(".ac2-q .bar i", { scaleX: 0, duration: 1, ease: "power2.inOut", stagger: 0.45, scrollTrigger: once(".ac2-q") });
    // Reconciliation sheet, scrubbed with the scroll row by row: highlighter sweeps, status flips, tally box ticks.
    const rows = gsap.utils.toArray<HTMLElement>(".ac2-row");
    const rec = gsap.timeline({ scrollTrigger: { trigger: ".ac2-rec", start: "top 72%", end: "bottom 60%", scrub: 0.6 } });
    rows.forEach((r, i) => {
      rec
        .to(r.querySelector(".ac2-hl"), { scaleX: 1, duration: 1, ease: "power1.inOut" }, i * 1.2)
        .to(r.querySelector(".open"), { opacity: 0, scale: 0.7, duration: 0.3 }, i * 1.2 + 0.8)
        .to(r.querySelector(".done"), { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, i * 1.2 + 0.85)
        .to(`.ac2-boxes i:nth-child(${i + 1})`, { "--on": 1, duration: 0.35, ease: "back.out(2)" }, i * 1.2 + 0.9);
    });
    // The previous row's highlight dims as the next one starts, so the eye follows the sweep.
    rows.slice(0, -1).forEach((r, i) => rec.to(r.querySelector(".ac2-hl"), { opacity: 0.35, duration: 0.5 }, (i + 1) * 1.2));
    gsap.from(".ac2-bento .stk li", { y: 18, opacity: 0, duration: 0.7, ease: EASE, stagger: { each: 0.12, from: "end" }, scrollTrigger: once(".ac2-bento .stk") });
    const res = gsap.timeline({ scrollTrigger: once(".ac2-res", "top 78%") });
    res.from(".ac2-cc", { y: 60, opacity: 0, duration: 1, ease: EASE }).from(".ac2-res .v2-bar", { scaleX: 0, duration: 1.4, ease: "power3.out", stagger: 0.3 }, 0.8);
    addColumnFlow(scope.current?.querySelector<SVGSVGElement>(".ac2-cc .ix-cols") ?? null, res);
  });

  const snap = d.hero.snap;
  const seg = d.segments.items[tab];
  const stages = d.journey.stages;
  return (
    <Shell scope={scope} css={CSS} cls="ac2">
      <ServiceHero
        data={d.hero}
        aside={
          <aside className="v2-glass" aria-label={snap.title}>
            <div className="v2-glass-top">
              <b>{snap.title}</b>
              <span className="v2-pill">{snap.tag}</span>
            </div>
            <p className="v2-k" style={{ margin: "0 0 10px" }}>
              Enquiries across the financial year
            </p>
            <div className="ac2-yr" aria-hidden="true">
              {MONTHS.map((m, i) => (
                <div key={m}>
                  <s />
                  <i style={{ height: `${AFTER[i]}%` }} />
                </div>
              ))}
            </div>
            <div className="ac2-mo" aria-hidden="true">
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <div className="ac2-key">
              <span>Year-round with Meriity</span>
            </div>
            <div className="ac2-hk">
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

      {/* Challenge: audit flags */}
      <section className="gm-sec" aria-labelledby="ac2-p">
        <div className="gm-wrap">
          <Head id="ac2-p" eyebrow={d.challenge.eyebrow} title={d.challenge.title} lead={d.challenge.lead} />
          <div className="ac2-flags" data-rise="28">
            {d.challenge.items.map((p, i) => (
              <article key={p.title}>
                <span className="fl">{FLAG}</span>
                <h3 className="display">
                  {p.title}
                  <span className="k">FLAG {pad(i)}</span>
                </h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services: bento */}
      <section className="gm-band" aria-labelledby="ac2-w">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="ac2-w" eyebrow={d.services.eyebrow} title={d.services.title} lead={d.services.lead} />
            <div className="ac2-bento" data-rise="40">
              {d.services.items.map((s, i) => (
                <a key={s.title} href={s.href} className={`sl${i === 0 ? " big sl-dark" : s.dark ? " coral sl-dark" : ""}`}>
                  <span className="tag">{s.tag}</span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  {i === 0 ? (
                    // The foundation stack: each thing we set up, as layers built from the ground up.
                    <ol className="stk" aria-label="What we set up">
                      {s.body
                        .replace(/\.$/, "")
                        .split(/,\s*(?:and\s+)?|\s+and\s+/)
                        .map((x) => x.trim())
                        .filter(Boolean)
                        .map((x, k) => (
                          <li key={x}>
                            <span className="ck" aria-hidden="true">
                              &#10003;
                            </span>
                            {x.charAt(0).toUpperCase() + x.slice(1)}
                            <span className="lv">Layer {pad(k)}</span>
                          </li>
                        ))}
                    </ol>
                  ) : null}
                  <em>
                    {d.services.more} <span aria-hidden="true">→</span>
                  </em>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey: the reconciliation sheet */}
      <section className="gm-sec dark" aria-labelledby="ac2-j">
        <div className="gm-wrap">
          <Head id="ac2-j" light eyebrow={d.journey.eyebrow} title={d.journey.title} lead={d.journey.lead} />
          <div className="ac2-rec" role="table" aria-label={d.journey.label}>
            <div className="ac2-rec-h" role="row">
              <span role="columnheader">No.</span>
              <span role="columnheader">Stage</span>
              <span role="columnheader">Where it happens</span>
              <span role="columnheader">Measured on</span>
              <span role="columnheader" style={{ textAlign: "right" }}>
                Status
              </span>
            </div>
            {stages.map((s, i) => (
              <div key={s.title} className="ac2-row" role="row">
                <i className="ac2-hl" aria-hidden="true" />
                <span className="n" role="cell">
                  {pad(i)}
                </span>
                <h3 className="display" role="cell">
                  {s.title}
                </h3>
                <p role="cell">{s.body}</p>
                <span className="m" role="cell">
                  {s.kpi.replace(/^Measured on:\s*/i, "")}
                </span>
                <span className="ac2-st2" role="cell">
                  <span className="open">Open</span>
                  <span className="done">Reconciled &#10003;</span>
                </span>
              </div>
            ))}
            <div className="ac2-tally">
              <span>Client journey reconciled</span>
              <span className="ac2-boxes" aria-hidden="true">
                {stages.map((s) => (
                  <i key={s.title} />
                ))}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Case: stamped */}
      <section className="gm-sec dark" id="case" aria-labelledby="ac2-c" style={{ paddingTop: 0 }}>
        <div className="gm-wrap">
          <div style={{ borderTop: "1px solid #2A2A30", paddingTop: 80 }} className="ac2-case">
            <div>
              <p className="gm-eyebrow light">{d.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="ac2-c">
                  <Title parts={d.caseStudy.title} red="red" />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {d.caseStudy.lead}
              </p>
              <Facts d={d.caseStudy} />
            </div>
            <figure className="ac2-ph">
              <div className="img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.caseStudy.image} alt={d.caseStudy.imageAlt} loading="lazy" />
              </div>
              <span className="ac2-stamp" aria-hidden="true">
                <span>
                  Results
                  <b>✓</b>
                  Reviewed
                </span>
              </span>
            </figure>
          </div>
          <div className="ac2-ledger">
            {ok(d.caseStudy.kpis).map((k) => (
              <div key={k.k}>
                <span>
                  {k.k}
                  {k.d ? <small>{k.d}</small> : null}
                </span>
                <b>
                  <Count text={k.v} />
                </b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach: four quarters */}
      <section className="gm-sec" aria-labelledby="ac2-a">
        <div className="gm-wrap">
          <div className="gm-head">
            <div>
              <p className="gm-eyebrow">{d.approach.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 small display">
                <span id="ac2-a">{d.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="gm-lead">{d.approach.lead}</p>
          </div>
          <div className="ac2-q" data-rise="30">
            {d.approach.steps.map((s) => (
              <article key={s.title} className="sl">
                <div className="bar">
                  <i />
                </div>
                <span className="s">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Segments: tabs */}
      <section className="gm-sec grey" aria-labelledby="ac2-s">
        <div className="gm-wrap">
          <Head id="ac2-s" eyebrow={d.segments.eyebrow} title={d.segments.title} lead={d.segments.lead} />
          <div className="ac2-tabs">
            <div className="ac2-tl" role="tablist" aria-label={d.segments.eyebrow}>
              {d.segments.items.map((s, i) => (
                <button key={s.title} type="button" role="tab" id={`ac2-t${i}`} aria-controls="ac2-panel" aria-selected={tab === i} onClick={() => setTab(i)}>
                  <span className="ic">
                    <SegIcon icon={s.icon} />
                  </span>
                  <span>
                    <small>{s.label}</small>
                    {s.title}
                  </span>
                </button>
              ))}
            </div>
            <div className="ac2-panel" role="tabpanel" id="ac2-panel" aria-labelledby={`ac2-t${tab}`} key={tab}>
              <div className="full">
                <p className="v2-k" style={{ margin: "0 0 10px" }}>
                  {seg.label}
                </p>
                <h3 className="display">{seg.title}</h3>
              </div>
              <p>{seg.body}</p>
              <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
                <blockquote>&ldquo;{seg.says.replace(/^[“"]|[”"]$/g, "")}&rdquo;</blockquote>
                <div className="v2-plats v2-dark">
                  {seg.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="gm-sec" aria-labelledby="ac2-r">
        <div className="gm-wrap">
          <Head id="ac2-r" eyebrow={d.results.eyebrow} title={d.results.title} lead={d.results.lead} />
          <div className="ac2-res">
            <figure className="ac2-cc v2-card">
              <div className="v2-glass-top">
                <b>{d.results.chart.title}</b>
              </div>
              <ColumnChart c={d.results.chart} />
            </figure>
            <Lifts d={d.results.lifts} />
          </div>
          <Quote q={d.results.quote} />
          <Extra e={d.results.extra} />
        </div>
      </section>

      <Why d={d.why} />
      <Tools d={d.tools} variant="rows" />
      <Models d={d.models} />
    </Shell>
  );
}
