"use client";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { mibikeAustralia, CaseStudy } from "@/content/caseStudies";
import { CS_CSS, CaseHero, heroIn, About, Challenge, Scoreboard, scoreIn, Outcomes, NextCase, Head } from "./shared";

/**
 * MIBIKE AUSTRALIA (28 Nov): "Three riders".
 * Its own page instead of a jump to the e-commerce industry page. Signature sections: the four-stage route
 * (Diagnose → Design → Build → Scale) as a track that draws itself, the three rider segments each with the line they
 * were sold on, and the cost-per-click line falling from $1.92 to $1.08 beside the before/after scoreboard.
 * The results are still "to be confirmed" in the client's HTML, so they carry a "Results being finalised" note until
 * `resultsFinal` is set in content/caseStudies.ts.
 */
const CSS = `
/* ROUTE: four stages on a track */
.mb-route { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
.mb-route-w { position: relative; }
.mb-route-w .trk { display: none; }
.mb-route li { position: relative; padding: 0 0 30px 44px; }
.mb-route li::before { content: ""; position: absolute; left: 11px; top: 26px; bottom: 0; width: 2px; background: #E4E2E8; }
.mb-route li:last-child::before { display: none; }
.mb-route .dot { position: absolute; left: 0; top: 2px; width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 5px solid #EC565D; }
.mb-route .tag { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.mb-route h3 { margin: 8px 0 8px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.03em; }
.mb-route p { margin: 0; max-width: 34ch; font-size: 16px; line-height: 1.55; color: #5A5664; }
@media (min-width: 1001px) {
  .mb-route { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; padding-top: 44px; }
  .mb-route-w .trk { display: block; position: absolute; left: 0; right: 0; top: 11px; height: 3px; border-radius: 2px; background: #E4E2E8; overflow: hidden; }
  .mb-route-w .trk i { position: absolute; inset: 0; background: #EC565D; transform-origin: left; }
  .mb-route li { padding: 0; }
  .mb-route li::before { display: none; }
  .mb-route .dot { top: -44px; }
}

/* RIDERS: three segments */
.mb-riders { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.mb-rider { display: flex; flex-direction: column; gap: 14px; padding: 30px 28px 28px; border-radius: 24px; background: #fff; border: 1px solid #E6E4EA; }
.mb-rider .ic { display: grid; place-items: center; width: 58px; height: 58px; border-radius: 50%; background: #14305E; color: #fff; }
.mb-rider .ic svg { width: 26px; height: 26px; }
.mb-rider .lb { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.mb-rider h3 { margin: 0; font-size: clamp(24px, 2.2vw, 30px); line-height: 1.08; font-weight: 900; letter-spacing: -.03em; }
.mb-rider > p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.mb-says { position: relative; margin: 6px 0 0; padding: 20px 20px 20px 48px; border-radius: 16px; background: #F2F2F3; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 19px; line-height: 1.3; font-weight: 800; letter-spacing: -.02em; color: #111; }
.mb-says::before { content: "\\201C"; position: absolute; left: 16px; top: 8px; font-size: 52px; line-height: 1; color: #EC565D; }
.mb-ch { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; padding-top: 6px; }
.mb-ch span { padding: 6px 12px; border-radius: 999px; border: 1px solid #E4E2E8; font-size: 13px; font-weight: 700; color: #3A3641; }
@media (min-width: 1001px) { .mb-riders { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; } .mb-rider { padding: 36px 32px 32px; } }

/* RESULTS */
.mb-note { display: inline-flex; align-items: center; gap: 10px; margin: -24px 0 36px; padding: 8px 14px; border-radius: 999px; background: rgba(232,161,58,.12); border: 1px solid rgba(232,161,58,.45);
  font-size: 13.5px; font-weight: 700; color: #F3C27A; }
.mb-note::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #E8A13A; }
.mb-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: start; }
.mb-chart { margin: 0; padding: 24px 22px 18px; border-radius: 24px; background: #17171B; border: 1px solid #2A2A30; }
.mb-chart figcaption { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 12px; font-size: 14px; color: #9E9AAA; }
.mb-chart figcaption b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; color: #fff; }
.mb-chart svg { display: block; width: 100%; height: auto; overflow: visible; }
.mb-chart .gl { stroke: #2A2A30; stroke-width: 1; }
.mb-chart .yl, .mb-chart .xl { fill: #8F8C99; font-size: 12px; font-family: inherit; }
.mb-chart .area { fill: url(#mb-fade); }
.mb-chart .ln { fill: none; stroke: #EC565D; stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
.mb-chart .pt { fill: #17171B; stroke: #EC565D; stroke-width: 3; }
.mb-chart .vt { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; font-size: 20px; fill: #fff; }
.mb-chart .vt.end { fill: #FF8A8E; }
@media (min-width: 1001px) { .mb-res { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; } .mb-chart { padding: 28px 28px 20px; } }
`;

