"use client";
import type { CSSProperties } from "react";
import ServiceHero from "@/components/services/ServiceHero";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { LineChart, addChartFlow, SegIcon } from "../kit";
import { type D, Count, ok, pad, Title, Head, Lifts, Quote, Extra, Facts, Why, Tools, Models, Shell, useScope, useV2Motion } from "./shared";

/**
 * HEALTHCARE & CLINICS, v2: "The patient pathway".
 * On the site's own design system (like Law Firms), with its own concept:
 * hero diary whose week fills with bookings · challenge as "symptoms" with a pulse · services as a treatment plan ·
 * the patient journey drawn as a heartbeat (ECG) line with a pulse running along it · the case photo with vital-sign
 * readouts · the approach as a course of treatment · patient profiles as messages · results on a monitor.
 */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const ROWS = 6;
// Order the diary fills in (index = row * 5 + day): scattered so it reads like real bookings arriving.
const FILL = [7, 1, 12, 18, 3, 22, 9, 26, 15, 0, 20, 5, 28, 11, 24, 2, 17, 13, 27, 8, 21, 4, 29, 16, 10, 25];

const CSS = `
/* Hero diary */
.hc2-diary { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
.hc2-diary .d { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8F8C99; text-align: center; padding-bottom: 4px; }
.hc2-slot { height: 22px; border-radius: 7px; background: rgba(255,255,255,.06); border: 1px dashed rgba(255,255,255,.14); }
.hc2-slot.f { animation: hc2-book 9s cubic-bezier(.16,1,.3,1) infinite; animation-delay: var(--t); }
@keyframes hc2-book {
  0%, 4% { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.14); transform: scale(1); }
  8% { background: #FF8A8E; border-color: transparent; transform: scale(1.08); }
  12%, 88% { background: #D03C44; border-color: transparent; transform: scale(1); }
  96%, 100% { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.14); }
}
.hc2-meter { display: flex; justify-content: space-between; align-items: center; margin: 16px 0 18px; font-size: 13.5px; color: #B9B6C2; }
.hc2-meter b { font-size: 15px; color: #fff; }
.hc2-hk { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.hc2-hk > div { background: rgba(26,26,30,.9); border-radius: 14px; padding: 12px 14px; }
.hc2-hk small { display: block; font-size: 12px; color: #B9B6C2; }
.hc2-hk b { display: block; margin-top: 4px; font-size: clamp(24px, 2.4vw, 32px); line-height: 1; font-weight: 900; letter-spacing: -.03em; }
.hc2-hk em { font-style: normal; font-size: 12.5px; font-weight: 700; color: #7FD39A; }

/* Symptoms */
.hc2-sym { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.hc2-sym article { padding: 26px 24px 28px; border-radius: 22px; background: #F2F2F3; display: flex; flex-direction: column; gap: 12px; }
.hc2-sym .top { display: flex; justify-content: space-between; align-items: center; }
.hc2-sym .dot { position: relative; width: 12px; height: 12px; border-radius: 50%; background: #EC565D; }
.hc2-sym .dot::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid #EC565D; animation: hc2-pulse 2s ease-out infinite; }
.hc2-sym article:nth-child(2) .dot::after { animation-delay: .5s; } .hc2-sym article:nth-child(3) .dot::after { animation-delay: 1s; } .hc2-sym article:nth-child(4) .dot::after { animation-delay: 1.5s; }
@keyframes hc2-pulse { 0% { transform: scale(.4); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }
.hc2-sym h3 { margin: 18px 0 0; font-size: 26px; line-height: 1.08; font-weight: 900; letter-spacing: -.03em; }
.hc2-sym p { margin: 0; font-size: 16.5px; line-height: 1.55; color: #5A5664; }
@media (min-width: 641px) { .hc2-sym { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .hc2-sym { grid-template-columns: repeat(4, minmax(0, 1fr)); } .hc2-sym article { min-height: 270px; } }

/* Treatment plan */
.hc2-rx { list-style: none; margin: 0; padding: 0; border-top: 2px solid #111; }
.hc2-rx a { position: relative; isolation: isolate; display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 6px 16px; align-items: baseline; padding: 24px 20px; border-bottom: 1px solid #DEDCE3;
  color: #111; text-decoration: none; transition: color .5s cubic-bezier(.16,1,.3,1); }
/* Hover: a dark panel fades and scales in behind the row (transform + opacity only, no layout work). */
.hc2-rx a::before { content: ""; position: absolute; inset: 4px 0; z-index: -1; border-radius: 18px; background: #0E0E10; opacity: 0; transform: scale(.97, .85);
  transition: opacity .5s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1); will-change: transform, opacity; }
.hc2-rx a > * { transition: transform .6s cubic-bezier(.16,1,.3,1), color .5s; }
.hc2-rx p { transition: color .5s; }
.hc2-rx .n { grid-row: span 2; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #C4323A; }
.hc2-rx h3 { margin: 0; font-size: clamp(24px, 2.4vw, 34px); font-weight: 900; letter-spacing: -.03em; line-height: 1.05; }
.hc2-rx p { margin: 0; font-size: 16px; line-height: 1.5; color: #5A5664; }
/* .hc2-rx .go { display: none; }   (before 1 Dec, phones had no "Explore" on these cards; testers asked for one) */
.hc2-rx .go { grid-column: 2; justify-self: start; display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; padding: 10px 16px; border-radius: 999px;
  background: #D03C44; color: #fff; font-size: 14px; font-weight: 700; }
.hc2-rx .go span { display: inline-block; }
.hc2-rx .t { display: inline-block; margin-left: 10px; vertical-align: middle; padding: 4px 9px; border-radius: 999px; background: #F2F2F3; font-size: 11px; font-weight: 800;
  letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.hc2-rx a.dark .t { background: #D03C44; color: #fff; }
@media (hover: hover) {
  .hc2-rx a:hover { color: #fff; }
  .hc2-rx a:hover::before { opacity: 1; transform: none; }
  .hc2-rx a:hover > .n, .hc2-rx a:hover > h3 { transform: translateX(8px); }
  .hc2-rx a:hover p { color: #C9C6D1; }
}
@media (min-width: 900px) {
  .hc2-rx a { grid-template-columns: 72px minmax(0, .9fr) minmax(0, 1.1fr) 120px; align-items: center; padding: 28px 24px; }
  .hc2-rx .n { grid-row: auto; }
  .hc2-rx .go { grid-column: auto; justify-self: end; display: block; margin: 0; padding: 0; border-radius: 0; background: none; text-align: right; font-size: inherit; font-weight: 700; color: #C4323A; }
  .hc2-rx .go .m { display: none; }
  .hc2-rx a:hover .go { color: #FF8A8E; }
  .hc2-rx .go span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
  .hc2-rx a:hover .go span { translate: 5px 0; }
}

/* Heartbeat journey */
.hc2-ecg-wrap { position: relative; margin-top: 8px; }
.hc2-ecg { display: block; width: 100%; height: auto; overflow: visible; }
.hc2-ecg .grid line { stroke: rgba(255,255,255,.05); }
.hc2-ecg .base { fill: none; stroke: rgba(255,255,255,.12); stroke-width: 2; }
.hc2-ecg .beat { fill: none; stroke: #EC565D; stroke-width: 3.5; stroke-linejoin: round; stroke-linecap: round; filter: drop-shadow(0 0 8px rgba(236,86,93,.6)); }
.hc2-ecg .mk { fill: #0E0E10; stroke: #EC565D; stroke-width: 3; }
.hc2-ecg .mk.last { fill: #EC565D; stroke: #fff; }
.hc2-stages { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 24px; }
.hc2-stage { padding: 24px; border-radius: 20px; background: #17171B; border: 1px solid #2A2A30; display: flex; flex-direction: column; gap: 8px; }
.hc2-stage .n { font-size: 13px; font-weight: 800; letter-spacing: .1em; color: #FF8A8E; }
.hc2-stage h3 { margin: 0; font-size: clamp(24px, 2.2vw, 30px); font-weight: 900; letter-spacing: -.03em; }
.hc2-stage p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #C9C6D1; }
.hc2-stage b { margin-top: auto; padding-top: 10px; font-size: 13px; color: #fff; border-top: 1px solid #2A2A30; }
.hc2-stage:last-child { background: #D03C44; border-color: #D03C44; }
.hc2-stage:last-child .n, .hc2-stage:last-child p { color: #FFE3E4; }
.hc2-stage:last-child b { border-color: rgba(255,255,255,.3); }
@media (min-width: 641px) { .hc2-stages { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1001px) { .hc2-stages { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; } }
@media (max-width: 640px) { .hc2-ecg-wrap { display: none; } }

/* Case: photo with vital readouts */
.hc2-case { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.hc2-photo { position: relative; margin: 0; }
.hc2-photo .img { border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 5; }
.hc2-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hc2-vitals { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
.hc2-vital { padding: 16px 18px; border-radius: 18px; background: #fff; box-shadow: 0 24px 48px -28px rgba(14,14,16,.45); }
.hc2-vital b { display: block; font-size: clamp(30px, 3.2vw, 44px); line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #C4323A; }
.hc2-vital > span { display: block; margin-top: 6px; font-size: 13.5px; line-height: 1.35; color: #5A5664; }
.hc2-vital svg { display: block; width: 100%; height: 22px; margin-top: 8px; }
.hc2-vital path { fill: none; stroke: #EC565D; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
@media (min-width: 1001px) {
  .hc2-case { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 72px; }
  .hc2-photo { padding: 0 40px 0 0; }
  .hc2-vitals { position: absolute; inset: auto -12px 28px auto; width: 78%; margin: 0; }
}

/* Course of treatment (approach) */
.hc2-course { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; margin-top: 8px; }
.hc2-course li { position: relative; list-style: none; padding-left: 44px; }
.hc2-course li::before { content: ""; position: absolute; left: 0; top: 2px; width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 4px solid #EC565D; box-sizing: border-box; }
.hc2-course .s { font-size: 13px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: #C4323A; }
.hc2-course h3 { margin: 8px 0 6px; font-size: 24px; font-weight: 900; letter-spacing: -.02em; }
.hc2-course p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.hc2-line { display: none; }
@media (min-width: 1001px) {
  .hc2-course { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; padding: 0; }
  .hc2-course li { padding: 44px 0 0; }
  .hc2-line { display: block; position: absolute; left: 12px; right: 0; top: 13px; height: 2px; background: #EC565D; transform-origin: left; }
}

/* Patient profiles */
.hc2-pp { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.hc2-pp article { display: flex; flex-direction: column; gap: 12px; padding: 30px; border-radius: 24px; background: #fff; }
.hc2-pp .ic { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: #0E0E10; color: #fff; }
.hc2-pp .ic svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.hc2-pp h3 { margin: 0; font-size: 26px; line-height: 1.1; font-weight: 900; letter-spacing: -.02em; }
.hc2-pp p.b { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.hc2-msg { position: relative; align-self: flex-start; max-width: 92%; margin: 6px 0 6px; padding: 14px 18px; border-radius: 20px 20px 20px 6px; background: #0E0E10; color: #fff;
  font-size: 17px; font-weight: 700; line-height: 1.35; }
.hc2-msg small { display: block; margin-top: 6px; font-size: 11.5px; font-weight: 600; color: #8F8C99; }
.hc2-pp .v2-plats { margin-top: auto; padding-top: 6px; }
@media (min-width: 1001px) { .hc2-pp { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Results monitor */
.hc2-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.hc2-mon { margin: 0; border-radius: 26px; padding: 26px; background: #17171B; border: 1px solid #2A2A30;
  background-image: linear-gradient(rgba(236,86,93,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(236,86,93,.05) 1px, transparent 1px); background-size: 24px 24px; }
.hc2-mon .ix-chart { --ix-dot-fill: #17171B; }
.hc2-res .gm-lift-card { background: #17171B; border: 1px solid #2A2A30; }
@media (min-width: 1001px) { .hc2-res { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } .hc2-mon { padding: 32px; } }
`;

