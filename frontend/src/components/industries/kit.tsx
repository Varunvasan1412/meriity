"use client";
import type { ReactNode } from "react";
import { gsap, ScrollTrigger, EASE } from "@/lib/gsap";
import type { IndustryChart, Kpi } from "@/content/industries/types";

/**
 * Shared pieces for the industry pages. Each industry has its own page design (components/industries/*Page.tsx);
 * these are only the building blocks they share: number formatting and count-ups, the month-by-month line chart
 * with its "flow" animation, a column chart, and the segment icons. Every class here starts with "ix-".
 */

/** "−44%", "$1,380", "4.9★", "2.1×" → prefix, number, suffix (decimals and thousands commas remembered). */
export const parseNum = (text: string) => {
  const m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  return { pre: m[1], n: Number(raw.replace(/,/g, "")), dec: (raw.split(".")[1] || "").length, comma: raw.includes(","), post: m[3] };
};
export const fmtNum = (n: number, dec: number, comma: boolean) =>
  comma ? n.toLocaleString("en-AU", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : n.toFixed(dec);

/** A figure whose number counts up when it comes into view (see countUps). */
export const Count = ({ text }: { text: string }) => {
  const p = parseNum(text);
  if (!p) return <>{text}</>;
  return (
    <>
      {p.pre}
      <span className="ix-count" data-value={p.n} data-dec={p.dec} data-comma={p.comma ? "1" : ""}>
        {fmtNum(p.n, p.dec, p.comma)}
      </span>
      {p.post}
    </>
  );
};

/** ["Plain part", "Red part"] titles. */
export const Title = ({ parts, red = "ix-red" }: { parts: string[]; red?: string }) => (
  <>
    {parts[0]}
    {parts[1] ? (
      <>
        {" "}
        <span className={red}>{parts[1]}</span>
      </>
    ) : null}
  </>
);
export const pad = (i: number) => String(i + 1).padStart(2, "0");

/** Placeholder figures: shown as in the HTML until confirmed (agreed 27 Nov). Set false to hide every `tbc` figure. */
export const SHOW_TBC = true;
export const ok = <T extends { tbc?: boolean }>(list: T[]) => list.filter((x) => SHOW_TBC || !x.tbc);
export type { Kpi };

/** Starts every .ix-count inside root counting up when it scrolls into view. Call inside a GSAP matchMedia block. */
export function countUps(root: Element, delayIn?: (el: HTMLElement) => number) {
  gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ix-count")).forEach((el) => {
    const end = Number(el.dataset.value || 0);
    const dec = Number(el.dataset.dec || 0);
    const comma = !!el.dataset.comma;
    const final = el.textContent;
    const o = { v: 0 };
    el.textContent = fmtNum(0, dec, comma);
    gsap.to(o, {
      v: end,
      duration: 1.5,
      ease: "power3.out",
      delay: delayIn ? delayIn(el) : 0,
      scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" },
      onUpdate: () => {
        el.textContent = o.v === end ? final : fmtNum(o.v, dec, comma);
      },
    });
  });
  return () =>
    gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".ix-count")).forEach((el) => {
      el.textContent = fmtNum(Number(el.dataset.value || 0), Number(el.dataset.dec || 0), !!el.dataset.comma);
    });
}

