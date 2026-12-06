"use client";
import ServiceHero from "@/components/services/ServiceHero";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { LineChart, addChartFlow, SegIcon } from "../kit";
import { type D, Count, ok, pad, Title, Head, Lifts, Quote, Extra, Facts, Why, Tools, Models, Shell, useScope, useV2Motion } from "./shared";

/**
 * FINANCIAL SERVICES, v2: "Compounding trust".
 * Site design system, own concept: the hero plots trust compounding over time (found → trusted → referred) ·
 * a ticker tape of results · challenges as a risk register with risk meters · services as a portfolio allocation
 * (hover a service, its slice lights up) · the journey as a pinned horizontal track with trust rings filling · the case site tilting flat
 * as you scroll · the approach as stacked cards · client types along a life-stage line · results full width.
 */
const RISK = [5, 4, 4, 3];
const ALLOC = [24, 16, 26, 20, 14];

const CSS = `
/* Hero: compounding curve */
.fs2-cv { display: block; width: 100%; height: auto; overflow: visible; }
.fs2-cv .g line { stroke: rgba(255,255,255,.07); }
.fs2-cv .area { fill: url(#fs2-fill); }
.fs2-cv .ln { fill: none; stroke: #EC565D; stroke-width: 3.5; stroke-linecap: round; }
.fs2-cv .lin { fill: none; stroke: rgba(255,255,255,.3); stroke-width: 2; stroke-dasharray: 5 6; }
.fs2-cv .m circle { fill: #0E0E10; stroke: #EC565D; stroke-width: 3; }
.fs2-cv .m text { font: 700 12px Inter, system-ui, sans-serif; fill: #fff; }
.fs2-cv .m text.s { fill: #8F8C99; font-weight: 600; font-size: 11px; }
.fs2-cv .lab { font: 600 11px Inter, system-ui, sans-serif; fill: #8F8C99; }
.fs2-hk { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
.fs2-hk > div { padding: 12px 14px; border-radius: 14px; background: rgba(26,26,30,.9); }
.fs2-hk small { display: block; font-size: 12px; color: #B9B6C2; }
.fs2-hk b { display: block; margin-top: 4px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; line-height: 1; }
.fs2-hk em { font-style: normal; font-size: 12px; font-weight: 700; color: #7FD39A; }

/* Ticker */
.fs2-tick { overflow: hidden; background: #D03C44; color: #fff; padding: 16px 0; }
.fs2-tick-in { display: flex; width: max-content; animation: fs2-tk 38s linear infinite; }
.fs2-tick span { display: inline-flex; align-items: center; gap: 12px; padding: 0 28px; white-space: nowrap; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 19px; font-weight: 800; letter-spacing: -.01em; }
.fs2-tick span b { font-weight: 900; }
.fs2-tick span i { font-style: normal; opacity: .55; }
@keyframes fs2-tk { to { transform: translateX(-50%); } }

/* Risk register */
.fs2-risk { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fs2-risk article { display: flex; flex-direction: column; gap: 12px; padding: 28px 26px; border-radius: 22px; background: #0E0E10; color: #fff; }
.fs2-risk h3 { margin: 6px 0 0; font-size: 26px; font-weight: 900; letter-spacing: -.03em; line-height: 1.08; }
.fs2-risk p { margin: 0; font-size: 16px; line-height: 1.55; color: #C9C6D1; }
.fs2-meter { margin-top: auto; padding-top: 14px; border-top: 1px solid #2A2A30; display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 700;
  letter-spacing: .1em; text-transform: uppercase; color: #8F8C99; }
.fs2-meter span { display: flex; gap: 4px; }
.fs2-meter i { width: 14px; height: 18px; border-radius: 3px; background: #2A2A30; }
.fs2-meter i.on { background: #EC565D; }
@media (min-width: 641px) { .fs2-risk { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .fs2-risk { grid-template-columns: repeat(4, minmax(0, 1fr)); } .fs2-risk article { min-height: 300px; } }

/* Allocation */
.fs2-alloc { display: flex; height: 64px; border-radius: 16px; overflow: hidden; margin-bottom: 18px; gap: 3px; }
.fs2-alloc > div { position: relative; display: flex; align-items: center; padding: 0 14px; background: #E6E4EA; color: #5A5664; font-size: 13px; font-weight: 800; white-space: nowrap; overflow: hidden;
  transition: background-color .4s, color .4s, flex-grow .6s cubic-bezier(.16,1,.3,1); transform-origin: left; }
.fs2-alloc > div:last-child { background: #0E0E10; color: #fff; }
.fs2-svc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fs2-svc a { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 24px 22px; border-radius: 22px; background: #F2F2F3; color: #111; text-decoration: none;
  border-top: 4px solid transparent; transition: border-color .4s; }
.fs2-svc a.dark { background: #0E0E10; color: #fff; }
.fs2-svc .pct { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; color: #C4323A; }
.fs2-svc a.dark .pct { color: #FF8A8E; }
.fs2-svc h3 { margin: 0; font-size: 22px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; }
.fs2-svc p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.fs2-svc a.dark p { color: #C9C6D1; }
.fs2-svc em { margin-top: auto; padding-top: 6px; font-style: normal; font-weight: 700; font-size: 15px; color: #C4323A; }
.fs2-svc a.dark em { color: #FF8A8E; }
.fs2-svc a:hover { border-color: #EC565D; }
${ALLOC.map((_, i) => `.fs2-alloc-wrap:has(.fs2-svc a:nth-child(${i + 1}):hover) .fs2-alloc > div:nth-child(${i + 1}) { background: #D03C44; color: #fff; flex-grow: ${ALLOC[i] * 2}; }`).join("\n")}
@media (max-width: 760px) { .fs2-alloc { display: none; } }
@media (min-width: 641px) { .fs2-svc { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .fs2-svc { grid-template-columns: repeat(5, minmax(0, 1fr)); } }

/* Journey: pinned horizontal track (desktop). Each stage is a big panel with a trust ring that fills further. */
.fs2-hz { overflow: hidden; }
.fs2-track { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.fs2-pan { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; align-content: start; padding: 30px 26px; border-radius: 26px;
  background: #17171B; border: 1px solid #2A2A30; overflow: hidden; }
.fs2-pan:last-child { background: #D03C44; border-color: #D03C44; }
.fs2-pan .big { position: absolute; right: -10px; bottom: -40px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 220px; line-height: 1; font-weight: 900;
  letter-spacing: -.08em; color: rgba(255,255,255,.04); pointer-events: none; }
.fs2-pan:last-child .big { color: rgba(255,255,255,.12); }
.fs2-ring { position: relative; width: 120px; height: 120px; }
.fs2-ring svg { width: 100%; height: 100%; rotate: -90deg; }
.fs2-ring circle { fill: none; stroke-width: 10; }
.fs2-ring .bg { stroke: #2A2A30; }
.fs2-pan:last-child .fs2-ring .bg { stroke: rgba(255,255,255,.25); }
.fs2-ring .fg { stroke: #EC565D; stroke-linecap: round; }
.fs2-pan:last-child .fs2-ring .fg { stroke: #fff; }
.fs2-ring b { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; font-size: 26px; font-weight: 900; letter-spacing: -.03em; line-height: 1; }
.fs2-ring b small { display: block; margin-top: 4px; font-size: 10px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.fs2-pan:last-child .fs2-ring b small { color: #FFE3E4; }
.fs2-pan .n { font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.fs2-pan:last-child .n, .fs2-pan:last-child p { color: #FFE3E4; }
.fs2-pan h3 { margin: 8px 0 10px; font-size: clamp(32px, 3.6vw, 56px); line-height: 1; font-weight: 900; letter-spacing: -.04em; }
.fs2-pan p { margin: 0; font-size: 18px; line-height: 1.55; color: #C9C6D1; max-width: 34ch; }
.fs2-pan .kpi { display: inline-block; margin-top: 18px; padding: 8px 14px; border-radius: 999px; background: rgba(255,255,255,.08); font-size: 13.5px; font-weight: 700; }
.fs2-prog { display: none; }
@media (min-width: 641px) { .fs2-track { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1001px) {
  .fs2-hz { height: 100vh; height: 100svh; display: flex; flex-direction: column; justify-content: center; padding: 0; }
  .fs2-hz .gm-head { margin-bottom: 36px; }
  .fs2-track { display: flex; gap: 20px; width: max-content; will-change: transform; }
  .fs2-pan { width: min(62vw, 820px); min-height: min(52vh, 460px); grid-template-columns: 150px minmax(0, 1fr); gap: 40px; padding: 48px; align-content: center; }
  .fs2-ring { width: 150px; height: 150px; }
  .fs2-prog { display: block; height: 3px; margin-top: 28px; border-radius: 2px; background: #26262C; overflow: hidden; }
  .fs2-prog i { display: block; height: 100%; background: #EC565D; transform-origin: left; transform: scaleX(0); }
}

/* Case: the site tilts flat */
.fs2-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; }
.fs2-persp { perspective: 1400px; }
.fs2-shot { margin: 0; border-radius: 22px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; box-shadow: 0 60px 100px -50px rgba(0,0,0,.8);
  transform-origin: 50% 100%; }
.fs2-shot .bar { display: flex; gap: 6px; padding: 12px 14px; border-bottom: 1px solid #2A2A30; }
.fs2-shot .bar i { width: 10px; height: 10px; border-radius: 50%; background: #3A3A42; }
.fs2-shot .img { aspect-ratio: 16 / 9; overflow: hidden; }
.fs2-shot img { width: 100%; height: 100%; object-fit: cover; object-position: 0 0; display: block; }
.fs2-ck { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.fs2-ck > div { padding: 22px; border-radius: 22px; background: #17171B; border: 1px solid #2A2A30; }
.fs2-ck b { display: block; font-size: clamp(34px, 4vw, 54px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #fff; }
.fs2-ck b::after { content: " ▲"; font-size: .4em; color: #7FD39A; vertical-align: .9em; }
.fs2-ck > div.down b::after { content: " ▼"; }
.fs2-ck > div > span { display: block; margin-top: 10px; font-size: 14.5px; line-height: 1.45; color: #C9C6D1; }
@media (min-width: 1001px) {
  .fs2-case-top { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: 64px; align-items: start; }
  .fs2-ck { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
}

/* Stacked approach */
.fs2-ap { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.fs2-stack { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; }
.fs2-stack li { position: sticky; top: calc(110px + var(--i) * 22px); padding: 32px; border-radius: 24px; background: #fff; border: 1px solid #E6E4EA;
  box-shadow: 0 -20px 40px -30px rgba(14,14,16,.25); }
.fs2-stack li:last-child { background: #0E0E10; color: #fff; border-color: #0E0E10; }
.fs2-stack li:last-child p { color: #C9C6D1; }
.fs2-stack .s { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.fs2-stack li:last-child .s { color: #FF8A8E; }
.fs2-stack h3 { margin: 10px 0 8px; font-size: clamp(26px, 2.6vw, 34px); font-weight: 900; letter-spacing: -.03em; }
.fs2-stack p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; max-width: 52ch; }
@media (min-width: 1001px) {
  .fs2-ap { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 72px; align-items: start; }
  .fs2-ap-h { position: sticky; top: 130px; }
  .fs2-stack li { min-height: 240px; padding: 40px; }
}

/* Life-stage line */
.fs2-life { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.fs2-life-line { display: none; }
.fs2-life article { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 30px; border-radius: 24px; background: #fff; }
.fs2-life .ic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: #0E0E10; color: #fff; box-shadow: 0 0 0 8px #F2F2F3; }
.fs2-life .ic svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.fs2-life article:nth-child(3) .ic { background: #D03C44; }
.fs2-life h3 { margin: 0; font-size: 26px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; }
.fs2-life p.b { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.fs2-life blockquote { margin: 6px 0; padding: 0 0 0 16px; border-left: 3px solid #EC565D; font-size: 19px; font-weight: 800; line-height: 1.3; }
.fs2-life .v2-plats { margin-top: auto; padding-top: 6px; }
@media (min-width: 1001px) {
  .fs2-life { grid-template-columns: repeat(3, minmax(0, 1fr)); padding-top: 28px; }
  .fs2-life article { padding-top: 0; background: transparent; }
  .fs2-life .ic { margin-top: -28px; }
  .fs2-life-line { display: block; position: absolute; left: 0; right: 0; top: 28px; height: 2px; background: linear-gradient(90deg, #0E0E10, #EC565D); transform-origin: left; }
  .fs2-life article > *:not(.ic) { padding: 0 4px; }
}

/* Results */
.fs2-big { margin: 0; padding: 26px; border-radius: 26px; background: #17171B; border: 1px solid #2A2A30; }
.fs2-big .ix-chart { --ix-dot-fill: #17171B; }
.fs2-res .v2-lifts { margin-top: 20px; }
.fs2-res .gm-lift-card { background: #17171B; border: 1px solid #2A2A30; }
@media (min-width: 761px) { .fs2-res .v2-lifts { grid-template-columns: repeat(2, minmax(0, 1fr)); } .fs2-big { padding: 36px; } }
`;

export default function Finance({ data: d }: { data: D }) {
  const scope = useScope();

  useV2Motion(scope, (once) => {
    const hero = gsap.timeline({ delay: 0.8 });
    hero
      .fromTo(".fs2-cv .ln", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
      .from(".fs2-cv .area", { opacity: 0, duration: 1.2 }, 0.6)
      .from(".fs2-cv .m", { opacity: 0, y: 8, duration: 0.6, ease: EASE, stagger: 0.55 }, 0.5);
    gsap.from(".fs2-alloc > div", { scaleX: 0, duration: 1, ease: "power3.out", stagger: 0.1, scrollTrigger: once(".fs2-alloc") });
    gsap.from(".fs2-meter i.on", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.4, ease: "back.out(2)", stagger: 0.04, scrollTrigger: once(".fs2-risk") });
    // Journey: on desktop the section pins and the stage panels slide past horizontally as you scroll;
    // each panel's trust ring fills as it arrives. On smaller screens the panels simply rise in.
    const C = 2 * Math.PI * 52;
    gsap.set(".fs2-ring .fg", { strokeDasharray: C, strokeDashoffset: C });
    const fill = (el: Element, i: number) => gsap.to(el, { strokeDashoffset: C * (1 - (i + 1) / 4), duration: 1.2, ease: "power2.out" });
    const jm = gsap.matchMedia();
    jm.add("(min-width: 1001px)", () => {
      const track = scope.current?.querySelector<HTMLElement>(".fs2-track");
      const wrap = scope.current?.querySelector<HTMLElement>(".fs2-hz .gm-wrap");
      if (!track || !wrap) return;
      const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth + 32);
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".fs2-hz", start: "top top", end: () => `+=${dist() + 400}`, pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      tl.to(track, { x: () => -dist(), ease: "none" }, 0).to(".fs2-prog i", { scaleX: 1, ease: "none" }, 0);
      const rings = gsap.utils.toArray<Element>(".fs2-ring .fg");
      rings.forEach((r, i) => {
        const pan = r.closest(".fs2-pan");
        if (!pan) return;
        ScrollTrigger.create({ trigger: pan, containerAnimation: tl.getChildren()[0] as gsap.core.Tween, start: "left 85%", once: true, onEnter: () => fill(r, i) });
      });
    });
    jm.add("(max-width: 1000px)", () => {
      gsap.utils.toArray<Element>(".fs2-ring .fg").forEach((r, i) => ScrollTrigger.create({ trigger: r, start: "top 85%", once: true, onEnter: () => fill(r, i) }));
    });
    gsap.fromTo(".fs2-shot", { rotateX: 28, scale: 0.92 }, { rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: ".fs2-persp", start: "top 95%", end: "top 35%", scrub: true } });
    gsap.from(".fs2-life-line", { scaleX: 0, duration: 1.8, ease: "power2.out", scrollTrigger: once(".fs2-life") });
    const res = gsap.timeline({ scrollTrigger: once(".fs2-res", "top 78%") });
    res.from(".fs2-big", { y: 60, opacity: 0, duration: 1, ease: EASE }).from(".fs2-res .v2-bar", { scaleX: 0, duration: 1.4, ease: "power3.out", stagger: 0.3 }, 2.6);
    addChartFlow(scope.current?.querySelector<SVGSVGElement>(".fs2-big .ix-chart") ?? null, res);
  });

  const snap = d.hero.snap;
  const tick = [...ok(d.caseStudy.kpis), ...ok(snap.kpis)];
  return (
    <Shell scope={scope} css={CSS} cls="fs2">
      <ServiceHero
        data={d.hero}
        aside={
          <aside className="v2-glass" aria-label={snap.title}>
            <div className="v2-glass-top">
              <b>{snap.title}</b>
              <span className="v2-pill">{snap.tag}</span>
            </div>
            <svg className="fs2-cv" viewBox="0 0 400 190" aria-hidden="true">
              <defs>
                <linearGradient id="fs2-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#EC565D" stopOpacity=".35" />
                  <stop offset="1" stopColor="#EC565D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className="g">
                {[30, 70, 110, 150].map((y) => (
                  <line key={y} x1="0" x2="400" y1={y} y2={y} />
                ))}
              </g>
              <path className="lin" d="M10 165 L390 100" />
              <path className="area" d="M10 165 C120 160 200 140 260 105 S350 30 390 18 L390 170 L10 170 Z" />
              <path className="ln" pathLength={1} d="M10 165 C120 160 200 140 260 105 S350 30 390 18" />
              <g className="m">
                <circle cx="95" cy="160" r="6" />
                <text x="80" y="140">Found</text>
                <text className="s" x="80" y="126">Month 1</text>
              </g>
              <g className="m">
                <circle cx="250" cy="111" r="6" />
                <text x="196" y="94">Trusted</text>
                <text className="s" x="196" y="80">Month 4</text>
              </g>
              <g className="m">
                <circle cx="388" cy="19" r="7" />
                <text x="316" y="44">Referred</text>
              </g>
              <text className="lab" x="10" y="186">
                Ads alone (linear)
              </text>
              <text className="lab" x="300" y="186">
                Trust (compounding)
              </text>
            </svg>
            <div className="fs2-hk">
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

      {/* Ticker tape */}
      <div className="fs2-tick" aria-hidden="true">
        <div className="fs2-tick-in v2-loop">
          {[0, 1].map((r) =>
            tick.map((k, i) => (
              <span key={`${r}-${i}`}>
                <b>{k.v}</b> {k.k} <i>●</i>
              </span>
            )),
          )}
        </div>
      </div>

      {/* Challenge: risk register */}
      <section className="gm-sec" aria-labelledby="fs2-p">
        <div className="gm-wrap">
          <Head id="fs2-p" eyebrow={d.challenge.eyebrow} title={d.challenge.title} lead={d.challenge.lead} />
          <div className="fs2-risk" data-rise="36">
            {d.challenge.items.map((p, i) => (
              <article key={p.title} className="sl sl-dark">
                <span className="v2-k">Risk {pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
                <div className="fs2-meter">
                  Exposure
                  <span aria-label={`${RISK[i % 4]} of 5`}>
                    {[0, 1, 2, 3, 4].map((x) => (
                      <i key={x} className={x < RISK[i % 4] ? "on" : undefined} />
                    ))}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services: portfolio allocation */}
      <section className="gm-band" aria-labelledby="fs2-w">
        <div className="gm-wrap">
          <div className="gm-band-card fs2-alloc-wrap">
            <Head id="fs2-w" eyebrow={d.services.eyebrow} title={d.services.title} lead={d.services.lead} />
            <div className="fs2-alloc" aria-hidden="true">
              {d.services.items.map((s, i) => (
                <div key={s.title} style={{ flexGrow: ALLOC[i % 5] }}>
                  {s.tag}
                </div>
              ))}
            </div>
            <div className="fs2-svc" data-rise="36">
              {d.services.items.map((s, i) => (
                <a key={s.title} href={s.href} className={`sl${s.dark ? " dark sl-dark" : ""}`}>
                  <span className="pct">
                    {pad(i)} · {s.tag}
                  </span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <em>
                    {d.services.more} <span aria-hidden="true">→</span>
                  </em>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey: pinned horizontal track */}
      <section className="gm-sec dark fs2-hz" aria-labelledby="fs2-j">
        <div className="gm-wrap">
          <Head id="fs2-j" light eyebrow={d.journey.eyebrow} title={d.journey.title} lead={d.journey.lead} />
          <div className="fs2-track" aria-label={d.journey.label}>
            {d.journey.stages.map((s, i) => (
              <div key={s.title} className="fs2-pan">
                <span className="big" aria-hidden="true">
                  {pad(i)}
                </span>
                <div className="fs2-ring" aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <circle className="bg" cx="60" cy="60" r="52" />
                    <circle className="fg" cx="60" cy="60" r="52" />
                  </svg>
                  <b>
                    <span>
                      {(i + 1) * 25}%<small>Trust</small>
                    </span>
                  </b>
                </div>
                <div>
                  <span className="n">Stage {pad(i)}</span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="kpi">{s.kpi}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="fs2-prog" aria-hidden="true">
            <i />
          </div>
        </div>
      </section>

      {/* Case: site tilts flat */}
      <section className="gm-sec dark" id="case" aria-labelledby="fs2-c" style={{ borderTop: "1px solid #1F1F24" }}>
        <div className="gm-wrap fs2-case">
          <div className="fs2-case-top">
            <div>
              <p className="gm-eyebrow light">{d.caseStudy.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="fs2-c">
                  <Title parts={d.caseStudy.title} red="red" />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {d.caseStudy.lead}
              </p>
              <Facts d={d.caseStudy} />
            </div>
            <div className="fs2-persp">
              <figure className="fs2-shot">
                {d.caseStudy.imageKind === "site" ? (
                  <div className="bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                ) : null}
                <div className="img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.caseStudy.image} alt={d.caseStudy.imageAlt} loading="lazy" />
                </div>
              </figure>
            </div>
          </div>
          <div className="fs2-ck" data-rise="30">
            {ok(d.caseStudy.kpis).map((k) => (
              <div key={k.k} className={/^[−-]/.test(k.v) ? "down" : undefined}>
                <b>
                  <Count text={k.v} />
                </b>
                <span>
                  {k.k}
                  {k.d ? (
                    <>
                      <br />
                      {k.d}
                    </>
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach: stacked cards */}
      <section className="gm-sec grey" aria-labelledby="fs2-a">
        <div className="gm-wrap fs2-ap">
          <div className="fs2-ap-h">
            <p className="gm-eyebrow">{d.approach.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 small display">
              <span id="fs2-a">{d.approach.title}</span>
            </BlurReveal>
            <p className="gm-lead" style={{ marginTop: 16 }}>
              {d.approach.lead}
            </p>
          </div>
          <ol className="fs2-stack">
            {d.approach.steps.map((s, i) => (
              <li key={s.title} style={{ ["--i" as string]: i }}>
                <span className="s">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Segments: life stages */}
      <section className="gm-sec grey" aria-labelledby="fs2-s" style={{ paddingTop: 0 }}>
        <div className="gm-wrap">
          <Head id="fs2-s" eyebrow={d.segments.eyebrow} title={d.segments.title} lead={d.segments.lead} />
          <div className="fs2-life" data-rise="36">
            {d.segments.items.map((s) => (
              <article key={s.title}>
                <span className="ic" aria-hidden="true">
                  <SegIcon icon={s.icon} />
                </span>
                <p className="v2-k" style={{ margin: "8px 0 0" }}>
                  {s.label}
                </p>
                <h3 className="display">{s.title}</h3>
                <p className="b">{s.body}</p>
                <blockquote>{s.says}</blockquote>
                <div className="v2-plats">
                  {s.channels.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </article>
            ))}
            <span className="fs2-life-line" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="gm-sec dark" aria-labelledby="fs2-r">
        <div className="gm-wrap fs2-res">
          <Head id="fs2-r" light eyebrow={d.results.eyebrow} title={d.results.title} lead={d.results.lead} />
          <figure className="fs2-big">
            <div className="v2-glass-top">
              <b>{d.results.chart.title}</b>
            </div>
            <LineChart c={d.results.chart} id="fs2-chart" />
          </figure>
          <Lifts d={d.results.lifts} />
          <Quote q={d.results.quote} />
          <Extra e={d.results.extra} />
        </div>
      </section>

      <Why d={d.why} />
      <Tools d={d.tools} variant="cloud" />
      <Models d={d.models} />
    </Shell>
  );
}
