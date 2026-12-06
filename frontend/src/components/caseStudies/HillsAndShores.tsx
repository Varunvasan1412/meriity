"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { hillsAndShores, CaseStudy } from "@/content/caseStudies";
import { CS_CSS, CaseHero, heroIn, About, Challenge, Scoreboard, scoreIn, Outcomes, QuoteBand, NextCase, Head, Count, pad, Compare, compareIn } from "./shared";

/**
 * HILLS & SHORES: "The blueprint".
 * A buyers' agency, so the growth system is drawn as a floor plan: SEO is the foundation, content the library,
 * paid media the front door, the website the hallway and social the living room. The plan draws itself in; the
 * rooms light up in turn (or on hover / focus of each part) while the plan is on screen. Results are two
 * before / after panels and the outcomes.
 */
const ROOMS: Record<string, { x: number; y: number; w: number; h: number; lx: number; ly: number }> = {
  Content: { x: 40, y: 30, w: 170, h: 200, lx: 125, ly: 130 },
  Paid: { x: 40, y: 230, w: 170, h: 140, lx: 125, ly: 300 },
  Website: { x: 210, y: 30, w: 90, h: 340, lx: 255, ly: 200 },
  Social: { x: 300, y: 30, w: 260, h: 340, lx: 430, ly: 200 },
  SEO: { x: 30, y: 378, w: 540, h: 26, lx: 300, ly: 396 },
};

