"use client";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { probizFinance, CaseStudy } from "@/content/caseStudies";
import { CS_CSS, CaseHero, heroIn, About, Challenge, Scoreboard, scoreIn, Outcomes, QuoteBand, NextCase, Head, pad, Devices } from "./shared";

/**
 * PROBIZ FINANCE: "Two engines".
 * SEO and social run as one strategy. Signature sections: the keyword field (200 squares; 20 lit at the start, the
 * rest light up as you scroll while the count climbs to 200+), the two engines (Search and Social, turning while on
 * screen) with the five moves tagged to each, and a speedometer for daily visits (77 → 300+).
 */
const CSS = `
/* Keyword field */
/* Keyword field, first version (giant counter, square grid): replaced 27 Nov after feedback.
.pb-field { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-items: center; }
.pb-grid { display: grid; grid-template-columns: repeat(20, minmax(0, 1fr)); gap: 5px; }
.pb-grid i { aspect-ratio: 1; border-radius: 3px; background: #26262C; transition: background-color .35s; }
.pb-grid i.on { background: #EC565D; }
.pb-grid i.seed { background: #8F8C99; }
.pb-count b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(90px, 12vw, 180px); line-height: .85; font-weight: 900; letter-spacing: -.06em; color: #EC565D; }
.pb-count > span { display: block; margin-top: 12px; font-size: 18px; line-height: 1.5; color: #C9C6D1; max-width: 26ch; }
.pb-legend { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 22px; font-size: 13.5px; color: #B9B6C2; }
.pb-legend span { display: inline-flex; align-items: center; gap: 8px; }
.pb-legend i { width: 12px; height: 12px; border-radius: 3px; background: #8F8C99; }
.pb-legend span + span i { background: #EC565D; }
@media (min-width: 1001px) { .pb-field { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 72px; } }
*/
.pb-field { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px; align-items: center; }
.pb-field .gm-lead { margin-top: 20px; }
.pb-card { padding: 28px; border-radius: 26px; background: #0E0E10; color: #fff; }
.pb-card-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 20px; margin-bottom: 24px; border-bottom: 1px solid #26262C; }
.pb-card-top small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.pb-card-top b { display: block; margin-top: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(34px, 3.2vw, 46px); line-height: 1; font-weight: 900;
  letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.pb-card-top b em { font-style: normal; color: #5A5664; font-size: .55em; letter-spacing: -.01em; }
.pb-card-top > span { font-size: 13.5px; color: #8F8C99; text-align: right; }
.pb-grid { display: grid; grid-template-columns: repeat(20, minmax(0, 1fr)); gap: 9px; }
.pb-grid i { aspect-ratio: 1; border-radius: 50%; background: #26262C; transform: scale(.7); transition: background-color .4s, transform .5s cubic-bezier(.34,1.56,.64,1); }
.pb-grid i.on { background: #EC565D; transform: none; }
.pb-grid i.seed { background: #B9B6C2; transform: none; }
.pb-legend { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 22px; font-size: 13.5px; color: #5A5664; }
.pb-legend span { display: inline-flex; align-items: center; gap: 8px; }
.pb-legend i { width: 10px; height: 10px; border-radius: 50%; background: #B9B6C2; }
.pb-legend span + span i { background: #EC565D; }
@media (min-width: 1001px) { .pb-field { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 80px; } .pb-card { padding: 36px; } }

/* Two engines */
.pb-eng { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; align-items: stretch; }
.pb-e { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px; padding: 30px 28px; border-radius: 26px; background: #fff; }
.pb-e.dark { background: #0E0E10; color: #fff; }
.pb-e .k { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.pb-e.dark .k { color: #FF8A8E; }
.pb-e h3 { margin: 0; font-size: clamp(40px, 4.4vw, 64px); line-height: .95; font-weight: 900; letter-spacing: -.045em; }
.pb-e ul { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 10px; }
.pb-e li { display: flex; gap: 12px; align-items: center; font-size: 16.5px; font-weight: 600; }
.pb-e li::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; }
.pb-gear { position: absolute; right: -60px; top: -60px; width: 220px; height: 220px; opacity: .14; animation: pb-spin 22s linear infinite; }
.pb-e.dark .pb-gear { opacity: .2; animation-direction: reverse; }
.pb-gear circle { fill: none; stroke: currentColor; stroke-width: 18; stroke-dasharray: 24 14; }
@keyframes pb-spin { to { transform: rotate(360deg); } }
.pb-join { display: grid; place-items: center; padding: 20px; border-radius: 26px; background: #D03C44; color: #fff; text-align: center; }
.pb-join b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 56px; line-height: 1; font-weight: 900; }
.pb-join span { display: block; margin-top: 6px; font-size: 14px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #FFE3E4; }
@media (min-width: 1001px) { .pb-eng { grid-template-columns: minmax(0, 1fr) 160px minmax(0, 1fr); } }
.pb-moves { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.pb-moves li { display: flex; flex-direction: column; gap: 8px; padding: 22px 20px; border-radius: 20px; border: 1px solid #E6E4EA; background: #fff; }
.pb-moves .t { display: flex; justify-content: space-between; align-items: center; }
.pb-moves .t b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #B9B6C2; }
.pb-moves .t span { padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; background: #F2F2F3; color: #5A5664; }
.pb-moves .t span.Social { background: #0E0E10; color: #fff; }
.pb-moves .t span.Both { background: #D03C44; color: #fff; }
.pb-moves h3 { margin: 0; font-size: 19px; line-height: 1.15; font-weight: 900; letter-spacing: -.02em; }
.pb-moves p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
@media (min-width: 641px) { .pb-moves { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .pb-moves { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* Speedometer */
.pb-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; margin-bottom: 48px; }
.pb-gauge { padding: 28px; border-radius: 26px; background: #17171B; border: 1px solid #2A2A30; text-align: center; }
.pb-gauge svg { display: block; width: 100%; max-width: 460px; margin: 0 auto; height: auto; overflow: visible; }
.pb-gauge .bg { fill: none; stroke: #26262C; stroke-width: 26; stroke-linecap: round; }
.pb-gauge .fg { fill: none; stroke: #EC565D; stroke-width: 26; stroke-linecap: round; }
.pb-gauge .was { fill: none; stroke: #5A5664; stroke-width: 26; stroke-linecap: round; }
.pb-gauge .needle { stroke: #fff; stroke-width: 5; stroke-linecap: round; }
.pb-gauge .hub { fill: #fff; }
.pb-gauge .tk { font: 700 13px Inter, system-ui, sans-serif; fill: #8F8C99; }
.pb-gauge .num { margin-top: -8px; }
.pb-gauge .num b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(56px, 6vw, 84px); line-height: 1; font-weight: 900; letter-spacing: -.05em; }
.pb-gauge .num > span { font-size: 15px; color: #B9B6C2; }
.pb-side { display: flex; flex-direction: column; justify-content: center; gap: 14px; }
.pb-side .cs-row { grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px 24px; }
.pb-side .cs-track { grid-column: 1 / -1; }
/* Visitor river */
.pb-river { display: grid; gap: 14px; }
.pb-lane { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 22px 24px; border-radius: 24px; background: #0E0E10; color: #fff; overflow: hidden; }
.pb-lane.was { background: #fff; color: #111; border: 1px solid #E6E4EA; }
.pb-lane-h small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.pb-lane.was .pb-lane-h small { color: #8F8C99; }
.pb-lane-h b { display: block; margin-top: 4px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(40px, 4.6vw, 68px); line-height: .9; font-weight: 900; letter-spacing: -.05em; }
.pb-lane.was .pb-lane-h b { color: #B9B6C2; }
.pb-lane-h span { font-size: 14px; color: #8F8C99; }
.pb-flow { position: relative; height: 120px; border-radius: 16px; background: rgba(255,255,255,.04); overflow: hidden; }
.pb-lane.was .pb-flow { background: #F2F2F3; }
.pb-flow::after { content: ""; position: absolute; right: 0; top: 0; bottom: 0; width: 4px; background: #EC565D; }
.pb-flow span { position: absolute; left: 0; right: 0; height: 14px; animation: pb-flow var(--d) linear infinite; animation-delay: var(--dl); }
.pb-flow span::before { content: ""; position: absolute; left: 0; top: 0; width: 14px; height: 14px; border-radius: 50%; background: #EC565D; box-shadow: 0 0 14px rgba(236,86,93,.6); }
.pb-lane.was .pb-flow span::before { background: #8F8C99; box-shadow: none; }
@keyframes pb-flow { from { transform: translateX(-20px); } to { transform: translateX(100%); } }
.pb-note { margin: 4px 0 0; font-size: 14px; color: #5A5664; }
@media (min-width: 900px) { .pb-lane { grid-template-columns: 260px minmax(0, 1fr); align-items: center; gap: 28px; padding: 26px 30px; } }

/* HOW A CLIENT FINDS PROBIZ: a horizontal journey, pinned on desktop (the track slides sideways as you scroll). */
.pb-hz { overflow: hidden; background: #0E0E10; color: #fff; }
.pb-hz-in { padding: 88px 0; }
.pb-hz .gm-head { margin-bottom: 40px; }
.pb-track { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.pb-pan { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; padding: 26px; border-radius: 28px; background: #17171B; border: 1px solid #2A2A30; overflow: hidden; }
.pb-pan .n { font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #FF8A8E; }
.pb-pan h3 { margin: 10px 0 12px; font-size: clamp(30px, 3.4vw, 52px); line-height: .98; font-weight: 900; letter-spacing: -.04em; }
.pb-pan p { margin: 0; font-size: 17px; line-height: 1.55; color: #C9C6D1; max-width: 38ch; }
.pb-pan .tag { display: inline-flex; align-items: center; gap: 8px; margin-top: 20px; padding: 8px 14px; border-radius: 999px; background: rgba(255,255,255,.08); font-size: 14px; font-weight: 700; }
.pb-pan .tag::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; }
.pb-vis { position: relative; min-height: 240px; border-radius: 20px; overflow: hidden; background: #0E0E10; }
.pb-vis img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.pb-vis.photo img { object-position: 50% 50%; }
/* panel 1: a search bar with a blinking caret and result lines */
.pb-search { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; gap: 14px; padding: 28px; background: #F2F2F3; }
.pb-search .bar { display: flex; align-items: center; gap: 12px; height: 54px; padding: 0 20px; border-radius: 999px; background: #fff; box-shadow: 0 14px 30px -18px rgba(14,14,16,.5); color: #8F8C99; font-size: 15px; }
.pb-search .bar::before { content: ""; width: 14px; height: 14px; border-radius: 50%; border: 2.5px solid #8F8C99; }
.pb-search .bar i { width: 2px; height: 20px; background: #EC565D; animation: pb-caret 1s steps(1) infinite; }
@keyframes pb-caret { 50% { opacity: 0; } }
.pb-search .res { display: grid; gap: 6px; padding: 14px 18px; border-radius: 16px; background: #fff; }
.pb-search .res b { height: 10px; width: 55%; border-radius: 5px; background: #D9D7DE; }
.pb-search .res span { height: 8px; width: 90%; border-radius: 4px; background: #ECEAF0; }
.pb-search .res.hit { outline: 2px solid #EC565D; }
.pb-search .res.hit b { background: #EC565D; width: 42%; }
/* panel 4: the quote */
.pb-pan.cta { background: #D03C44; border-color: #D03C44; }
.pb-pan.cta .n, .pb-pan.cta p { color: #FFE3E4; }
.pb-pan.cta blockquote { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(24px, 2.4vw, 34px); line-height: 1.25; font-weight: 700; letter-spacing: -.02em; }
.pb-pan.cta figcaption { display: flex; align-items: center; gap: 12px; margin-top: 22px; }
.pb-pan.cta figcaption img { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; }
.pb-pan.cta figcaption span { display: block; font-size: 14px; color: #FFE3E4; }
.pb-prog { display: none; }
@media (min-width: 761px) { .pb-pan { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; padding: 32px; } }
@media (min-width: 1001px) {
  .pb-hz-in { height: 100vh; height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 64px 0 40px; }
  .pb-hz .gm-head { margin-bottom: 28px; }
  .pb-track { display: flex; gap: 20px; width: max-content; will-change: transform; }
  .pb-pan { width: min(72vw, 980px); height: min(56vh, 460px); gap: 40px; padding: 40px; }
  .pb-vis { height: 100%; min-height: 0; }
  .pb-prog { display: block; height: 3px; margin-top: 24px; border-radius: 2px; background: #26262C; overflow: hidden; }
  .pb-prog i { display: block; height: 100%; background: #EC565D; transform-origin: left; transform: scaleX(0); }
}

/* FOUND ON EVERY SCREEN: Probiz's site on laptop, tablet and phone together; the devices slide together as the
   section comes in, then settle with a slow float. */
.pb-scr { position: relative; overflow: hidden; background: radial-gradient(70% 60% at 50% 100%, #1C2A4A 0%, rgba(28,42,74,0) 70%), #0E0E10; color: #fff; padding: 96px 0 80px; }
.pb-scr .cs-dv { margin-top: 12px; }
.pb-chips { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 56px; }
.pb-chips div { display: flex; gap: 14px; align-items: center; padding: 18px 20px; border-radius: 18px; background: #17171B; border: 1px solid #2A2A30; }
.pb-chips i { flex: none; width: 10px; height: 10px; border-radius: 50%; background: #EC565D; box-shadow: 0 0 0 6px rgba(236,86,93,.18); }
.pb-chips b { font-size: 17px; line-height: 1.3; }
.pb-chips small { display: block; font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; margin-bottom: 4px; }
@media (min-width: 761px) { .pb-chips { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1001px) { .pb-scr { padding: 120px 0 96px; } }
@media (min-width: 1001px) { .pb-res { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: stretch; } }
`;

