"use client";
import { Fragment, useRef } from "react";
import { growthMarketing as G } from "@/content/growthMarketing";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { SERVICE_CSS } from "./serviceStyles";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";
import ServiceHero from "./ServiceHero";
// import LoopVideo from "@/components/about/LoopVideo";  (first version: film in a framed slot under the hero)
import MediaFrame from "@/components/about/MediaFrame";

/**
 * Growth Marketing service page, built from the client's meriity-growth-marketing.html (25 Nov), sections S1–S10
 * (FAQ and Contact reuse the shared sections). Extra: the film from the previous About page plays in the
 * feature slot under the hero. Motion is ours (GSAP): headings resolve from blur, cards rise in, numbers count up,
 * bars grow, and the campaign flow and the 90-day steps light up in turn (as in the HTML).
 * Styles live here so they apply even if the global CSS pipeline is stale.
 */
// Styles now live in ./serviceStyles (shared with the other service pages).
const CSS = SERVICE_CSS;

const Arrow = () => (
  <span className="gm-arr" aria-hidden="true">
    →
  </span>
);
const Title = ({ parts }: { parts: string[] }) => (
  <>
    {parts[0]}
    {parts[1] ? (
      <>
        {" "}
        <span className="red">{parts[1]}</span>
      </>
    ) : null}
  </>
);
/** "$41", "4.6×", "692+": the number counts up from 0, prefix/suffix and decimals kept. */
const Count = ({ text }: { text: string }) => {
  const m = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="gm-count" data-value={m[2]}>
        {m[2]}
      </span>
      {m[3]}
    </>
  );
};
const pad = (i: number) => String(i + 1).padStart(2, "0");

/** Section heading row: eyebrow + two-part title on the left, lead on the right. */
function Head({ eyebrow, title, lead, light, id }: { eyebrow: string; title: string[]; lead?: string; light?: boolean; id: string }) {
  return (
    <div className="gm-head">
      <div>
        <p className={`gm-eyebrow${light ? " light" : ""}`}>{eyebrow}</p>
        <BlurReveal as="h2" className="gm-h2 display">
          <span id={id}>
            <Title parts={title} />
          </span>
        </BlurReveal>
      </div>
      {lead ? <p className="gm-lead">{lead}</p> : null}
    </div>
  );
}

// Replaced by useCycleClass (components/motion/perf.ts): the React-state version re-rendered the whole page every tick.
// /** Cycles an index every `ms` (the HTML's "lights up in turn" sequences); stays off with reduced motion. */
// function useCycle(n: number, ms: number) {
//   const [i, setI] = useState(-1);
//   useEffect(() => {
//     if (window.matchMedia(REDUCED).matches) return;
//     const id = window.setInterval(() => setI((k) => (k + 1) % n), ms);
//     return () => window.clearInterval(id);
//   }, [n, ms]);
//   return i;
// }