/** Segment icon: the HTML's own SVG markup for each segment. */
export const SegIcon = ({ icon, className }: { icon: string; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
);

/** Month-by-month line chart, drawn from the HTML's SVG geometry (rising or falling). Styled by the page via `className`. */
export function LineChart({ c, className = "", id }: { c: IndustryChart; className?: string; id: string }) {
  const pts = c.points;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const last = pts[pts.length - 1];
  const p1 = parseNum(c.v1.t);
  const p2 = parseNum(c.v2.t);
  return (
    <svg className={`ix-chart ${className}`} viewBox="0 0 600 260" role="img" aria-label={c.label}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset=".35" stopColor="#FF8A8E" stopOpacity=".9" />
          <stop offset="1" stopColor="#EC565D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="grid">
        {c.grid.map((y) => (
          <line key={y} x1="40" y1={y} x2="580" y2={y} />
        ))}
      </g>
      <g className="yl">
        {c.yl.map((t) => (
          <text key={t.y} x="30" y={t.y}>
            {t.t}
          </text>
        ))}
      </g>
      <path className="area" d={`${line} L${last.x} 220 L${pts[0].x} 220 Z`} />
      <path className="cline" pathLength={1} d={line} />
      <path className="ix-guide" d={line} />
      <g className="pts">
        {pts.map((p, i) => (
          <circle key={i} className={i === pts.length - 1 ? "last" : undefined} cx={p.x} cy={p.y} r={i === pts.length - 1 ? 8 : 6} />
        ))}
      </g>
      <circle className="ix-tip" r="14" fill={`url(#${id}-glow)`} cx={pts[0].x} cy={pts[0].y} />
      <circle className="ix-flowdot" r="10" fill={`url(#${id}-glow)`} cx={pts[0].x} cy={pts[0].y} />
      <g className="xl">
        {c.months.map((m, i) => (
          <text key={i} x={m.x} y="248">
            {m.t}
          </text>
        ))}
      </g>
      <text className="v1" x={c.v1.x} y={c.v1.y}>
        {c.v1.t}
      </text>
      <text className="v2" x={c.v2.x} y={c.v2.y}>
        {p1 && p2 ? (
          <>
            {p2.pre}
            <tspan className="ix-vcount" data-from={p1.n} data-value={p2.n} data-dec={p2.dec} data-comma={p2.comma ? "1" : ""}>
              {fmtNum(p2.n, p2.dec, p2.comma)}
            </tspan>
            {p2.post}
          </>
        ) : (
          c.v2.t
        )}
      </text>
    </svg>
  );
}

/** Base look of the line chart; pages recolour it through these custom properties. */
export const CHART_CSS = `
.ix-chart { width: 100%; height: auto; display: block; overflow: visible; }
.ix-chart .grid line { stroke: var(--ix-grid, #2A2A30); stroke-width: 1; }
.ix-chart text { font-family: Inter, system-ui, sans-serif; font-size: 13px; fill: var(--ix-axis, #8F8C99); }
.ix-chart .yl text { text-anchor: end; }
.ix-chart .xl text { text-anchor: middle; }
.ix-chart .area { fill: var(--ix-area, rgba(236,86,93,.12)); }
.ix-chart .cline { fill: none; stroke: var(--ix-line, #EC565D); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
.ix-chart .pts circle { fill: var(--ix-dot-fill, #0E0E10); stroke: var(--ix-line, #EC565D); stroke-width: 3; }
.ix-chart .pts .last { fill: var(--ix-line, #EC565D); stroke: var(--ix-dot-ring, #fff); }
.ix-chart .v1, .ix-chart .v2 { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; fill: var(--ix-v1, #fff); }
.ix-chart .v2 { fill: var(--ix-v2, #FF8A8E); text-anchor: end; }
.ix-chart .ix-guide { fill: none; stroke: none; }
.ix-chart .ix-tip, .ix-chart .ix-flowdot { opacity: 0; pointer-events: none; }
`;

/**
 * The chart's flow, added to a page timeline `tl` at `start`: a bright tip leads the line month by month, each
 * month's point pops and its label appears as the tip reaches it, the area fills and the end figure counts with
 * it. Afterwards a soft light keeps flowing along the line (paused while the chart is off screen).
 */
export function addChartFlow(chart: SVGSVGElement | null, tl: gsap.core.Timeline, start = 0.7, draw = 2.4) {
  if (!chart) return;
  const guide = chart.querySelector<SVGPathElement>(".ix-guide");
  const tip = chart.querySelector<SVGCircleElement>(".ix-tip");
  const flow = chart.querySelector<SVGCircleElement>(".ix-flowdot");
  if (!guide || !tip || !flow) return;
  const dots = gsap.utils.toArray<SVGCircleElement>(chart.querySelectorAll(".pts circle"));
  const months = gsap.utils.toArray<SVGTextElement>(chart.querySelectorAll(".xl text"));
  const v2 = chart.querySelector<SVGTSpanElement>(".ix-vcount");
  const total = guide.getTotalLength();
  const place = (el: SVGCircleElement, t: number) => {
    const p = guide.getPointAtLength(total * t);
    el.setAttribute("cx", p.x.toFixed(1));
    el.setAttribute("cy", p.y.toFixed(1));
  };
  const at = dots.map((d) => {
    const cx = Number(d.getAttribute("cx"));
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 18; k++) {
      const m = (lo + hi) / 2;
      if (guide.getPointAtLength(total * m).x < cx) lo = m;
      else hi = m;
    }
    return hi;
  });
  gsap.set(dots, { scale: 0, transformOrigin: "50% 50%" });
  gsap.set(months, { opacity: 0, y: 6 });
  gsap.set(chart.querySelectorAll(".area, .v1, .v2"), { opacity: 0 });
  const from = Number(v2?.dataset.from || 0);
  const end = Number(v2?.dataset.value || 0);
  const dec = Number(v2?.dataset.dec || 0);
  const comma = !!v2?.dataset.comma;
  const prog = { t: 0 };
  tl.fromTo(chart.querySelector(".cline"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: draw, ease: "none" }, start)
    .set(tip, { opacity: 1 }, start)
    .to(
      prog,
      {
        t: 1,
        duration: draw,
        ease: "none",
        onUpdate: () => {
          place(tip, prog.t);
          if (v2) v2.textContent = fmtNum(from + (end - from) * prog.t, dec, comma);
        },
      },
      start,
    )
    .to(chart.querySelector(".v1"), { opacity: 1, duration: 0.5 }, start)
    .to(chart.querySelector(".v2"), { opacity: 1, duration: 0.5 }, start + 0.2)
    .to(chart.querySelector(".area"), { opacity: 1, duration: 1.2, ease: "power1.out" }, start + 0.6)
    .to(tip, { opacity: 0, duration: 0.4 }, start + draw);
  at.forEach((t, i) => {
    tl.to(dots[i], { scale: 1, duration: 0.5, ease: "back.out(2.6)" }, start + draw * t - 0.05);
    if (months[i]) tl.to(months[i], { opacity: 1, y: 0, duration: 0.45, ease: EASE }, start + draw * t);
  });
  const fp = { t: 0 };
  const loop = gsap
    .timeline({ paused: true, repeat: -1, repeatDelay: 0.8 })
    .set(flow, { opacity: 0 })
    .to(flow, { opacity: 1, duration: 0.3 }, 0)
    .to(fp, { t: 1, duration: 2.8, ease: "power1.inOut", onUpdate: () => place(flow, fp.t) }, 0)
    .to(flow, { opacity: 0, duration: 0.4 }, 2.4)
    .to(chart.querySelector(".pts .last"), { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" }, 2.7);
  tl.call(() => {
    loop.play();
  });
  ScrollTrigger.create({
    trigger: chart,
    start: "top bottom",
    end: "bottom top",
    onToggle: (st) => (st.isActive && tl.progress() === 1 ? loop.play() : loop.pause()),
  });
}

/** Column version of the same data (Accounting): one bar per month up to that month's point. */
export function ColumnChart({ c, className = "" }: { c: IndustryChart; className?: string }) {
  const p1 = parseNum(c.v1.t);
  const p2 = parseNum(c.v2.t);
  const n = c.points.length;
  return (
    <svg className={`ix-cols ${className}`} viewBox="0 0 600 260" role="img" aria-label={c.label}>
      <g className="grid">
        {c.grid.map((y) => (
          <line key={y} x1="40" y1={y} x2="580" y2={y} />
        ))}
      </g>
      <g className="yl">
        {c.yl.map((t) => (
          <text key={t.y} x="30" y={t.y}>
            {t.t}
          </text>
        ))}
      </g>
      <g className="bars">
        {c.points.map((p, i) => (
          <rect key={i} className={i === n - 1 ? "last" : undefined} x={p.x - 26} y={p.y} width="52" height={220 - p.y} rx="6" />
        ))}
      </g>
      <g className="xl">
        {c.months.map((m, i) => (
          <text key={i} x={m.x} y="248">
            {m.t}
          </text>
        ))}
      </g>
      <text className="v2" x={c.points[n - 1].x} y={c.points[n - 1].y - 12}>
        {p1 && p2 ? (
          <>
            {p2.pre}
            <tspan className="ix-vcount" data-from={p1.n} data-value={p2.n} data-dec={p2.dec} data-comma={p2.comma ? "1" : ""}>
              {fmtNum(p2.n, p2.dec, p2.comma)}
            </tspan>
            {p2.post}
          </>
        ) : (
          c.v2.t
        )}
      </text>
    </svg>
  );
}

/** Column chart motion: bars grow from the baseline one month after another while the last figure counts. */
export function addColumnFlow(chart: SVGSVGElement | null, tl: gsap.core.Timeline, start = 0.4) {
  if (!chart) return;
  const bars = chart.querySelectorAll(".bars rect");
  const v2 = chart.querySelector<SVGTSpanElement>(".ix-vcount");
  tl.from(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: 0.16 }, start).from(
    chart.querySelectorAll(".xl text"),
    { opacity: 0, y: 6, duration: 0.4, stagger: 0.16 },
    start + 0.2,
  );
  if (v2) {
    const from = Number(v2.dataset.from || 0);
    const end = Number(v2.dataset.value || 0);
    const dec = Number(v2.dataset.dec || 0);
    const comma = !!v2.dataset.comma;
    const o = { v: from };
    tl.from(chart.querySelector(".v2"), { opacity: 0, duration: 0.4 }, start + 0.2).to(
      o,
      { v: end, duration: 0.16 * bars.length + 0.6, ease: "power1.out", onUpdate: () => (v2.textContent = fmtNum(o.v, dec, comma)) },
      start,
    );
  }
}

export const COLS_CSS = `
.ix-cols { width: 100%; height: auto; display: block; overflow: visible; }
.ix-cols .grid line { stroke: var(--ix-grid, #DAD6CC); stroke-width: 1; stroke-dasharray: 3 5; }
.ix-cols text { font-family: Inter, system-ui, sans-serif; font-size: 13px; fill: var(--ix-axis, #6B6676); }
.ix-cols .yl text { text-anchor: end; }
.ix-cols .xl text { text-anchor: middle; }
.ix-cols .bars rect { fill: var(--ix-bar, #C9D3E3); }
.ix-cols .bars rect.last { fill: var(--ix-bar-last, #EC565D); }
.ix-cols .v2 { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; fill: var(--ix-v2, #C4323A); text-anchor: middle; }
`;

/** Small helper: a wrapper that only renders when there's content. */
export const When = ({ on, children }: { on: unknown; children: ReactNode }) => (on ? <>{children}</> : null);