type PB = typeof probizFinance;

export default function ProbizFinance({ c, next }: { c: PB; next: CaseStudy }) {
  const scope = useScope();
  const total = c.keywords.to;
  const seed = c.keywords.from;
  // Speedometer: a half circle from 180° (left) to 0° (right).
  const R = 170;
  const cx = 220;
  const cy = 210;
  const ang = (v: number) => Math.PI * (1 - v / c.gauge.max);
  const pt = (v: number, r = R) => [cx + r * Math.cos(ang(v)), cy - r * Math.sin(ang(v))];
  const arc = (v: number) => {
    const [x, y] = pt(v);
    return `M${cx - R} ${cy} A${R} ${R} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  };

  useV2Motion(scope, (once) => {
    heroIn();
    scoreIn(once);
    // Keyword field: squares light up with the scroll, the count follows.
    const cells = gsap.utils.toArray<HTMLElement>(".pb-grid i");
    const out = document.querySelector<HTMLElement>(".pb-count .ix-live");
    // Journey: the track slides sideways while the section is pinned (desktop only).
    if (window.matchMedia("(min-width: 1001px)").matches) {
      const track = document.querySelector<HTMLElement>(".pb-track");
      const wrap = document.querySelector<HTMLElement>(".pb-hz-in");
      if (track && wrap) {
        const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".pb-hz", start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
        gsap.to(".pb-prog i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pb-hz", start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });
      }
    } else if (document.querySelector(".pb-pan")) {
      gsap.from(".pb-pan", { y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.12, clearProps: "transform,opacity", scrollTrigger: once(".pb-track") });
    }
    // Found on every screen: the devices slide in from the sides and meet in the middle.
    const scr = gsap.timeline({ scrollTrigger: once(".pb-scr .cs-dv", "top 80%") });
    scr.from(".pb-scr .cs-dv-lap", { y: 80, opacity: 0, duration: 1.3, ease: EASE })
      .from(".pb-scr .cs-dv-tab", { x: -120, y: 40, rotate: -6, opacity: 0, duration: 1.3, ease: EASE }, 0.15)
      .from(".pb-scr .cs-dv-ph", { x: 120, y: 60, rotate: 6, opacity: 0, duration: 1.3, ease: EASE }, 0.3)
      .from(".pb-chips > div", { y: 30, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.6);
    const paint = (p: number) => {
      const n = Math.round(seed + (total - seed) * p);
      cells.forEach((el, i) => el.classList.toggle("on", i >= seed && i < n));
      if (out) out.textContent = n >= total ? `${total}+` : String(n);
    };
    paint(0);
    if (document.querySelector(".pb-field")) ScrollTrigger.create({ trigger: ".pb-field", start: "top 70%", end: "bottom 65%", onUpdate: (st) => paint(st.progress), onLeave: () => paint(1) });
    gsap.from(".pb-e", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, clearProps: "transform,opacity", scrollTrigger: once(".pb-eng") });
    gsap.from(".pb-join", { scale: 0.6, opacity: 0, duration: 0.9, ease: "back.out(1.8)", delay: 0.3, clearProps: "transform,opacity", scrollTrigger: once(".pb-eng") });
    // Speedometer: needle sweeps from 77 to 300 while the arc fills.
    const needle = document.querySelector<SVGLineElement>(".pb-gauge .needle");
    const fg = document.querySelector<SVGPathElement>(".pb-gauge .fg");
    const num = document.querySelector<HTMLElement>(".pb-gauge .num .live");
    const o = { v: c.gauge.from };
    const draw = () => {
      const [x, y] = pt(o.v, R - 40);
      needle?.setAttribute("x2", x.toFixed(1));
      needle?.setAttribute("y2", y.toFixed(1));
      fg?.setAttribute("d", arc(o.v));
      if (num) num.textContent = o.v >= c.gauge.to ? `${c.gauge.to}+` : String(Math.round(o.v));
    };
    draw();
    gsap.to(o, { v: c.gauge.to, duration: 2.4, ease: "power3.inOut", onUpdate: draw, scrollTrigger: once(".pb-gauge", "top 75%") });
  });

  const [nx, ny] = pt(c.gauge.to, R - 40);

  return (
    <Shell scope={scope} css={CS_CSS + CSS} cls="cs pb">
      <CaseHero c={c} />
      <About c={c} />
      <Challenge c={c} />

      {/* Removed 27 Nov (client feedback): the keyword field. Kept for reference.
      {/ * KEYWORD FIELD (refined 27 Nov): calmer light band; the dots fill as you scroll, the count sits in the card. * /}
      <section className="gm-sec" aria-labelledby="pb-kw-title">
        <div className="gm-wrap pb-field">
          <div>
            <p className="gm-eyebrow">Search visibility</p>
            <h2 id="pb-kw-title" className="gm-h2 display">
              From {seed} keywords <span className="red">to {total}+.</span>
            </h2>
            <p className="gm-lead">Every dot is a search Probiz now ranks for: another way for a business owner looking for finance to find them.</p>
            <div className="pb-legend" aria-hidden="true">
              <span>
                <i /> Where we started ({seed})
              </span>
              <span>
                <i /> Added with Meriity
              </span>
            </div>
          </div>
          <div className="pb-card">
            <div className="pb-card-top">
              <div>
                <small>Ranking keywords</small>
                <b className="pb-count" aria-hidden="true">
                  <span className="ix-live">{total}+</span> <em>/ {total}+</em>
                </b>
              </div>
              <span>Two years of SEO</span>
            </div>
            <div className="pb-grid" role="img" aria-label={`${seed} ranking keywords at the start, ${total}+ now`}>
              {Array.from({ length: total }, (_, i) => (
                <i key={i} className={i < seed ? "seed" : "on"} />
              ))}
            </div>
          </div>
        </div>
      </section>

      */}
      {/* FOUND ON EVERY SCREEN: multi-device spread */}
      <section className="pb-scr" aria-labelledby="pb-scr-title">
        <div className="gm-wrap">
          <Head id="pb-scr-title" light eyebrow="Found on every screen" title={["Wherever business owners", "look for finance."]} lead="Search and social now bring business owners to Probiz on desktop, tablet and phone." />
          <Devices spread shots={{ desktop: c.hero.image, tablet: "/case-studies/probiz-tablet.jpg", mobile: "/case-studies/probiz-mobile.jpg" }} alt={c.hero.imageAlt} />
          <div className="pb-chips">
            <div>
              <i aria-hidden="true" />
              <div>
                <small>Search</small>
                <b>200+ ranking keywords, up from 20</b>
              </div>
            </div>
            <div>
              <i aria-hidden="true" />
              <div>
                <small>Traffic</small>
                <b>300+ visits a day, up from 77</b>
              </div>
            </div>
            <div>
              <i aria-hidden="true" />
              <div>
                <small>Social</small>
                <b>A consistent, professional presence</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TWO ENGINES */}
      <section className="gm-sec grey" aria-labelledby="pb-ap-title">
        <div className="gm-wrap">
          <Head id="pb-ap-title" eyebrow={c.approach.eyebrow} title={c.approach.title} lead={c.approach.lead} />
          <div className="pb-eng">
            {c.engines.map((e, i) => (
              <div key={e.name} className={`pb-e sl${i ? " dark sl-dark" : ""}`} style={{ order: i ? 3 : 1 }}>
                <svg className="pb-gear v2-loop" viewBox="0 0 220 220" aria-hidden="true">
                  <circle cx="110" cy="110" r="80" />
                </svg>
                <span className="k">{e.tag}</span>
                <h3 className="display">{e.name}</h3>
                <ul>
                  {e.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="pb-join" style={{ order: 2 }}>
              <div>
                <b aria-hidden="true">+</b>
                <span>One strategy</span>
              </div>
            </div>
          </div>
          <ol className="pb-moves" data-rise="30">
            {c.approach.steps.map((s, i) => (
              <li key={s.title}>
                <div className="t">
                  <b>{pad(i)}</b>
                  <span className={s.tag}>{s.tag}</span>
                </div>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Removed 27 Nov (client feedback): the visitor river. Kept for reference.
      {/ * VISITOR RIVER * /}
      <section className="gm-sec grey" aria-labelledby="pb-rv-title">
        <div className="gm-wrap">
          <Head id="pb-rv-title" eyebrow="One day of visitors" title={["Watch the traffic", "flow."]} lead="Each dot is roughly ten visits to probizfinance.com.au in a day, before and after. Same day, same length: almost four times the people." />
          <div className="pb-river" data-rise="30">
            {[
              { cls: "was", k: "Before Meriity", v: String(c.gauge.from), n: 8 },
              { cls: "", k: "With Meriity", v: `${c.gauge.to}+`, n: 31 },
            ].map((l) => (
              <div key={l.k} className={`pb-lane ${l.cls}`}>
                <div className="pb-lane-h">
                  <small>{l.k}</small>
                  <b className="display">{l.v}</b>
                  <span>visits a day</span>
                </div>
                <div className="pb-flow v2-loop" aria-hidden="true">
                  {Array.from({ length: l.n }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        top: `${8 + ((i * 37) % 92)}px`,
                        ["--d" as string]: `${5.5 + ((i * 13) % 7) * 0.25}s`,
                        ["--dl" as string]: `${-((i * 6.2) / l.n + ((i * 7) % 5) * 0.11).toFixed(2)}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="pb-note">To scale: 8 dots for 77 visits, 31 for 300.</p>
        </div>
      </section>

      */}
      {/* Removed 27 Nov (client feedback): the horizontal "from a search to an enquiry" journey. Kept for reference.
      {/ * HOW A CLIENT FINDS PROBIZ: horizontal journey * /}
      <section className="pb-hz" aria-labelledby="pb-hz-title">
        <div className="gm-wrap pb-hz-in">
          <Head id="pb-hz-title" light eyebrow="How a client finds Probiz" title={["From a search", "to an enquiry."]} lead="The path a business owner now takes, and what we built at every step." />
          <div className="pb-track">
            <article className="pb-pan">
              <div>
                <span className="n">01 · They search</span>
                <h3 className="display">Probiz shows up.</h3>
                <p>Intent-matched keywords and a content-led SEO plan put Probiz in front of business owners at the moment they look for finance.</p>
                <span className="tag">200+ ranking keywords</span>
              </div>
              <div className="pb-vis" aria-hidden="true">
                <div className="pb-search">
                  <div className="bar">
                    <i />
                  </div>
                  <div className="res">
                    <b />
                    <span />
                  </div>
                  <div className="res hit">
                    <b />
                    <span />
                  </div>
                  <div className="res">
                    <b />
                    <span />
                  </div>
                </div>
              </div>
            </article>
            <article className="pb-pan">
              <div>
                <span className="n">02 · They visit</span>
                <h3 className="display">The site does the work.</h3>
                <p>On-page and off-page optimisation turned searches into steady traffic, day after day.</p>
                <span className="tag">300+ visits a day, up from 77</span>
              </div>
              <div className="pb-vis">
                {/ * eslint-disable-next-line @next/next/no-img-element * /}
                <img src={c.hero.image} alt={c.hero.imageAlt} loading="lazy" />
              </div>
            </article>
            <article className="pb-pan">
              <div>
                <span className="n">03 · They check</span>
                <h3 className="display">Social builds the trust.</h3>
                <p>Consistent, brand-aligned social content shows a professional, active firm before anyone picks up the phone.</p>
                <span className="tag">Growing audience interaction</span>
              </div>
              <div className="pb-vis photo">
                {/ * eslint-disable-next-line @next/next/no-img-element * /}
                <img src="/industries/financial-services-hero.jpg" alt="" loading="lazy" />
              </div>
            </article>
            <figure className="pb-pan cta" style={{ margin: 0 }}>
              <div>
                <span className="n">04 · They enquire</span>
                <h3 className="display">Visibility becomes leads.</h3>
                <p>Two years in, search and social work as one engine for Probiz.</p>
              </div>
              <div>
                <blockquote>
                  &ldquo;{c.quote.before}
                  {c.quote.highlight}
                  {c.quote.after}&rdquo;
                </blockquote>
                <figcaption>
                  {/ * eslint-disable-next-line @next/next/no-img-element * /}
                  <img src={c.quote.photo} alt="" loading="lazy" />
                  <div>
                    <b>{c.quote.name}</b>
                    <span>{c.quote.role}</span>
                  </div>
                </figcaption>
              </div>
            </figure>
          </div>
          <div className="pb-prog" aria-hidden="true">
            <i />
          </div>
        </div>
      </section>

      */}
      {/* RESULTS */}
      <section className="gm-sec dark" id="results" aria-labelledby="pb-rs-title">
        <div className="gm-wrap">
          <Head id="pb-rs-title" light eyebrow={c.results.eyebrow} title={c.results.title} lead={c.results.lead} />
          <div className="pb-res">
            <figure className="pb-gauge" style={{ margin: 0 }}>
              <svg viewBox="0 0 440 240" role="img" aria-label={`${c.gauge.label}: from ${c.gauge.from} to ${c.gauge.to}+`}>
                <path className="bg" d={arc(c.gauge.max)} />
                <path className="fg" d={arc(c.gauge.to)} />
                <path className="was" d={arc(c.gauge.from)} />
                <line className="needle" x1={cx} y1={cy} x2={nx.toFixed(1)} y2={ny.toFixed(1)} />
                <circle className="hub" cx={cx} cy={cy} r="10" />
                <text className="tk" x={cx - R} y={cy + 30} textAnchor="middle">
                  0
                </text>
                <text className="tk" x={pt(c.gauge.from, R + 34)[0]} y={pt(c.gauge.from, R + 34)[1]} textAnchor="middle">
                  {c.gauge.from}
                </text>
              </svg>
              <div className="num">
                <b className="display">
                  <span className="live">{c.gauge.to}+</span>
                </b>
                <span>{c.gauge.label}</span>
              </div>
            </figure>
            <div className="pb-side">
              <Scoreboard c={c} />
            </div>
          </div>
          <Outcomes items={c.results.outcomes} />
          {c.site ? (
            <p style={{ margin: "32px 0 0", fontSize: 17 }}>
              <a className="v2-link" href={c.site.href} target="_blank" rel="noopener noreferrer">
                Visit {c.site.label} <span aria-hidden="true">↗</span>
              </a>
            </p>
          ) : null}
        </div>
      </section>

      <QuoteBand c={c} />
      <NextCase next={next} />
    </Shell>
  );
}