export default function GrowthMarketing() {
  const scope = useRef<HTMLDivElement>(null);
  // const h = G.hero;  (hero moved to ServiceHero)
  // const flowOn = useCycle(G.campaigns.flow.length, 1700);
  // const stepOn = useCycle(G.steps.items.length, 1700);
  // const chanOn = useCycle(G.included.channels.length, 1000);
  useCycleClass(scope, ".gm-flow", "li", 1700);
  useCycleClass(scope, ".gm-steps", "li", 1700);
  useCycleClass(scope, ".gm-channels", "span:not(.out)", 1000);
  usePauseOffscreen(scope, ".gm-channels");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        // Hero photo settles from a slight zoom; copy rises after the title; the glance card slides up.
        // (hero now animated in ServiceHero) gsap.from(".gm-hero-bg img", { scale: 1.12, duration: 2.4, ease: EASE });
        // (hero now animated in ServiceHero) gsap.from(".gm-crumbs, .gm-hero .gm-eyebrow", { y: 16, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
        // (hero now animated in ServiceHero) gsap.from(".gm-hero-lead, .gm-ctas", { y: 24, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, delay: 0.55 });
        // (hero now animated in ServiceHero) gsap.from(".gm-glance", { y: 50, opacity: 0, duration: 1.3, ease: EASE, delay: 0.5, clearProps: "transform,opacity" });
        // (hero now animated in ServiceHero) gsap.from(".gm-glance dl div", { y: 14, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, delay: 0.75 });
        // (hero now animated in ServiceHero) gsap.from(".gm-statement", { y: 30, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".gm-statement", "top 95%") });

        // First version (film under the hero): the frame opened from a clipped inset once.
        // gsap.from(".gm-film-frame", { clipPath: "inset(12% 6% 12% 6% round 48px)", duration: 1.5, ease: EASE, scrollTrigger: once(".gm-film", "top 90%") });
        // Film, exactly as on the previous About page: inset rounded frame -> full bleed while scrolling, with a slow counter-zoom inside.
        gsap.fromTo(
          ".gm-reel",
          { clipPath: "inset(5% 4% 5% 4% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: ".gm-reel", start: "top bottom", end: "top 25%", scrub: true },
          },
        );
        gsap.fromTo(
          ".gm-reel-inner",
          { scale: 1.06 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: ".gm-reel", start: "top bottom", end: "bottom top", scrub: true } },
        );

        // Numbers count up when they come into view (dashboard, results, proof).
        gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
          const raw = el.dataset.value || "0";
          const end = Number(raw);
          const dec = (raw.split(".")[1] || "").length;
          const o = { v: 0 };
          el.textContent = (0).toFixed(dec);
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: once(el, "top 90%"),
            onUpdate: () => {
              el.textContent = o.v.toFixed(dec);
            },
          });
        });

        // Bars grow from the left.
        gsap.from(".gm-chb i", { scaleX: 0, duration: 1.6, ease: "power3.out", stagger: 0.08, scrollTrigger: once(".gm-chbars") });
        gsap.utils.toArray<HTMLElement>(".gm-lift-card").forEach((card) =>
          gsap.from(card.querySelectorAll(".gm-bar i"), { scaleX: 0, duration: 1.6, ease: "power3.out", stagger: 0.25, delay: 0.2, scrollTrigger: once(card) }),
        );

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform", scrollTrigger: once(trigger) });
        rise(".gm-pain", ".gm-pains");
        rise(".gm-stack-card", ".gm-stack");
        rise(".gm-channels > *", ".gm-channels", 16);
        rise(".gm-engine", ".gm-engines", 50);
        rise(".gm-camp", ".gm-camps");
        rise(".gm-flow li", ".gm-flow", 20);
        rise(".gm-ana-list li", ".gm-ana-list", 20);
        rise(".gm-dash", ".gm-dash", 50);
        rise(".gm-rhythm > div", ".gm-rhythm", 24);
        rise(".gm-lift-card", ".gm-lift", 50);
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-steps li", ".gm-steps");
        rise(".gm-model", ".gm-models", 50);
        rise(".gm-cmp-wrap", ".gm-cmp-wrap", 40);
        rise(".gm-case, .gm-quote", ".gm-proof", 40);
        rise(".gm-tools > div", ".gm-tools", 24);
        rise(".gm-fit-col", ".gm-fit", 40);
        rise(".gm-related a", ".gm-related", 30);
        gsap.from(".gm-cred-photo", { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.4, ease: EASE, scrollTrigger: once(".gm-cred-photo") });

        return () =>
          gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
      });
      // Late-loading images and the film can shift the page; re-measure triggers once they're in.
      // const refresh = () => ScrollTrigger.refresh();
      // gsap.utils.toArray<HTMLImageElement>(".gm img").forEach((im) => !im.complete && im.addEventListener("load", refresh, { once: true }));
      const stopRefresh = refreshAfterImages(gsap.utils.toArray<HTMLImageElement>(".gm img"));
      return () => {
        stopRefresh();
        mm.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="gm">
      <style dangerouslySetInnerHTML={{ __html: CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* S1. SERVICE HERO: shared ServiceHero (photo in its own panel beside the copy, "At a glance" as a strip
          underneath) so the photo is never hidden behind the card. Previous hero kept below, commented out. */}
      <ServiceHero data={G.hero} />
      {/* Previous hero (photo behind the copy, glance card on the right):
      
      <header className="gm-hero" id="top" aria-labelledby="gm-hero-title">
        <div className="gm-hero-bg" aria-hidden="true">
          
          <img src={h.image} alt="" fetchPriority="high" />
        </div>
        <div className="gm-hero-shade" aria-hidden="true" />
        <div className="gm-wrap gm-hero-grid">
          <div>
            <nav className="gm-crumbs" aria-label="Breadcrumb">
              {h.crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i ? <span aria-hidden="true">/</span> : null}
                  {"href" in c && c.href ? (
                    <a href={c.href}>{c.label}</a>
                  ) : (
                    <span aria-current={i === h.crumbs.length - 1 ? "page" : undefined}>{c.label}</span>
                  )}
                </Fragment>
              ))}
            </nav>
            <p className="gm-eyebrow light">{h.eyebrow}</p>
            <BlurReveal as="h1" className="gm-h1 display" immediate>
              <span id="gm-hero-title">
                {h.title[0]} <span className="red">{h.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="gm-hero-lead">{h.lead}</p>
            <div className="gm-ctas">
              <a className="gm-btn red" href={h.ctas[0].href}>
                {h.ctas[0].label} <Arrow />
              </a>
              <a className="gm-btn ghost" href={h.ctas[1].href}>
                {h.ctas[1].label}
              </a>
            </div>
          </div>
          <aside className="gm-glance" aria-label={h.glanceTitle}>
            <p className="gm-glance-h">{h.glanceTitle}</p>
            <dl>
              {h.glance.map((g, i) => (
                <div key={g.k} data-n={pad(i)}>
                  <dt>{g.k}</dt>
                  <dd>{g.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <div className="gm-wrap">
          <p className="gm-statement">
            {h.statement[0]} <span>{h.statement[1]}</span>
          </p>
        </div>
      </header>
      */}

      {/* First version: the film in a framed slot right under the hero (moved, see after S2).
      <section className="gm-film" aria-label={G.video.label}>
        <div className="gm-wrap">
          <div className="gm-film-frame">
            <LoopVideo mp4={G.video.mp4} poster={G.video.poster} />
          </div>
        </div>
      </section> */}

      {/* S2. THE PROBLEM */}
      <section className="gm-sec" aria-labelledby="gm-p-title">
        <div className="gm-wrap">
          <Head id="gm-p-title" eyebrow={G.problem.eyebrow} title={G.problem.title} lead={G.problem.lead} />
          <div className="gm-pains">
            {G.problem.items.map((p, i) => (
              <div key={p.title} className="gm-pain">
                <span className="gm-pn">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILM: the video section from the previous About page (full-width film with its scroll reveal). */}
      <section className="gm-reel-sec" aria-label={G.video.label}>
        <MediaFrame
          className="gm-reel aspect-[16/9] w-full"
          innerClassName="gm-reel-inner"
          mp4={G.video.mp4}
          poster={G.video.poster}
          need={G.video.label}
        />
      </section>

      {/* S3. WHAT'S INCLUDED */}
      <section className="gm-band" aria-labelledby="gm-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="gm-w-title" eyebrow={G.included.eyebrow} title={G.included.title} lead={G.included.lead} />
            <div className="gm-channels" aria-label="How the channels connect">
              {G.included.channels.map((c, i) => (
                <Fragment key={c}>
                  {i ? <em>+</em> : null}
                  {/* "on" is now toggled by useCycleClass (was: chanOn === i ? "on" : undefined) */}
                  <span>{c}</span>
                </Fragment>
              ))}
              <em>→</em>
              <span className="out">{G.included.output}</span>
            </div>
            <div className="gm-stack">
              {G.included.stack.map((s, i) => (
                <div key={s.title} className="gm-stack-card">
                  <span className="gm-sn">{pad(i)}</span>
                  <h3 className="display">{s.title}</h3>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S3c. TWO GROWTH ENGINES */}
      <section className="gm-sec" aria-labelledby="gm-en-title">
        <div className="gm-wrap">
          <Head id="gm-en-title" eyebrow={G.engines.eyebrow} title={G.engines.title} lead={G.engines.lead} />
          <div className="gm-engines">
            {G.engines.items.map((e) => (
              <article key={e.title} className={`gm-engine${"dark" in e && e.dark ? " dark" : ""}`}>
                <p className="gm-tag">{e.tag}</p>
                <h3 className="display">{e.title}</h3>
                <p>{e.body}</p>
                <ul>
                  {e.rows.map((r) => (
                    <li key={r.k}>
                      <b>{r.k}</b>
                      <span>{r.v}</span>
                    </li>
                  ))}
                </ul>
                <div className="gm-plats">
                  {e.platforms.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </div>
                <p className="gm-kpi">
                  Measured on: <em>{e.kpi}</em>
                </p>
                <div className="gm-engine-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image} alt={e.imageAlt} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* S3d. CAMPAIGNS */}
      <section className="gm-sec grey" aria-labelledby="gm-cp-title">
        <div className="gm-wrap">
          <Head id="gm-cp-title" eyebrow={G.campaigns.eyebrow} title={G.campaigns.title} lead={G.campaigns.lead} />
          <div className="gm-camps">
            {G.campaigns.items.map((c) => (
              <article key={c.title} className="gm-camp">
                <p className="gm-ct">{c.type}</p>
                <h3 className="display">{c.title}</h3>
                <p className="gm-cb">{c.body}</p>
                <p className="gm-cfoot">{c.foot}</p>
              </article>
            ))}
          </div>
          <ol className="gm-flow" aria-label={G.campaigns.flowLabel}>
            {G.campaigns.flow.map((f, i) => (
              <li key={f.title} /* "on" toggled by useCycleClass (was: flowOn === i) */>
                <span>{pad(i)}</span>
                <b>{f.title}</b>
                <em>{f.body}</em>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* S3e. ANALYTICS & REPORTING */}
      <section className="gm-sec" aria-labelledby="gm-an-title">
        <div className="gm-wrap">
          <div className="gm-ana">
            <div>
              <p className="gm-eyebrow">{G.analytics.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="gm-an-title">
                  <Title parts={G.analytics.title} />
                </span>
              </BlurReveal>
              <p className="gm-lead" style={{ marginTop: 20 }}>
                {G.analytics.lead}
              </p>
              <ul className="gm-ana-list">
                {G.analytics.list.map((l) => (
                  <li key={l.k}>
                    <b>{l.k}</b>
                    <span>{l.v}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="gm-dash" aria-label="Example growth dashboard">
              <div className="gm-dash-top">
                <b>{G.analytics.dash.title}</b>
                <span>{G.analytics.dash.tag}</span>
              </div>
              <div className="gm-kpis">
                {G.analytics.dash.kpis.map((k) => (
                  <div key={k.k}>
                    <small>{k.k}</small>
                    <b>
                      <Count text={k.v} />
                    </b>
                    <em>{k.d}</em>
                  </div>
                ))}
              </div>
              <div className="gm-chbars">
                <p>{G.analytics.dash.barsTitle}</p>
                {G.analytics.dash.bars.map((b) => (
                  <div key={b.k} className="gm-chb">
                    <span>{b.k}</span>
                    <i style={{ width: `${b.w}%` }} />
                    <span>{b.v}</span>
                  </div>
                ))}
              </div>
              <figcaption className="gm-dash-note">{G.analytics.dash.note}</figcaption>
            </figure>
          </div>
          <div className="gm-rhythm" aria-label="How we run your growth">
            {G.analytics.rhythm.map((r) => (
              <div key={r.when}>
                <p className="gm-rw">{r.when}</p>
                <h3 className="display">{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3a. RESULTS LIFT */}
      <section className="gm-sec grey" id="results" aria-labelledby="gm-rs-title">
        <div className="gm-wrap">
          <Head id="gm-rs-title" eyebrow={G.results.eyebrow} title={G.results.title} lead={G.results.lead} />
          <div className="gm-lift">
            {G.results.items.map((r) => (
              <article key={r.name} className="gm-lift-card">
                <p className="gm-tag">{r.tag}</p>
                <h3 className="display">{r.name}</h3>
                <p className="gm-metric">{r.metric}</p>
                <div className="gm-bar-row">
                  <div className="gm-bar-label">
                    <span>Before</span>
                    <b>
                      <Count text={r.before} />
                    </b>
                  </div>
                  <div className="gm-bar">
                    <i style={{ width: `${r.beforeW}%` }} />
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
                    <i style={{ width: "100%" }} />
                  </div>
                </div>
                <a href={r.href} target="_blank" rel="noopener noreferrer">
                  {G.results.linkLabel}
                </a>
              </article>
            ))}
          </div>
          <p className="gm-lift-note">{G.results.note}</p>
        </div>
      </section>

      {/* S3b. CREDENTIAL */}
      <section className="gm-cred" aria-labelledby="gm-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {G.cred.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {G.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="gm-cr-title">
                <Title parts={G.cred.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{G.cred.lead}</p>
            <div className="gm-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={G.cred.image} alt={G.cred.imageAlt} loading="lazy" />
            </div>
          </div>
          <ul className="gm-cred-points">
            {G.cred.points.map((p, i) => (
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

      {/* S4. HOW IT WORKS */}
      <section className="gm-sec grey" aria-labelledby="gm-h-title">
        <div className="gm-wrap">
          <Head id="gm-h-title" eyebrow={G.steps.eyebrow} title={G.steps.title} lead={G.steps.lead} />
          <ol className="gm-steps">
            {G.steps.items.map((s) => (
              <li key={s.title} className={"dark" in s && s.dark ? "dark" : undefined} /* "on" toggled by useCycleClass (was: stepOn === i) */>
                <span className="gm-when">{s.when}</span>
                <span className="gm-stage">{s.stage}</span>
                <h3 className="display">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* S5. ENGAGEMENT MODELS */}
      <section className="gm-sec dark" id="models" aria-labelledby="gm-m-title">
        <div className="gm-wrap">
          <Head id="gm-m-title" light eyebrow={G.models.eyebrow} title={G.models.title} lead={G.models.lead} />
          <div className="gm-models">
            {G.models.items.map((m) => (
              <article key={m.name} className={`gm-model${"featured" in m && m.featured ? " featured" : ""}`}>
                {"badge" in m && m.badge ? <span className="gm-badge">{m.badge}</span> : null}
                <p className="gm-m-name">{m.name}</p>
                <p className="gm-m-type">{m.type}</p>
                <p className="gm-m-desc">{m.desc}</p>
                <ul>
                  {m.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <a className={`gm-btn ${"featured" in m && m.featured ? "red" : "ghost"}`} href="#contact">
                  {m.cta}
                  {"featured" in m && m.featured ? <Arrow /> : null}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* S6. COMPARISON */}
      <section className="gm-sec" aria-labelledby="gm-c-title">
        <div className="gm-wrap">
          <Head id="gm-c-title" eyebrow={G.compare.eyebrow} title={G.compare.title} lead={G.compare.lead} />
          <div className="gm-cmp-wrap">
            <table className="gm-cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="gm-sr">Criteria</span>
                  </th>
                  {G.compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={i === 2 ? "us" : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {G.compare.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                    <td>{r[2]}</td>
                    <td className="us">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* S7. PROOF */}
      <section className="gm-sec dark" aria-labelledby="gm-r-title">
        <div className="gm-wrap gm-proof">
          <div>
            <p className="gm-eyebrow light">{G.proof.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="gm-r-title">
                <Title parts={G.proof.title} />
              </span>
            </BlurReveal>
            <div className="gm-case">
              <div className="gm-case-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={G.proof.case.image} alt={G.proof.case.imageAlt} loading="lazy" />
              </div>
              <div>
                <p className="gm-tag">{G.proof.case.tag}</p>
                <h3 className="display">{G.proof.case.name}</h3>
                <p className="gm-big">
                  <Count text={G.proof.case.stat} />
                </p>
                <p className="gm-stat-l">{G.proof.case.body}</p>
                <a href={G.proof.case.href} target="_blank" rel="noopener noreferrer">
                  Read the case study ↗
                </a>
              </div>
            </div>
          </div>
          <figure className="gm-quote">
            <span className="gm-qmark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              {G.proof.quote.before}
              <mark>{G.proof.quote.highlight}</mark>
              {G.proof.quote.after}
            </blockquote>
            <figcaption>
              <span className="gm-face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={G.proof.quote.photo} alt="" loading="lazy" />
              </span>
              <div>
                <b>{G.proof.quote.name}</b>
                <span>{G.proof.quote.role}</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* S7b. PLATFORMS */}
      <section className="gm-sec grey" aria-labelledby="gm-tl-title">
        <div className="gm-wrap">
          <Head id="gm-tl-title" eyebrow={G.tools.eyebrow} title={G.tools.title} lead={G.tools.lead} />
          <div className="gm-tools">
            {G.tools.groups.map((g) => (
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
          <p className="gm-own">
            <span aria-hidden="true">✓</span>
            {G.tools.own}
          </p>
        </div>
      </section>

      {/* S8. WHO IT'S FOR */}
      <section className="gm-sec" aria-labelledby="gm-f-title">
        <div className="gm-wrap">
          <div className="gm-head" style={{ marginBottom: 36 }}>
            <div>
              <p className="gm-eyebrow">{G.fit.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="gm-f-title">
                  <Title parts={G.fit.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <div className="gm-fit">
            <div className="gm-fit-col yes">
              <h3 className="display">{G.fit.yesTitle}</h3>
              <ul>
                {G.fit.yes.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="gm-fit-col no">
              <h3 className="display">{G.fit.noTitle}</h3>
              <ul>
                {G.fit.no.map((n) => (
                  <li key={n.text}>
                    {n.text}
                    {"link" in n && n.link ? (
                      <>
                        <a href={n.link.href}>{n.link.label}</a>
                        {n.after}
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gm-chips">
            {G.fit.industries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** S10. Related services: shown after the FAQ, before Contact (as in the HTML). */
export function GrowthRelated() {
  return (
    <section className="gm gm-sec" aria-labelledby="gm-rel-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 32 }}>
          <h2 className="gm-h2 small display" id="gm-rel-title">
            {G.related.title}
          </h2>
        </div>
        <div className="gm-related">
          {G.related.items.map((r) => (
            <a key={r.title} href={r.href}>
              <span>{r.tag}</span>
              <b>{r.title}</b>
              <em>{r.body}</em>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
