"use client";
import { useMemo, useRef, useState } from "react";
import { insights, insightsPage, insightLink } from "@/content/insights";
import { insightTopics } from "@/content/insightTopics";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

/**
 * Insights index, modelled on the Rekolet "News & insights" page: a small centred eyebrow, a huge
 * centred two-line title, a row of rounded filter chips, then a three-column grid of soft-grey cards
 * (photo, "Published" date, title, summary). In Meriity's palette: ink type, coral active chip.
 * Motion: the title resolves from blur, chips and cards rise in, and the grid re-animates when you
 * change the filter. Styles live here so they apply even if the global CSS pipeline is stale.
 */
const CSS = `
.ins { background: #fff; padding: 128px 0 96px; }
.ins-head { text-align: center; }
.ins-eyebrow { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #101010; }
.ins .ins-title { margin: 18px 0 0; font-size: clamp(3.25rem, 10.4vw, 8.125rem); line-height: .9; letter-spacing: -0.02em; font-weight: 800; text-transform: uppercase; color: #101010; }
.ins-chips { margin: 44px 0 0; padding: 0 0 4px; list-style: none; display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; }
.ins-chip { display: inline-flex; align-items: center; height: 52px; padding: 0 26px; border: 0; border-radius: 14px; cursor: pointer;
  background: #F3F3F3; color: #101010; font: inherit; font-size: 17px; font-weight: 600; line-height: 1;
  transition: background-color .35s, color .35s, transform .5s cubic-bezier(.16,1,.3,1); }
.ins-chip:hover { background: #E7E7E9; }
.ins-chip[aria-pressed="true"] { background: #FB4B51; color: #fff; }
.ins-chip:focus-visible { outline: 2px solid #101010; outline-offset: 3px; }
.ins-grid { margin: 40px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ins-card { height: 100%; display: flex; flex-direction: column; background: #F3F3F3; border-radius: 16px; padding: 20px;
  color: #101010; text-decoration: none; transition: background-color .4s; }
.ins-card:hover { background: #ECECEE; }
.ins-media { position: relative; overflow: hidden; border-radius: 12px; aspect-ratio: 377 / 269; background: #E4E2E8; }
.ins-media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.1s cubic-bezier(.16,1,.3,1); }
.ins-card:hover .ins-media img { transform: scale(1.05); }
.ins-kind { position: absolute; left: 12px; top: 12px; padding: 6px 12px; border-radius: 999px; background: #101010; color: #fff;
  font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.ins-meta { margin: 18px 0 0; display: flex; flex-wrap: wrap; gap: 6px; font-size: 15px; font-weight: 500; line-height: 1.3; color: #7D7D7D; }
.ins-meta b { font-weight: 500; color: #101010; }
.ins-card h3 { margin: 14px 0 0; font-size: clamp(1.5rem, 2.1vw, 1.875rem); line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; }
.ins-card h3 span { background: linear-gradient(currentColor, currentColor) left bottom / 0% 2px no-repeat; transition: background-size .6s cubic-bezier(.16,1,.3,1); }
.ins-card:hover h3 span { background-size: 100% 2px; }
.ins-card p.ins-ex { margin: 12px 0 0; font-size: 16px; font-weight: 500; line-height: 1.35; color: #4A4A52; }
.ins-more { margin-top: auto; padding-top: 20px; display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; color: #101010; }
.ins-more svg { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ins-card:hover .ins-more svg { transform: translate(3px, -3px); }
.ins-empty { margin: 48px 0 0; text-align: center; font-size: 18px; color: #5A5664; }
/* Browse by topic (28 Nov): the five topic hubs. */
.ins-topics { margin: 72px 0 0; }
.ins-topics h2 { margin: 0 0 24px; font-size: clamp(2rem, 4vw, 3.25rem); line-height: 1; font-weight: 800; letter-spacing: -.03em; color: #101010; }
.ins-topics ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ins-topic { position: relative; display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 22px 22px 24px; border-radius: 16px; background: #101010; color: #fff; text-decoration: none;
  overflow: hidden; isolation: isolate; }
.ins-topic::before { content: ""; position: absolute; inset: -40%; z-index: -1; background: radial-gradient(35% 45% at 80% 10%, rgba(236,86,93,.55), transparent 70%),
  radial-gradient(40% 50% at 10% 100%, rgba(46,76,140,.6), transparent 70%); transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
.ins-topic:hover::before { transform: translate(-6%, 6%) scale(1.1); }
.ins-topic b { font-size: 22px; font-weight: 800; letter-spacing: -.02em; }
.ins-topic span { font-size: 15px; line-height: 1.4; color: #C9C6D1; }
.ins-topic em { margin-top: auto; padding-top: 14px; font-style: normal; font-size: 14px; font-weight: 700; color: #FF8A8E; }
@media (min-width: 640px) { .ins-topics ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .ins-topics ul { grid-template-columns: repeat(5, minmax(0, 1fr)); } .ins-topic { min-height: 210px; } }
@media (max-width: 639px) {
  .ins-chips { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; margin-left: -16px; margin-right: -16px; padding: 0 16px 6px;
    scrollbar-width: none; -webkit-overflow-scrolling: touch; }
  .ins-chips::-webkit-scrollbar { display: none; }
  .ins-chip { flex: none; height: 44px; padding: 0 20px; font-size: 15px; border-radius: 12px; }
}
@media (min-width: 640px) { .ins-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } }
@media (min-width: 761px) { .ins { padding: 176px 0 120px; } .ins-card { padding: 24px; } }
@media (min-width: 1024px) { .ins-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } .ins-chips { margin-top: 56px; } }
@media (min-width: 1024px) and (max-height: 860px) { .ins { padding-top: 140px; } .ins-chips { margin-top: 40px; } }
`;

