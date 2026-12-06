"use client";
import { useRef, type ReactNode, type RefObject } from "react";
import type { IndustryPageData } from "@/content/industries/types";
import { gsap, useGSAP, EASE, REDUCED, ScrollTrigger } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { SERVICE_CSS } from "@/components/services/serviceStyles";
import { usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { Count, ok, pad, Title, countUps, CHART_CSS, COLS_CSS } from "../kit";

/**
 * Industry pages, version 2 (27 Nov): every industry sits on the site's own design system (the gm-* service
 * styles, dark #0E0E10 / light grey bands, coral accents, display type, blur-reveal headings, cursor spotlight),
 * exactly like Law Firms, but each page has its own concept and signature sections. This file holds what they share:
 * section heads, the Why Meriity / Platforms / Where to start bands, the lift cards, the quote, and one motion hook.
 *
 * Motion convention: any element with `data-rise` has its children rise in (staggered) when it scrolls into view;
 * `.ix-count` numbers count up; anything matching `.v2-loop` pauses while off screen.
 */

export type D = IndustryPageData;
export { Count, ok, pad, Title };

export const BASE_CSS = SERVICE_CSS + PAUSE_OFFSCREEN_CSS + SPOTLIGHT_CSS + CHART_CSS + COLS_CSS + `
.v2 .gm-model:hover { translate: none; }
.v2 .ix-red { color: #EC565D; }
.v2-card { border-radius: 22px; background: #F2F2F3; color: #111; }
.v2-card.dark { background: #0E0E10; color: #fff; }
.v2-k { font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.v2-dark .v2-k, .v2-card.dark .v2-k { color: #FF8A8E; }
.v2-muted { color: #5A5664; }
.v2-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: .06em;
  border: 1px solid rgba(255,255,255,.16); color: #D6D3E0; }
.v2-live { width: 8px; height: 8px; border-radius: 50%; background: #3DD68C; box-shadow: 0 0 0 0 rgba(61,214,140,.6); animation: v2-ping 1.8s infinite; }
@keyframes v2-ping { 0% { box-shadow: 0 0 0 0 rgba(61,214,140,.55); } 80%, 100% { box-shadow: 0 0 0 10px rgba(61,214,140,0); } }
.v2-glass { border-radius: 26px; padding: 22px; color: #fff; background: rgba(14,14,16,.78); border: 1px solid rgba(255,255,255,.16);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
@media (min-width: 641px) { .v2-glass { padding: 28px; } }
.v2-glass-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 18px; }
.v2-glass-top b { font-size: 16px; }
.v2-link { display: inline-block; color: inherit; font-weight: 700; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 5px; transition: color .3s; }
.v2-link:hover { color: #FF8A8E; }
.v2-facts { margin: 24px 0; }
.v2-facts div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 12px 0; border-top: 1px solid rgba(255,255,255,.12); }
.v2-facts dt { font-size: 12.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8F8C99; }
.v2-facts dd { margin: 0; font-size: 16px; }
.v2-facts.light div { border-color: #DEDCE3; }
@media (min-width: 641px) { .v2-facts div { grid-template-columns: 120px minmax(0, 1fr); gap: 16px; } }
.v2-plats { display: flex; flex-wrap: wrap; gap: 8px; }
.v2-plats span { padding: 6px 12px; border-radius: 999px; background: rgba(14,14,16,.06); font-size: 13px; font-weight: 600; }
.v2-dark .v2-plats span, .v2-card.dark .v2-plats span { background: rgba(255,255,255,.08); color: #E8E6EE; }
.v2-quote mark { box-shadow: none; background: linear-gradient(rgba(236,86,93,.75), rgba(236,86,93,.75)) no-repeat 0 100% / 100% .12em; }
.v2-lifts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.v2-lifts .gm-lift-card { height: 100%; justify-content: center; }
.v2-oind { display: flex; flex-wrap: wrap; gap: 12px; }
@media (prefers-reduced-motion: reduce) { .v2 *, .v2 *::before, .v2 *::after { animation: none !important; } }
`;

/** Section heading in the site's style. */
export function Head({ eyebrow, title, lead, light, id }: { eyebrow: string; title: string[]; lead?: string; light?: boolean; id: string }) {
  return (
    <div className="gm-head">
      <div>
        <p className={`gm-eyebrow${light ? " light" : ""}`}>{eyebrow}</p>
        <BlurReveal as="h2" className="gm-h2 display">
          <span id={id}>
            <Title parts={title} red="red" />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="gm-lead">{lead}</p> : null}
    </div>
  );
}