export default function MiBike({ c, next }: { c: typeof mibikeAustralia; next: CaseStudy }) {
  const scope = useScope();

  // Cost-per-click chart geometry ($2.00 at the top, $1.00 at the bottom).
  const W = 600;
  const H = 240;
  const top = 30;
  const bot = 200;
  const left = 56;
  const right = 580;
  const y = (v: number) => top + ((2 - v) / 1) * (bot - top);
  const x = (i: number) => left + (i * (right - left)) / (c.chart.values.length - 1);
  const pts = c.chart.values.map((v, i) => [x(i), y(v)] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ");
  const area = `${line} L${right} ${bot} L${left} ${bot} Z`;

  useV2Motion(scope, (once) => {
    heroIn();
    scoreIn(once);
    // Route: the track runs across, each stage's dot lands on it in turn and its copy rises.
    const r = gsap.timeline({ scrollTrigger: once(".mb-route", "top 80%") });
    r.from(".mb-route-w .trk i", { scaleX: 0, duration: 1.6, ease: "power2.inOut" })
      .from(".mb-route .dot", { scale: 0, duration: 0.6, ease: "back.out(2.4)", stagger: 0.32, clearProps: "transform" }, 0.1)
      .from(".mb-route li > :not(.dot)", { y: 22, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity" }, 0.25);
    // Riders: cards rise, icons spin in, then each rider's line types itself out of a coral wipe.
    const s = gsap.timeline({ scrollTrigger: once(".mb-riders", "top 80%") });
    s.from(".mb-rider", { y: 60, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.14, clearProps: "transform,opacity" })
      .from(".mb-rider .ic", { scale: 0.4, rotate: -40, duration: 0.9, ease: "back.out(2)", stagger: 0.14, clearProps: "transform" }, 0.2)
      .fromTo(".mb-says", { clipPath: "inset(0% 100% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1, ease: "power3.inOut", stagger: 0.14, clearProps: "clipPath" }, 0.55);
    // Chart: the line draws down month by month, the area fades in under it, the points land as it reaches them.
    const len = (document.querySelector(".mb-chart .ln") as SVGPathElement | null)?.getTotalLength() ?? 900;
    const ch = gsap.timeline({ scrollTrigger: once(".mb-chart", "top 80%") });
    ch.fromTo(".mb-chart .ln", { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" })
      .from(".mb-chart .area", { opacity: 0, duration: 1.4, ease: "power1.out" }, 0.6)
      .from(".mb-chart .pt", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.4)", stagger: 0.36 }, 0.05)
      .from(".mb-chart .vt", { y: 10, opacity: 0, duration: 0.6, ease: EASE, stagger: 1.6 }, 0.2);
  });

  return (
    <Shell scope={scope} css={CS_CSS + CSS} cls="cs mb">
      <CaseHero c={c} />
      <About c={c} />
      <Challenge c={c} />

      {/* HOW WE DID IT: the four-stage route */}
      <section className="gm-sec" aria-labelledby="mb-ap-title">
        <div className="gm-wrap">
          <Head id="mb-ap-title" eyebrow={c.approach.eyebrow} title={c.approach.title} lead={c.approach.lead} />
          <div className="mb-route-w">
            <span className="trk" aria-hidden="true">
              <i />
            </span>
            <ol className="mb-route">
            {c.approach.steps.map((s) => (
              <li key={s.title}>
                <span className="dot" aria-hidden="true" />
                <span className="tag">{s.tag}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </section>

      {/* THE INSIGHT: three riders */}
      <section className="gm-sec grey" aria-labelledby="mb-sg-title">
        <div className="gm-wrap">
          <Head id="mb-sg-title" eyebrow={c.segments.eyebrow} title={c.segments.title} lead={c.segments.lead} />
          <div className="mb-riders">
            {c.segments.items.map((sg) => (
              <article key={sg.title} className="mb-rider sl">
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: sg.icon }} />
                </span>
                <span className="lb">{sg.label}</span>
                <h3 className="display">{sg.title}</h3>
                <p>{sg.body}</p>
                <p className="mb-says">{sg.says}</p>
                <div className="mb-ch">
                  {sg.channels.map((ch) => (
                    <span key={ch}>{ch}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="gm-sec dark" id="results" aria-labelledby="mb-rs-title">
        <div className="gm-wrap">
          <Head id="mb-rs-title" light eyebrow={c.results.eyebrow} title={c.results.title} lead={c.results.lead} />
          {c.resultsFinal ? null : <p className="mb-note">Results being finalised</p>}
          <div className="mb-res">
            <figure className="mb-chart">
              <figcaption>
                <b>{c.chart.title}</b>
                <span>{c.chart.months.length} months</span>
              </figcaption>
              <svg viewBox={`0 0 ${W} ${H + 20}`} role="img" aria-label={c.chart.label}>
                <defs>
                  <linearGradient id="mb-fade" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#EC565D" stopOpacity=".32" />
                    <stop offset="100%" stopColor="#EC565D" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[2, 1.5, 1].map((v) => (
                  <g key={v}>
                    <line className="gl" x1={left} x2={right} y1={y(v)} y2={y(v)} />
                    <text className="yl" x={left - 10} y={y(v) + 4} textAnchor="end">
                      ${v.toFixed(2)}
                    </text>
                  </g>
                ))}
                <path className="area" d={area} />
                <path className="ln" d={line} />
                {pts.map(([px, py], i) => (
                  <circle key={i} className="pt" cx={px} cy={py} r="6" />
                ))}
                {c.chart.months.map((m, i) => (
                  <text key={m} className="xl" x={x(i)} y={bot + 30} textAnchor="middle">
                    {m}
                  </text>
                ))}
                <text className="vt" x={pts[0][0] + 12} y={pts[0][1] - 14}>
                  {c.chart.from}
                </text>
                <text className="vt end" x={pts[pts.length - 1][0] - 6} y={pts[pts.length - 1][1] - 18} textAnchor="end">
                  {c.chart.to}
                </text>
              </svg>
            </figure>
            <div>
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

      <NextCase next={next} />
    </Shell>
  );
}