const ECG_W = 1200;
/** One flat line with four heartbeats; returns the path and the four peak points. */
function ecg() {
  const base = 110;
  const xs = [150, 450, 750, 1050];
  let d = `M0 ${base}`;
  xs.forEach((x, i) => {
    const h = 54 + i * 10; // beats get stronger along the journey
    d += ` L${x - 46} ${base} L${x - 34} ${base - 10} L${x - 24} ${base} L${x - 12} ${base} L${x - 4} ${base + 18} L${x + 6} ${base - h} L${x + 16} ${base + 26} L${x + 26} ${base} L${x + 44} ${base} L${x + 58} ${base - 14} L${x + 72} ${base}`;
  });
  d += ` L${ECG_W} ${base}`;
  return { d, peaks: xs.map((x, i) => ({ x: x + 6, y: base - (54 + i * 10) })) };
}

export default function Healthcare({ data: d }: { data: D }) {
  const scope = useScope();
  const { d: path, peaks } = ecg();

  useV2Motion(scope, (once) => {
    // Heartbeat line draws across, each stage marker pops as the line reaches it.
    const tl = gsap.timeline({ scrollTrigger: once(".hc2-ecg", "top 80%") });
    tl.fromTo(".hc2-ecg .beat", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: "power1.inOut" })
      .from(".hc2-ecg .mk", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.6)", stagger: 0.55 }, 0.35)
      .from(".hc2-stage", { y: 30, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.55, clearProps: "transform,opacity" }, 0.3);
    gsap.from(".hc2-photo .img", { clipPath: "inset(18% 0 0 0 round 28px)", duration: 1.5, ease: EASE, scrollTrigger: once(".hc2-photo") });
    gsap.from(".hc2-photo img", { scale: 1.12, duration: 2, ease: EASE, scrollTrigger: once(".hc2-photo") });
    gsap.fromTo(".hc2-vital path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out", stagger: 0.15, delay: 0.4, scrollTrigger: once(".hc2-vitals") });
    gsap.from(".hc2-line", { scaleX: 0, duration: 1.8, ease: "power2.out", scrollTrigger: once(".hc2-course") });
    gsap.from(".hc2-msg", { scale: 0.7, opacity: 0, transformOrigin: "0% 100%", duration: 0.7, ease: "back.out(2)", stagger: 0.2, delay: 0.4, scrollTrigger: once(".hc2-pp") });
    const res = gsap.timeline({ scrollTrigger: once(".hc2-res", "top 78%") });
    res.from(".hc2-mon", { y: 60, opacity: 0, duration: 1, ease: EASE }).from(".hc2-res .v2-bar", { scaleX: 0, duration: 1.4, ease: "power3.out", stagger: 0.3 }, 0.8);
    addChartFlow(scope.current?.querySelector<SVGSVGElement>(".hc2-mon .ix-chart") ?? null, res);
  });

  const snap = d.hero.snap;
  return (
    <Shell scope={scope} css={CSS} cls="hc2">
      <ServiceHero
        data={d.hero}
        aside={
          <aside className="v2-glass" aria-label={snap.title}>
            <div className="v2-glass-top">
              <b>{snap.title}</b>
              <span className="v2-pill">
                <i className="v2-live v2-loop" aria-hidden="true" /> Diary filling
              </span>
            </div>
            <div className="hc2-diary v2-loop" aria-hidden="true">
              {DAYS.map((x) => (
                <span key={x} className="d">
                  {x}
                </span>
              ))}
              {Array.from({ length: ROWS * 5 }, (_, i) => {
                const k = FILL.indexOf(i);
                return <i key={i} className={`hc2-slot${k >= 0 ? " f" : ""}`} style={k >= 0 ? ({ ["--t" as string]: `${0.6 + k * 0.22}s` } as CSSProperties) : undefined} />;
              })}
            </div>
            <p className="hc2-meter">
              <span>{snap.tag}</span>
              <b>
                {FILL.length} / {ROWS * 5} slots booked
              </b>
            </p>
            <div className="hc2-hk">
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

      {/* Challenge: symptoms */}
      <section className="gm-sec" aria-labelledby="hc2-p">
        <div className="gm-wrap">
          <Head id="hc2-p" eyebrow={d.challenge.eyebrow} title={d.challenge.title} lead={d.challenge.lead} />
          <div className="hc2-sym" data-rise="36">
            {d.challenge.items.map((p, i) => (
              <article key={p.title} className="sl">
                <div className="top">
                  <span className="v2-k">Symptom {pad(i)}</span>
                  <i className="dot v2-loop" aria-hidden="true" />
                </div>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services: the treatment plan */}
      <section className="gm-band" aria-labelledby="hc2-w">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="hc2-w" eyebrow={d.services.eyebrow} title={d.services.title} lead={d.services.lead} />
            <ol className="hc2-rx" data-rise="24">
              {d.services.items.map((s, i) => (
                <li key={s.title}>
                  <a href={s.href} className={s.dark ? "dark" : undefined}>
                    <span className="n">Rx {pad(i)}</span>
                    <h3 className="display">
                      {s.title}
                      <span className="t">{s.tag}</span>
                    </h3>
                    <p>{s.body}</p>
                    <span className="go">
                      {d.services.more}
                      <span className="m">&nbsp;more</span> <span aria-hidden="true">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Journey: heartbeat */}
      <section className="gm-sec dark" aria-labelledby="hc2-j">
        <div className="gm-wrap">
          <Head id="hc2-j" light eyebrow={d.journey.eyebrow} title={d.journey.title} lead={d.journey.lead} />
          <div className="hc2-ecg-wrap" aria-hidden="true">
            <svg className="hc2-ecg" viewBox={`0 0 ${ECG_W} 200`}>
              <defs>
                <radialGradient id="hc2-glow">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset=".35" stopColor="#FF8A8E" stopOpacity=".9" />
                  <stop offset="1" stopColor="#EC565D" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g className="grid">
                {Array.from({ length: 9 }, (_, i) => (
                  <line key={i} x1="0" x2={ECG_W} y1={i * 25} y2={i * 25} />
                ))}
              </g>
              <path className="base" d={`M0 110 L${ECG_W} 110`} />
              <path id="hc2-path" className="beat" pathLength={1} d={path} />
              {peaks.map((p, i) => (
                <circle key={i} className={`mk${i === 3 ? " last" : ""}`} cx={p.x} cy={p.y} r={i === 3 ? 9 : 7} />
              ))}
              <circle r="12" fill="url(#hc2-glow)" className="v2-loop">
                <animateMotion dur="4.5s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#hc2-path" />
                </animateMotion>
              </circle>
            </svg>
          </div>
          <div className="hc2-stages" aria-label={d.journey.label}>
            {d.journey.stages.map((s, i) => (
              <div key={s.title} className="hc2-stage sl sl-dark">
                <span className="n">{pad(i)}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
                <b>{s.kpi}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study: photo with vitals */}
      <section className="gm-sec grey" id="case" aria-labelledby="hc2-c">
        <div className="gm-wrap hc2-case">
          <figure className="hc2-photo">
            <div className="img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.caseStudy.image} alt={d.caseStudy.imageAlt} loading="lazy" />
            </div>
            <div className="hc2-vitals">
              {ok(d.caseStudy.kpis).map((k, i) => (
                <div key={k.k} className="hc2-vital">
                  <b>
                    <Count text={k.v} />
                  </b>
                  <span>{k.k}</span>
                  <svg viewBox="0 0 120 22" aria-hidden="true">
                    <path pathLength={1} d={["M0 16 L30 15 L50 12 L70 13 L90 6 L120 3", "M0 18 L25 17 L45 14 L60 15 L85 8 L120 4", "M0 12 L20 14 L40 9 L60 10 L80 6 L120 5", "M0 4 L30 6 L50 10 L70 9 L95 15 L120 18"][i % 4]} />
                  </svg>
                </div>
              ))}
            </div>
          </figure>
          <div>
            <p className="gm-eyebrow">{d.caseStudy.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="hc2-c">
                <Title parts={d.caseStudy.title} red="red" />
              </span>
            </BlurReveal>
            <p className="gm-lead" style={{ marginTop: 20 }}>
              {d.caseStudy.lead}
            </p>
            <Facts d={d.caseStudy} light />
          </div>
        </div>
      </section>

      {/* Approach: course of treatment */}
      <section className="gm-sec" aria-labelledby="hc2-a">
        <div className="gm-wrap">
          <div className="gm-head">
            <div>
              <p className="gm-eyebrow">{d.approach.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 small display">
                <span id="hc2-a">{d.approach.title}</span>
              </BlurReveal>
            </div>
            <p className="gm-lead">{d.approach.lead}</p>
          </div>
          <div style={{ position: "relative" }}>
          <span className="hc2-line" aria-hidden="true" />
          <ol className="hc2-course" style={{ margin: 0 }} data-rise="24">
            {d.approach.steps.map((s) => (
              <li key={s.title}>
                <span className="s">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Segments: patient profiles */}
      <section className="gm-sec grey" aria-labelledby="hc2-s">
        <div className="gm-wrap">
          <Head id="hc2-s" eyebrow={d.segments.eyebrow} title={d.segments.title} lead={d.segments.lead} />
          <div className="hc2-pp" data-rise="40">
            {d.segments.items.map((s) => (
              <article key={s.title} className="sl">
                <span className="ic" aria-hidden="true">
                  <SegIcon icon={s.icon} />
                </span>
                <p className="v2-k" style={{ margin: "8px 0 0" }}>
                  {s.label}
                </p>
                <h3 className="display">{s.title}</h3>
                <p className="b">{s.body}</p>
                <p className="hc2-msg">
                  {s.says}
                  <small>Patient, searching</small>
                </p>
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

      {/* Results on a monitor */}
      <section className="gm-sec dark" aria-labelledby="hc2-r">
        <div className="gm-wrap">
          <Head id="hc2-r" light eyebrow={d.results.eyebrow} title={d.results.title} lead={d.results.lead} />
          <div className="hc2-res">
            <figure className="hc2-mon">
              <div className="v2-glass-top">
                <b>{d.results.chart.title}</b>
                <span className="v2-pill">
                  <i className="v2-live v2-loop" aria-hidden="true" /> Monitoring
                </span>
              </div>
              <LineChart c={d.results.chart} id="hc2-chart" />
            </figure>
            <Lifts d={d.results.lifts} />
          </div>
          <Quote q={d.results.quote} />
          <div className="v2-dark">
            <Extra e={d.results.extra} />
          </div>
        </div>
      </section>

      <Why d={d.why} />
      {/* <Tools d={d.tools} />  (the plain grid, same as Law Firms, before 1 Dec) */}
      <Tools d={d.tools} variant="chart" />
      <Models d={d.models} />
    </Shell>
  );
}