// "2 Sep 2025". Formatted by hand so the server and the browser always print the same thing.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function InsightsIndex() {
  const scope = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState(insightsPage.filters[0]);
  const list = useMemo(
    () => (filter === "All" ? insights : insights.filter((p) => p.category === filter)),
    [filter],
  );

  // First load: chips and cards rise in after the title.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".ins-eyebrow", { y: 16, autoAlpha: 0, duration: 1, ease: EASE });
        gsap.from(".ins-chip", { y: 24, autoAlpha: 0, duration: 1, ease: EASE, stagger: 0.05, delay: 0.35 });
      });
    },
    { scope },
  );

  // Every time the list changes (and on load), the visible cards rise in one after another.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".ins-grid > li", { y: 50, autoAlpha: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.1 });
      });
    },
    { scope, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <section ref={scope} className="ins" aria-labelledby="ins-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <header className="ins-head">
          <p className="ins-eyebrow">{insightsPage.label}</p>
          <BlurReveal as="h1" className="ins-title display" immediate>
            <span id="ins-title">
              {insightsPage.title[0]}
              <br />
              {insightsPage.title[1]}
            </span>
          </BlurReveal>
          <ul className="ins-chips" aria-label="Filter articles">
            {insightsPage.filters.map((f) => (
              <li key={f}>
                <button type="button" className="ins-chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                  {f}
                </button>
              </li>
            ))}
          </ul>
        </header>

        {list.length ? (
          <ul className="ins-grid" aria-live="polite">
            {list.map((p) => (
              <li key={p.href}>
                {/* Was: every card opened meriity.com in a new tab.
                <a className="ins-card" href={p.href} target="_blank" rel="noopener noreferrer"> */}
                {/* Blog posts now open their own page here; the e-book still opens meriity.com in a new tab. */}
                <a
                  className="ins-card"
                  href={insightLink(p)}
                  {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <div className="ins-media">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.imageAlt} loading="lazy" />
                    <span className="ins-kind">{p.kind === "E-book" ? "E-book" : p.category}</span>
                  </div>
                  <p className="ins-meta">
                    Published <b>{fmt(p.date)}</b>
                    {p.readTime ? <span>· {p.readTime}</span> : null}
                  </p>
                  <h3 className="display">
                    <span>{p.title}</span>
                  </h3>
                  <p className="ins-ex">{p.excerpt}</p>
                  <span className="ins-more">
                    {p.kind === "E-book" ? "Read the e-book" : "Read the article"} <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="ins-empty">{insightsPage.empty}</p>
        )}

        {/* Browse by topic (28 Nov): links to the five topic hubs. */}
        <nav className="ins-topics" aria-labelledby="ins-topics-title">
          <h2 id="ins-topics-title" className="display">
            Browse by topic
          </h2>
          <ul>
            {insightTopics.map((t) => (
              <li key={t.slug}>
                <a className="ins-topic" href={`/insights/${t.slug}`}>
                  <b>{t.name}</b>
                  <span>{t.blurb}</span>
                  <em>Explore →</em>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