const CSS = `
.hs-bp { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; align-items: center; }
.hs-plan { position: relative; padding: 24px; border-radius: 28px; background: #14305E;
  background-image: linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px); background-size: 24px 24px; }
.hs-plan svg { display: block; width: 100%; height: auto; overflow: visible; }
.hs-plan .room rect { fill: rgba(255,255,255,0); stroke: rgba(255,255,255,.75); stroke-width: 3; transition: fill .6s, stroke .6s; }
.hs-plan .room text { font: 800 13px Inter, system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; fill: rgba(255,255,255,.75); transition: fill .6s; }
.hs-plan .room text.s { font-weight: 600; font-size: 11px; letter-spacing: .06em; fill: rgba(255,255,255,.45); }
.hs-plan .room.on rect { fill: rgba(236,86,93,.28); stroke: #FF8A8E; }
.hs-plan .room.on text { fill: #fff; }
.hs-plan .room.on text.s { fill: #FFE3E4; }
.hs-plan .door { fill: none; stroke: rgba(255,255,255,.55); stroke-width: 2; }
.hs-plan .roof { fill: none; stroke: rgba(255,255,255,.35); stroke-width: 2; stroke-dasharray: 6 6; }
.hs-list { list-style: none; margin: 0; padding: 0; border-top: 2px solid #fff; }
.hs-list button { all: unset; box-sizing: border-box; cursor: pointer; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 4px 14px; width: 100%; padding: 18px 6px;
  border-bottom: 1px solid #26262C; }
.hs-list button:focus-visible { outline: 2px solid #FF8A8E; outline-offset: 2px; border-radius: 8px; }
.hs-list .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #5A5664; padding-top: 4px; transition: color .4s; }
.hs-list b { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(22px, 2.2vw, 30px);
  font-weight: 900; letter-spacing: -.03em; color: #8F8C99; transition: color .4s; }
.hs-list b small { font-family: Inter, system-ui, sans-serif; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #5A5664; transition: color .4s; }
.hs-list .d { display: block; grid-column: 2; margin: 0; max-height: 0; overflow: hidden; font-size: 16px; line-height: 1.55; color: #C9C6D1; opacity: 0;
  transition: max-height .6s cubic-bezier(.16,1,.3,1), opacity .5s, margin .5s; }
.hs-list li.on .n { color: #FF8A8E; }
.hs-list li.on b { color: #fff; }
.hs-list li.on b small { color: #FF8A8E; }
.hs-list li.on .d { max-height: 120px; opacity: 1; margin-top: 6px; }
@media (min-width: 1001px) { .hs-bp { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: 64px; } }

/* Results: before / after panels */
.hs-ba { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-bottom: 40px; }
.hs-pair { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); border-radius: 26px; overflow: hidden; }
.hs-pair > div { display: flex; flex-direction: column; justify-content: space-between; gap: 30px; padding: 26px 24px; min-height: 220px; }
.hs-pair .was { background: #F2F2F3; }
.hs-pair .now { background: #0E0E10; color: #fff; }
.hs-pair small { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.hs-pair .now small { color: #FF8A8E; }
.hs-pair b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(48px, 6vw, 96px); line-height: .9; font-weight: 900; letter-spacing: -.05em; }
.hs-pair .was b { color: #8F8C99; }
.hs-pair .now b { color: #EC565D; }
.hs-pair h3 { grid-column: 1 / -1; margin: 0; padding: 16px 24px; background: #D03C44; color: #fff; font-size: 17px; font-weight: 800; }
/* Crowd: one figure per monthly visitor */
.hs-crowd { display: grid; grid-template-columns: repeat(20, minmax(0, 1fr)); gap: 6px 4px; padding: 72px 18px 26px; }
.hs-crowd.then { background: #fff; }
.hs-crowd.now { background: #14305E; }
.hs-crowd i { position: relative; aspect-ratio: 3 / 4; }
.hs-crowd i::before { content: ""; position: absolute; left: 30%; top: 0; width: 40%; aspect-ratio: 1; border-radius: 50%; background: currentColor; }
.hs-crowd i::after { content: ""; position: absolute; left: 12%; right: 12%; bottom: 0; height: 52%; border-radius: 40% 40% 2px 2px; background: currentColor; }
.hs-crowd.then i { color: #E6E4EA; }
.hs-crowd.then i.v { color: #5A5664; }
.hs-crowd.now i { color: #FF8A8E; }
.hs-crowd-cap { position: absolute; bottom: 22px; z-index: 1; padding: 10px 16px; border-radius: 14px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; font-size: 22px; letter-spacing: -.02em; }
.hs-crowd.then .hs-crowd-cap { left: 20px; background: #0E0E10; color: #fff; }
.hs-crowd.now .hs-crowd-cap { right: 20px; background: #D03C44; color: #fff; }
.hs-crowd { position: relative; }
@media (min-width: 761px) { .hs-crowd { grid-template-columns: repeat(40, minmax(0, 1fr)); padding: 80px 36px 90px; gap: 8px 6px; } }

/* BUILT TO BE FOUND: the words are cut out of the house photo; scroll and you fly through the type into the photo,
   where the results appear (pinned). */
.hs-zoom { position: relative; background: #0E0E10; color: #fff; overflow: hidden; }
.hs-zs { position: relative; height: 100vh; height: 100svh; min-height: 560px; display: grid; place-items: center; overflow: hidden; }
.hs-zph { position: absolute; inset: 0; opacity: 0; }
.hs-zph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hs-zph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,14,16,.25) 0%, rgba(14,14,16,.15) 40%, rgba(14,14,16,.85) 100%); }
.hs-zt { position: relative; z-index: 1; margin: 0; padding: 0 16px; text-align: center; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: clamp(64px, 14vw, 230px); line-height: .86; font-weight: 900; letter-spacing: -.06em;
  background-image: var(--ph); background-size: cover; background-position: 50% 55%; -webkit-background-clip: text; background-clip: text; color: transparent;
  will-change: transform, opacity; }
.hs-zk { position: absolute; top: 110px; left: 0; right: 0; z-index: 1; text-align: center; }
.hs-zr { position: absolute; left: 0; right: 0; bottom: 40px; z-index: 2; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; padding: 0 16px; }
.hs-zr div { padding: 18px 24px; border-radius: 20px; background: rgba(14,14,16,.7); border: 1px solid rgba(255,255,255,.16); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
.hs-zr b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(30px, 3.4vw, 48px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #FF8A8E; }
.hs-zr span { display: block; margin-top: 6px; font-size: 14px; color: #D6D3E0; }

/* Phones and tablets (27 Nov): the zoom-through is desktop only (scaling small image-filled text looks soft on small
   screens). Here the section is a sharp photo card: solid white headline over the photo, results underneath. */
@media (max-width: 1000px) {
  .hs-zoom { padding: 72px 0 64px; }
  .hs-zs { display: grid; grid-template-columns: minmax(0, 1fr); height: auto; min-height: 0; place-items: stretch; gap: 0; overflow: visible; padding: 0 16px; }
  .hs-zk { position: static; grid-row: 1; text-align: left; margin-bottom: 16px; }
  .hs-zph { position: relative; grid-row: 2; grid-column: 1; opacity: 1; aspect-ratio: 4 / 5; border-radius: 26px; overflow: hidden; }
  .hs-zph::after { background: linear-gradient(180deg, rgba(14,14,16,0) 35%, rgba(14,14,16,.85) 100%); }
  .hs-zt { grid-row: 2; grid-column: 1; align-self: end; z-index: 1; padding: 0 22px 24px; text-align: left; font-size: clamp(48px, 13vw, 96px);
    background: none; -webkit-background-clip: border-box; background-clip: border-box; color: #fff; will-change: auto; }
  .hs-zr { position: static; grid-row: 3; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 0; margin-top: 14px; justify-content: stretch; }
  .hs-zr div { background: #17171B; border-color: #2A2A30; -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (min-width: 641px) and (max-width: 1000px) { .hs-zph { aspect-ratio: 16 / 10; } .hs-zr { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1001px) { .hs-ba { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } }
`;