/** The shared motion: rises, count-ups, off-screen pausing, spotlight, plus the page's own timeline (`extra`). */
export function useV2Motion(scope: RefObject<HTMLDivElement | null>, extra?: (once: (t: string | Element, start?: string) => ScrollTrigger.Vars) => void) {
  usePauseOffscreen(scope, ".v2-loop");
  useSpotlight(scope);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const root = scope.current;
        if (!root) return;
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-rise]")).forEach((box) => {
          const y = Number(box.dataset.rise || 36);
          gsap.from(box.children, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(box) });
        });
        const reset = countUps(root, (el) => (el.closest(".sh") ? 0.9 : 0));
        extra?.(once);
        return reset;
      });
      const stop = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(scope.current?.querySelectorAll("img") ?? []));
      return () => {
        stop();
        mm.revert();
      };
    },
    { scope },
  );
}

export function useScope() {
  return useRef<HTMLDivElement>(null);
}

/** Before / with-Meriity bar cards. */
export function Lifts({ d, className = "" }: { d: D["results"]["lifts"]; className?: string }) {
  return (
    <div className={`v2-lifts ${className}`} data-rise="40">
      {ok(d).map((r) => (
        <article key={r.title} className="gm-lift-card">
          <p className="gm-tag">{r.tag}</p>
          <h3 className="display">{r.title}</h3>
          <div className="gm-bar-row">
            <div className="gm-bar-label">
              <span>Before</span>
              <b>
                <Count text={r.before} />
              </b>
            </div>
            <div className="gm-bar">
              <i className="v2-bar" style={{ width: `${r.beforeW}%` }} />
            </div>
          </div>
          <div className="gm-bar-row after">
            <div className="gm-bar-label">
              <span>With Meriity</span>
              <b>
                <Count text={r.after} />
              </b>
            </div>
            <div className="gm-bar">
              <i className="v2-bar" style={{ width: `${r.afterW}%` }} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Quote({ q }: { q: D["results"]["quote"] }) {
  if (!q) return null;
  return (
    <figure className="gm-quote v2-quote" style={{ marginTop: 20 }}>
      <span className="gm-qmark" aria-hidden="true">
        &ldquo;
      </span>
      <blockquote>
        {q.before}
        <mark>{q.highlight}</mark>
        {q.after}
      </blockquote>
      <figcaption>
        <span className="gm-face">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {q.photo ? <img src={q.photo} alt="" loading="lazy" /> : null}
        </span>
        <div>
          <b>{q.name}</b>
          <span>{q.role}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export function Extra({ e }: { e: D["results"]["extra"] }) {
  return e ? (
    <p style={{ margin: "24px 0 0", fontSize: 17 }}>
      <a className="v2-link" href={e.href} target="_blank" rel="noopener noreferrer">
        {e.label} <span aria-hidden="true">↗</span>
      </a>
    </p>
  ) : null;
}

export function Facts({ d, light }: { d: D["caseStudy"]; light?: boolean }) {
  return (
    <>
      <dl className={`v2-facts${light ? " light" : ""}`} data-rise="16">
        {d.facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
      {d.link ? (
        <a className="v2-link" href={d.link.href} target="_blank" rel="noopener noreferrer">
          {d.link.label}
        </a>
      ) : null}
    </>
  );
}

/** I6 Why Meriity (site-wide dark credibility band). */
export function Why({ d }: { d: D["why"] }) {
  return (
    <section className="gm-cred" aria-labelledby="v2-cr-title">
      <div className="gm-wrap gm-cred-grid">
        <div>
          <p className="gm-cred-badge">
            <i aria-hidden="true" />
            {d.badge}
          </p>
          <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
            {d.eyebrow}
          </p>
          <BlurReveal as="h2" className="gm-h2 display">
            <span id="v2-cr-title">
              <Title parts={d.title} red="red" />
            </span>
          </BlurReveal>
          <p className="gm-cred-lead">{d.lead}</p>
        </div>
        <ul className="gm-cred-points" data-rise="24">
          {d.points.map((p, i) => (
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
  );
}

/** I7 Platforms. */
/**
 * I7 Platforms, in a different layout per page so the pages don't repeat each other:
 * "grid" (cards), "rows" (a ruled table: group on the left, tools on the right), "cloud" (dark band, big pills),
 * "cols" (numbered dark columns), "stack" (one long chip strip per group, scrolling sideways in opposite directions).
 */
// export type ToolsVariant = "grid" | "rows" | "cloud" | "cols" | "stack";
// 1 Dec: "chart" (Healthcare: a patient-chart card, one ruled row per group with a cross icon), so Healthcare no longer
// shares the plain "grid" with Law Firms (testers).
export type ToolsVariant = "grid" | "rows" | "cloud" | "cols" | "stack" | "chart";
const TOOLS_CSS = `
.tv-rows { border-top: 2px solid #111; }
.tv-rows > div { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 22px 0; border-bottom: 1px solid #DEDCE3; }
.tv-rows h3 { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.tv-rows .chips { display: flex; flex-wrap: wrap; gap: 8px 24px; }
.tv-rows .chips span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(20px, 1.8vw, 26px); font-weight: 800; letter-spacing: -.02em; }
@media (min-width: 900px) { .tv-rows > div { grid-template-columns: 240px minmax(0, 1fr); align-items: baseline; gap: 40px; } }
.tv-cloud { display: flex; flex-wrap: wrap; gap: 12px; }
.tv-cloud span { display: inline-flex; align-items: baseline; gap: 10px; padding: 14px 22px; border-radius: 999px; border: 1px solid #2A2A30; background: #0E0E10; color: #fff;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(18px, 1.7vw, 24px); font-weight: 800; letter-spacing: -.02em; transition: background-color .4s, border-color .4s; }
.tv-cloud span small { font-family: Inter, system-ui, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #8F8C99; }
.tv-cloud span:hover { background: #D03C44; border-color: #D03C44; }
.tv-cloud span:hover small { color: #FFE3E4; }
.tv-cols { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.tv-cols > div { padding: 26px 24px; border-radius: 22px; background: #0E0E10; color: #fff; }
.tv-cols .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 44px; line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #EC565D; }
.tv-cols h3 { margin: 14px 0 14px; padding-bottom: 14px; border-bottom: 1px solid #2A2A30; font-size: 20px; font-weight: 900; letter-spacing: -.02em; }
.tv-cols ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; font-size: 15.5px; color: #C9C6D1; }
.tv-cols li::before { content: "→ "; color: #FF8A8E; }
@media (min-width: 641px) { .tv-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .tv-cols { grid-template-columns: repeat(var(--n), minmax(0, 1fr)); } }
.tv-stack { display: grid; gap: 14px; }
.tv-line { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-items: center; }
.tv-line h3 { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.tv-belt { overflow: hidden; -webkit-mask: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.tv-belt > div { display: flex; gap: 10px; width: max-content; animation: tv-belt 30s linear infinite; }
.tv-line:nth-child(even) .tv-belt > div { animation-direction: reverse; }
.tv-belt span { padding: 12px 20px; border-radius: 14px; background: #fff; font-size: 16px; font-weight: 700; white-space: nowrap; }
@keyframes tv-belt { to { transform: translateX(-50%); } }
@media (min-width: 900px) { .tv-line { grid-template-columns: 200px minmax(0, 1fr); gap: 24px; } }
/* chart (Healthcare) */
.tv-chart { border-radius: 24px; background: #fff; border: 1px solid #DEDCE3; overflow: hidden; box-shadow: 0 40px 70px -56px rgba(9,49,96,.45); }
.tv-chart-bar { display: flex; align-items: center; gap: 14px; padding: 14px 22px; background: #14305E; color: #FF8A8E; }
.tv-chart-bar i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.28); }
.tv-chart-bar svg { flex: 1; height: 26px; min-width: 0; }
.tv-chart-row { position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 8px 16px; align-items: center; padding: 20px 22px; border-top: 1px solid #EEEDF1; }
.tv-chart-row:first-of-type { border-top: 0; }
.tv-chart-row::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #14305E; transform: translateY(101%); transition: transform .6s cubic-bezier(.16,1,.3,1); }
.tv-chart .ic { grid-row: span 2; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: #FDECEC; color: #D03C44; transition: background-color .4s, color .4s; }
.tv-chart h3 { margin: 0; font-size: 12.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; transition: color .4s; }
.tv-chart .its { display: flex; flex-wrap: wrap; gap: 4px 16px; }
.tv-chart .its span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(17px, 1.5vw, 21px); font-weight: 800; letter-spacing: -.02em; color: #111; transition: color .4s; }
/* phones: items wrap with plain spacing; the "·" separators only on wider screens, where each group fits on one line */
@media (hover: hover) {
  .tv-chart-row:hover::before { transform: none; }
  .tv-chart-row:hover .ic { background: #D03C44; color: #fff; }
  .tv-chart-row:hover h3 { color: #FF8A8E; }
  .tv-chart-row:hover .its span { color: #fff; }
}
@media (min-width: 900px) {
  .tv-chart-row { grid-template-columns: 44px 240px minmax(0, 1fr); gap: 24px; padding: 22px 30px; }
  .tv-chart .ic { grid-row: auto; }
  .tv-chart .its { gap: 4px 0; }
  .tv-chart .its span + span::before { content: "·"; margin: 0 10px; color: #C9C6D1; }
}
`;
export function Tools({ d, variant = "grid" }: { d: D["tools"]; variant?: ToolsVariant }) {
  const dark = false; // every variant sits on a light band (the pages already end on dark Why + Models)
  return (
    <section className={`gm-sec${dark ? " dark" : variant === "rows" || variant === "cols" ? "" : " grey"}`} aria-labelledby="v2-tl-title">
      <style dangerouslySetInnerHTML={{ __html: TOOLS_CSS }} />
      <div className="gm-wrap">
        <Head id="v2-tl-title" light={dark} eyebrow={d.eyebrow} title={d.title} />
        {variant === "grid" ? (
          <div className="gm-tools" data-rise="24">
            {d.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <div className="gm-plats">
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : variant === "rows" ? (
          <div className="tv-rows" data-rise="16">
            {d.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <div className="chips">
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : variant === "cloud" ? (
          <div className="tv-cloud" data-rise="14">
            {d.groups.flatMap((g) =>
              g.items.map((it) => (
                <span key={g.title + it}>
                  {it} <small>{g.title}</small>
                </span>
              )),
            )}
          </div>
        ) : variant === "chart" ? (
          <div className="tv-chart" data-rise="14">
            <div className="tv-chart-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <svg viewBox="0 0 400 26" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
                <path d="M0 13h150l8-10 10 20 9-16 6 6h217" />
              </svg>
            </div>
            {d.groups.map((g) => (
              <div key={g.title} className="tv-chart-row">
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" />
                  </svg>
                </span>
                <h3>{g.title}</h3>
                <div className="its">
                  {g.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : variant === "cols" ? (
          <div className="tv-cols" data-rise="30" style={{ ["--n" as string]: Math.min(d.groups.length, 4) }}>
            {d.groups.map((g, i) => (
              <div key={g.title}>
                <span className="n">{pad(i)}</span>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="tv-stack" data-rise="20">
            {d.groups.map((g) => (
              <div key={g.title} className="tv-line">
                <h3>{g.title}</h3>
                <div className="tv-belt">
                  <div className="v2-loop">
                    {[0, 1, 2, 3].flatMap((r) => g.items.map((it) => <span key={`${r}${it}`}>{it}</span>))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** I8 Where to start. */
export function Models({ d }: { d: D["models"] }) {
  return (
    <section className="gm-sec dark" id="models" aria-labelledby="v2-m-title">
      <div className="gm-wrap">
        <Head id="v2-m-title" light eyebrow={d.eyebrow} title={d.title} lead={d.lead} />
        <div className="gm-models" data-rise="50">
          {d.items.map((m) => (
            <article key={m.name} className={`gm-model sl sl-dark${m.featured ? " featured" : ""}`}>
              {m.badge ? <span className="gm-badge">{m.badge}</span> : null}
              <p className="gm-m-name">{m.name}</p>
              <p className="gm-m-type">{m.type}</p>
              <p className="gm-m-desc">{m.desc}</p>
              <ul>
                {m.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <a className={`gm-btn ${m.featured ? "red" : "ghost"}`} href="#contact">
                {m.cta}
                {m.featured ? (
                  <span className="gm-arr" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Wraps a page: styles + the gm/v2 classes. */
export function Shell({ scope, css, cls, children }: { scope: RefObject<HTMLDivElement | null>; css: string; cls: string; children: ReactNode }) {
  return (
    <div ref={scope} className={`gm v2 ${cls}`}>
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + css }} />
      {children}
    </div>
  );
}

/**
 * "Other industries we work with" (27 Nov redesign): photo cards, one per industry, with the industry's own
 * picture (public/industries/<slug>.jpg). Hover: the photo slowly zooms, the shade lifts and the arrow slides,
 * all transform/opacity only so it stays smooth. Links without a photo (e.g. "All industries") become a coral card.
 */
const OI_CSS = `
.oi2 { background: #0E0E10; color: #fff; padding: 88px 0; }
.oi2-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 40px; margin-bottom: 36px; }
.oi2 .gm-h2 { margin: 0; }
.oi2-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.oi2-card { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: flex-end; min-height: 260px; padding: 22px; border-radius: 22px;
  overflow: hidden; color: #fff; text-decoration: none; background: #17171B; }
.oi2-card img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; transform: scale(1.02);
  transition: transform 1.1s cubic-bezier(.16,1,.3,1); will-change: transform; }
.oi2-card::before { content: ""; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(14,14,16,.05) 0%, rgba(14,14,16,.55) 55%, rgba(14,14,16,.92) 100%);
  transition: opacity .7s cubic-bezier(.16,1,.3,1); }
.oi2-card .k { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.oi2-card b { display: block; margin-top: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; line-height: 1.05; font-weight: 900; letter-spacing: -.03em; }
.oi2-arr { position: absolute; right: 18px; top: 18px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,.14);
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); font-size: 18px; transition: background-color .5s, transform .6s cubic-bezier(.16,1,.3,1); }
.oi2-card.cta { background: #D03C44; }
.oi2-card.cta::before { display: none; }
.oi2-card.cta .k { color: #FFE3E4; }
@media (hover: hover) {
  .oi2-card:hover img { transform: scale(1.1); }
  .oi2-card:hover::before { opacity: .8; }
  .oi2-card:hover .oi2-arr { background: #D03C44; transform: rotate(-45deg); }
  .oi2-card.cta:hover .oi2-arr { background: #0E0E10; }
}
@media (min-width: 641px) { .oi2-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .oi2-grid { grid-template-columns: repeat(var(--n), minmax(0, 1fr)); } .oi2-card { min-height: 360px; } }
`;

export function OtherIndustries({ data: d }: { data: D }) {
  const scope = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".oi2-card", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".oi2-grid", start: "top 88%", toggleActions: "play none none none" } });
      });
      return () => mm.revert();
    },
    { scope },
  );
  const links = d.others.links;
  return (
    <section ref={scope} className="gm oi2" aria-labelledby="oi2-title">
      <style dangerouslySetInnerHTML={{ __html: OI_CSS }} />
      <div className="gm-wrap">
        <div className="oi2-top">
          <div>
            <p className="gm-eyebrow light">Industries</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="oi2-title">{d.others.title}</span>
            </BlurReveal>
          </div>
        </div>
        <div className="oi2-grid" style={{ ["--n" as string]: links.length }}>
          {links.map((l) => {
            const slug = l.href.match(/^\/industries\/([\w-]+)\/?$/)?.[1];
            return (
              <a key={l.href} href={l.href} className={`oi2-card${slug ? "" : " cta"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {slug ? <img src={`/industries/${slug}.jpg`} alt="" loading="lazy" /> : null}
                <span className="oi2-arr" aria-hidden="true">
                  →
                </span>
                <span className="k">{slug ? "Industry" : "Explore"}</span>
                <b>{l.label}</b>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