type HS = typeof hillsAndShores;

export default function HillsAndShores({ c, next }: { c: HS; next: CaseStudy }) {
  const scope = useScope();
  const [on, setOn] = useState(0);
  const hold = useRef(false);
  const planRef = useRef<HTMLDivElement>(null);

  // Rooms light up in turn while the plan is on screen (paused on hover / focus and off screen).
  useEffect(() => {
    const el = planRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(id);
      if (e.isIntersecting) id = window.setInterval(() => !hold.current && setOn((v) => (v + 1) % c.pillars.length), 2800);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [c.pillars.length]);

  useV2Motion(scope, (once) => {
    heroIn();
    compareIn(once);
    scoreIn(once);
    const tl = gsap.timeline({ scrollTrigger: once(".hs-plan", "top 75%") });
    tl.fromTo(".hs-plan .room rect, .hs-plan .roof", { strokeDasharray: 1400, strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", stagger: 0.12, clearProps: "strokeDasharray,strokeDashoffset" })
      .from(".hs-plan .room text", { opacity: 0, y: 8, duration: 0.6, ease: EASE, stagger: 0.08 }, 0.9)
      .from(".hs-list li", { x: 30, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: "transform,opacity" }, 0.2);
    // Built to be found: fly through the type into the photo; the results arrive at the end.
    if (document.querySelector(".hs-zoom") && !window.matchMedia("(min-width: 1001px)").matches) {
      // Phones and tablets: a simple reveal, no pin.
      const m = gsap.timeline({ scrollTrigger: once(".hs-zs", "top 80%") });
      m.fromTo(".hs-zph", { clipPath: "inset(12% 8% 12% 8% round 26px)" }, { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.2, ease: "power3.out", clearProps: "clipPath" })
        .from(".hs-zph img", { scale: 1.15, duration: 1.6, ease: EASE }, 0)
        .from(".hs-zt", { y: 40, opacity: 0, duration: 1, ease: EASE }, 0.4)
        .from(".hs-zr div", { y: 24, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.7);
    } else if (document.querySelector(".hs-zoom")) {
      // Friction (27 Nov): a longer pin, heavier scrub smoothing and a short hold before the zoom starts, so a fast
      // flick of the wheel no longer throws you straight into the photo.
      const z = gsap.timeline({ scrollTrigger: { trigger: ".hs-zoom", start: "top top", end: "+=320%", pin: true, scrub: 1.8, anticipatePin: 1 } });
      z.to({}, { duration: 0.35 })
        .fromTo(".hs-zt", { scale: 1 }, { scale: 9, ease: "power3.in", duration: 1.4 }, 0.35)
        .to(".hs-zk", { opacity: 0, duration: 0.3 }, 0.4)
        .to(".hs-zt", { opacity: 0, duration: 0.3 }, 1.4)
        .fromTo(".hs-zph", { opacity: 0, scale: 1.25 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, 1.3)
        .from(".hs-zr div", { y: 40, opacity: 0, stagger: 0.1, duration: 0.4 }, 1.9)
        .to({}, { duration: 0.5 });
    }
    if (document.querySelector(".hs-pair")) gsap.from(".hs-pair", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".hs-ba") });
  });

  const active = c.pillars[on].key;

  return (
    <Shell scope={scope} css={CS_CSS + CSS} cls="cs hs">
      <CaseHero c={c} />
      <About c={c} />
      <Challenge c={c} />

      {/* THE BLUEPRINT */}
      <section className="gm-sec dark" aria-labelledby="hs-bp-title">
        <div className="gm-wrap">
          <Head id="hs-bp-title" light eyebrow={c.approach.eyebrow} title={c.approach.title} lead={c.approach.lead} />
          <div className="hs-bp">
            <div className="hs-plan" ref={planRef}>
              <svg viewBox="0 0 600 420" role="img" aria-label="Floor plan of the growth system: SEO as the foundation, content, paid media, the website and social media as rooms">
                <path className="roof" d="M20 20 L580 20 L580 372 L20 372 Z" />
                {Object.entries(ROOMS).map(([k, r]) => {
                  const p = c.pillars.find((x) => x.key === k)!;
                  return (
                    <g key={k} className={`room${active === k ? " on" : ""}`}>
                      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="4" />
                      <text x={r.lx} y={k === "SEO" ? r.ly - 2 : r.ly} textAnchor="middle">
                        {k === "SEO" ? `${p.room} · ${p.key}` : p.key}
                      </text>
                      {k === "SEO" ? null : (
                        <text className="s" x={r.lx} y={r.ly + 18} textAnchor="middle">
                          {p.room}
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* doors */}
                <path className="door" d="M40 330 A40 40 0 0 1 80 370" />
                <path className="door" d="M210 120 A30 30 0 0 1 240 150" />
                <path className="door" d="M300 260 A30 30 0 0 0 270 290" />
              </svg>
            </div>
            <ol className="hs-list" onMouseLeave={() => (hold.current = false)}>
              {c.pillars.map((p, i) => (
                <li key={p.key} className={on === i ? "on" : undefined}>
                  <button
                    type="button"
                    aria-expanded={on === i}
                    onMouseEnter={() => {
                      hold.current = true;
                      setOn(i);
                    }}
                    onFocus={() => {
                      hold.current = true;
                      setOn(i);
                    }}
                    onBlur={() => (hold.current = false)}
                    onClick={() => setOn(i)}
                  >
                    <span className="n">{pad(i)}</span>
                    <b>
                      {p.title} <small>{p.key}</small>
                    </b>
                    <span className="d">{p.body}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Removed 27 Nov (client feedback): the visitor crowd compare. Kept for reference.
      {/ * EVERY VISITOR * /}
      <section className="gm-sec grey" aria-labelledby="hs-cr-title">
        <div className="gm-wrap">
          <Head id="hs-cr-title" eyebrow="Every visitor, counted" title={["69 people a month.", "Then 400+."]} lead="Each figure is one monthly visitor to the Hills & Shores website. Drag across to see the difference the growth system made." />
          <Compare
            label="Compare Hills & Shores' monthly website visitors: 69 before, 400+ with Meriity"
            tags={["Before", "With Meriity"]}
            before={
              <div className="hs-crowd then">
                {Array.from({ length: 400 }, (_, i) => (
                  <i key={i} className={i < 69 ? "v" : undefined} />
                ))}
                <span className="hs-crowd-cap">69 a month</span>
              </div>
            }
            after={
              <div className="hs-crowd now">
                {Array.from({ length: 400 }, (_, i) => (
                  <i key={i} />
                ))}
                <span className="hs-crowd-cap">400+ a month</span>
              </div>
            }
          />
        </div>
      </section>

      */}
      {/* BUILT TO BE FOUND: fly through the type */}
      <section className="hs-zoom" aria-labelledby="hs-z-title" style={{ ["--ph" as string]: `url(${c.hero.image})` }}>
        <div className="hs-zs">
          <div className="hs-zph" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.hero.image} alt="" loading="lazy" />
          </div>
          <p className="gm-eyebrow light hs-zk">The outcome</p>
          <h2 className="hs-zt display" id="hs-z-title">
            Built to
            <br />
            be found.
          </h2>
          <div className="hs-zr">
            {c.results.metrics.map((m) => (
              <div key={m.k}>
                <b>{m.after}</b>
                <span>
                  {m.k}, up from {m.before}
                </span>
              </div>
            ))}
            <div>
              <b>Steady</b>
              <span>Quality leads, paid and organic</span>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="gm-sec" id="results" aria-labelledby="hs-rs-title">
        <div className="gm-wrap">
          <Head id="hs-rs-title" eyebrow={c.results.eyebrow} title={c.results.title} lead={c.results.lead} />
          {/* Before / after panels: replaced 27 Nov (feedback) by the same refined scoreboard as the other cases.
          <div className="hs-ba">
            {c.results.metrics.map((m) => (
              <div key={m.k} className="hs-pair">
                <div className="was">
                  <small>Before</small>
                  <b>{m.before}</b>
                </div>
                <div className="now">
                  <small>With Meriity</small>
                  <b>
                    <Count text={m.after} />
                  </b>
                </div>
                <h3>{m.k}</h3>
              </div>
            ))}
          </div>
          */}
          <Scoreboard c={c} />
          <div style={{ marginTop: 40 }}>
            <Outcomes items={c.results.outcomes} />
          </div>
        </div>
      </section>

      <QuoteBand c={c} />
      <NextCase next={next} />
    </Shell>
  );
}
