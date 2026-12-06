"use client";
import { useRef, type ReactNode } from "react";
import { fractionalCmo as F } from "@/content/fractionalCmo";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import ServiceHero from "./ServiceHero";
import { SERVICE_CSS } from "./serviceStyles";
import { useCycleClass, usePauseOffscreen, refreshAfterImages, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/**
 * Fractional CMO service page, rebuilt from the client's meriity-fractional-cmo.html (26 Nov) on the shared
 * service-page system (same look and motion as Growth Marketing). The earlier version is kept as FractionalCmoOld.tsx.
 * Page-specific pieces: the feature banner, the "One leader. Every moving part." hub and the "What's included" cards.
 */
const FC_CSS = `
/* Feature banner (dark-to-white split, as in the HTML) */
.fc-feature { background: linear-gradient(180deg, #0E0E10 0 55%, #fff 55% 100%); padding: 0; }
.fc-feature-img { position: relative; aspect-ratio: 4 / 3; border-radius: 22px; overflow: hidden; background: #1A1A1E; box-shadow: 0 40px 80px -40px rgba(0,0,0,.5); }
.fc-feature-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; display: block; }
.fc-feature + .gm-sec { padding-top: 72px; }

/* One leader hub */
.fc-hub { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.fc-hub-h { margin: 0 0 16px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.fc-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.fc-chips span { padding: 10px 16px; border-radius: 999px; background: #F2F2F3; font-size: 15px; font-weight: 600; color: #111; transition: background-color .45s, color .45s; }
.fc-chips span.on { background: #0E0E10; color: #fff; }
.fc-core { position: relative; width: 280px; max-width: 100%; margin: 12px auto; aspect-ratio: 1; border-radius: 50%; background: #0E0E10; color: #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 36px;
  box-shadow: 0 0 0 14px #F2F2F3, 0 0 0 15px #D9D7DE; }
.fc-core::before, .fc-core::after { content: ""; position: absolute; inset: -15px; border-radius: 50%; border: 1.5px solid #EC565D; opacity: 0; animation: fcRing 3s ease-out infinite; }
.fc-core::after { animation-delay: 1.5s; }
@keyframes fcRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.25); opacity: 0; } }
.fc-core span { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 56px; font-weight: 900; letter-spacing: -2px; color: #EC565D; line-height: 1; }
.fc-core b { margin-top: 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; }
.fc-core em { margin-top: 6px; font-style: normal; font-size: 14px; color: #B9B6C2; }
.fc-core i { display: none; position: absolute; top: 50%; width: 46px; height: 2px; background: repeating-linear-gradient(90deg, #EC565D 0 8px, transparent 8px 14px); background-size: 14px 2px;
  animation: fcDash .8s linear infinite; }
.fc-core i.l { left: -62px; }
.fc-core i.r { right: -62px; }
@keyframes fcDash { to { background-position: 14px 0; } }
.fc-out { list-style: none; margin: 0; padding: 0; }
.fc-out li { padding: 14px 0; border-top: 1px solid #E4E2E8; display: flex; flex-direction: column; gap: 2px; }
.fc-out b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; font-weight: 800; }
.fc-out span { font-size: 15px; color: #5A5664; }

/* What's included */
.fc-inc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
/* Hover moves use the separate "translate" / "scale" properties, never "transform": GSAP animates "transform" on these
   for the scroll reveals, and a CSS transition on the same property restarted on every frame of the reveal (stutter). */
.fc-inc-card { background: #F2F2F3; border-radius: 24px; padding: 30px 28px; transition: translate .35s cubic-bezier(.16,1,.3,1), box-shadow .35s; }
.fc-inc-card:hover { translate: 0 -4px; box-shadow: 0 24px 40px -28px rgba(0,0,0,.3); }
.fc-ic { width: 44px; height: 44px; padding: 9px; border-radius: 12px; background: #111; stroke: #FF8A8E; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.fc-inc-card h3 { margin: 20px 0 10px; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.7px; }
.fc-inc-card p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }

@media (min-width: 641px) {
  .fc-inc { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fc-feature { padding-top: 0; }
  .fc-feature-img { border-radius: 32px; }
}
@media (min-width: 901px) { .fc-feature-img { aspect-ratio: 21 / 8; } }
@media (min-width: 761px) { .fc-feature + .gm-sec { padding-top: 96px; } }
@media (min-width: 1001px) { .fc-inc { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1101px) {
  /* .fc-hub { grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); }  (gap was 40px: the connectors ran into the text) */
  /* Wider gap either side of the circle; each connector sits inside it, clear of the rings and of the text. */
  .fc-hub { --g: clamp(88px, 8vw, 128px); grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); column-gap: var(--g); }
  .fc-core { width: 300px; margin: 0; }
  .fc-core i { display: block; width: calc(var(--g) - 52px); }
  .fc-core i.l { left: calc(-1 * var(--g) + 12px); }
  .fc-core i.r { right: calc(-1 * var(--g) + 12px); left: auto; }
}
@media (prefers-reduced-motion: reduce) { .fc-core::before, .fc-core::after, .fc-core i { animation: none; } }
`;

const ICONS: Record<string, ReactNode> = {
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  budget: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  team: <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
  message: <path d="M4 6h16M4 12h10M4 18h7" />,
  chart: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M7 14v-3M12 14V8M17 14v-5" />
    </>
  ),
  doc: <path d="M8 4h8l4 4v12H4V4h4zM8 12h8M8 16h5" />,
};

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
/** "5×": the number counts up from 0, suffix kept. */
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
// /** Cycles an index every `ms` (things that light up in turn); stays off with reduced motion. */
// function useCycle(n: number, ms: number) {
//   const [i, setI] = useState(-1);
//   useEffect(() => {
//     if (window.matchMedia(REDUCED).matches) return;
//     const id = window.setInterval(() => setI((k) => (k + 1) % n), ms);
//     return () => window.clearInterval(id);
//   }, [n, ms]);
//   return i;
// }

export default function FractionalCmo() {
  const scope = useRef<HTMLDivElement>(null);
  // const chipOn = useCycle(F.hub.inputs.length, 1000);
  // const stepOn = useCycle(F.steps.items.length, 1700);
  useCycleClass(scope, ".fc-chips", "span", 1000);
  useCycleClass(scope, ".gm-steps", "li", 1700);
  usePauseOffscreen(scope, ".fc-core");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });

        // Feature banner opens from an inset frame as it arrives, picture settling inside.
        gsap.from(".fc-feature-img", { clipPath: "inset(10% 5% 10% 5% round 48px)", duration: 1.5, ease: EASE, scrollTrigger: once(".fc-feature", "top 88%") });
        gsap.from(".fc-feature-img img", { scale: 1.12, duration: 1.8, ease: EASE, scrollTrigger: once(".fc-feature", "top 88%") });

        // Numbers count up when they come into view.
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

        // Hub: the core pops in, the columns slide in from each side.
        gsap.from(".fc-core", { scale: 0.85, opacity: 0, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: once(".fc-hub") });
        gsap.from(".fc-hub > div:first-child", { x: -40, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".fc-hub") });
        gsap.from(".fc-hub > div:last-child", { x: 40, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".fc-hub") });

        // Cards and lists rise in, a little apart.
        const rise = (sel: string, trigger: string, y = 36) =>
          gsap.from(sel, { y, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform", scrollTrigger: once(trigger) });
        rise(".gm-pain", ".gm-pains");
        rise(".fc-inc-card", ".fc-inc");
        rise(".gm-cred-points li", ".gm-cred-points", 24);
        rise(".gm-steps li", ".gm-steps");
        rise(".gm-model", ".gm-models", 50);
        rise(".gm-cmp-wrap", ".gm-cmp-wrap", 40);
        rise(".gm-case, .gm-quote", ".gm-proof", 40);
        rise(".gm-fit-col", ".gm-fit", 40);
        rise(".gm-chips span", ".gm-chips", 16);
        gsap.from(".gm-cred-photo", { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.4, ease: EASE, scrollTrigger: once(".gm-cred-photo") });

        return () =>
          gsap.utils.toArray<HTMLElement>(".gm-count").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
      });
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
      <style dangerouslySetInnerHTML={{ __html: SERVICE_CSS + FC_CSS + PAUSE_OFFSCREEN_CSS }} />

      {/* S1. HERO (shared): copy beside the photo panel, "At a glance" strip underneath */}
      <ServiceHero data={F.hero} />

      {/* S1b. FEATURE IMAGE */}
      <div className="fc-feature">
        <div className="gm-wrap">
          <div className="fc-feature-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={F.feature.image} alt={F.feature.alt} loading="lazy" />
          </div>
        </div>
      </div>

      {/* S2. THE PROBLEM */}
      <section className="gm-sec" aria-labelledby="fc-p-title">
        <div className="gm-wrap">
          <Head id="fc-p-title" eyebrow={F.problem.eyebrow} title={F.problem.title} lead={F.problem.lead} />
          <div className="gm-pains">
            {F.problem.items.map((p, i) => (
              <div key={p.title} className="gm-pain">
                <span className="gm-pn">{pad(i)}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S2b. ONE LEADER */}
      <section className="gm-sec" style={{ paddingTop: 0 }} aria-labelledby="fc-hub-title">
        <div className="gm-wrap">
          <Head id="fc-hub-title" eyebrow={F.hub.eyebrow} title={F.hub.title} lead={F.hub.lead} />
          <div className="fc-hub">
            <div>
              <p className="fc-hub-h">{F.hub.inTitle}</p>
              <div className="fc-chips">
                {/* "on" is now toggled by useCycleClass, outside React (was: chipOn === i ? "on" : undefined) */}
                {F.hub.inputs.map((c) => (
                  <span key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="fc-core">
              <i className="l" aria-hidden="true" />
              <i className="r" aria-hidden="true" />
              <span>{F.hub.core.tag}</span>
              <b>{F.hub.core.title}</b>
              <em>{F.hub.core.body}</em>
            </div>
            <div>
              <p className="fc-hub-h">{F.hub.outTitle}</p>
              <ul className="fc-out">
                {F.hub.outputs.map((o) => (
                  <li key={o.k}>
                    <b>{o.k}</b>
                    <span>{o.v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* S3. WHAT'S INCLUDED */}
      <section className="gm-band" aria-labelledby="fc-w-title">
        <div className="gm-wrap">
          <div className="gm-band-card">
            <Head id="fc-w-title" eyebrow={F.included.eyebrow} title={F.included.title} lead={F.included.lead} />
            <div className="fc-inc">
              {F.included.items.map((c) => (
                <div key={c.title} className="fc-inc-card">
                  <svg className="fc-ic" viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[c.icon]}
                  </svg>
                  <h3 className="display">{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S3b. CREDENTIAL */}
      <section className="gm-cred" aria-labelledby="fc-cr-title">
        <div className="gm-wrap gm-cred-grid">
          <div>
            <p className="gm-cred-badge">
              <i aria-hidden="true" />
              {F.cred.badge}
            </p>
            <p className="gm-eyebrow light" style={{ marginTop: 32 }}>
              {F.cred.eyebrow}
            </p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="fc-cr-title">
                <Title parts={F.cred.title} />
              </span>
            </BlurReveal>
            <p className="gm-cred-lead">{F.cred.lead}</p>
            <div className="gm-cred-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={F.cred.image} alt={F.cred.imageAlt} loading="lazy" />
            </div>
          </div>
          <ul className="gm-cred-points">
            {F.cred.points.map((p, i) => (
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
      <section className="gm-sec grey" aria-labelledby="fc-h-title">
        <div className="gm-wrap">
          <Head id="fc-h-title" eyebrow={F.steps.eyebrow} title={F.steps.title} lead={F.steps.lead} />
          <ol className="gm-steps">
            {/* "on" is now toggled by useCycleClass, outside React (was: stepOn === i ? " on" : "") */}
            {F.steps.items.map((s) => (
              <li key={s.title} className={"dark" in s && s.dark ? "dark" : undefined}>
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
      <section className="gm-sec dark" id="models" aria-labelledby="fc-m-title">
        <div className="gm-wrap">
          <Head id="fc-m-title" light eyebrow={F.models.eyebrow} title={F.models.title} lead={F.models.lead} />
          <div className="gm-models">
            {F.models.items.map((m) => (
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
      <section className="gm-sec" aria-labelledby="fc-c-title">
        <div className="gm-wrap">
          <Head id="fc-c-title" eyebrow={F.compare.eyebrow} title={F.compare.title} lead={F.compare.lead} />
          <div className="gm-cmp-wrap">
            <table className="gm-cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="gm-sr">Criteria</span>
                  </th>
                  {F.compare.cols.map((c, i) => (
                    <th key={c} scope="col" className={i === 2 ? "us" : undefined}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {F.compare.rows.map((r) => (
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
      <section className="gm-sec dark" aria-labelledby="fc-r-title">
        <div className="gm-wrap gm-proof">
          <div>
            <p className="gm-eyebrow light">{F.proof.eyebrow}</p>
            <BlurReveal as="h2" className="gm-h2 display">
              <span id="fc-r-title">
                <Title parts={F.proof.title} />
              </span>
            </BlurReveal>
            <div className="gm-case">
              <div className="gm-case-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={F.proof.case.image} alt={F.proof.case.imageAlt} loading="lazy" />
              </div>
              <div>
                <p className="gm-tag">{F.proof.case.tag}</p>
                <h3 className="display">{F.proof.case.name}</h3>
                <p className="gm-big">
                  <Count text={F.proof.case.stat} />
                </p>
                <p className="gm-stat-l">{F.proof.case.body}</p>
                <a href={F.proof.case.href} target="_blank" rel="noopener noreferrer">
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
              {F.proof.quote.before}
              <mark>{F.proof.quote.highlight}</mark>
              {F.proof.quote.after}
            </blockquote>
            <figcaption>
              <span className="gm-face">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={F.proof.quote.photo} alt="" loading="lazy" />
              </span>
              <div>
                <b>{F.proof.quote.name}</b>
                <span>{F.proof.quote.role}</span>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* S8. WHO IT'S FOR */}
      <section className="gm-sec" aria-labelledby="fc-f-title">
        <div className="gm-wrap">
          <div className="gm-head" style={{ marginBottom: 36 }}>
            <div>
              <p className="gm-eyebrow">{F.fit.eyebrow}</p>
              <BlurReveal as="h2" className="gm-h2 display">
                <span id="fc-f-title">
                  <Title parts={F.fit.title} />
                </span>
              </BlurReveal>
            </div>
          </div>
          <div className="gm-fit">
            <div className="gm-fit-col yes">
              <h3 className="display">{F.fit.yesTitle}</h3>
              <ul>
                {F.fit.yes.map((y) => (
                  <li key={y}>{y}</li>
                ))}
              </ul>
            </div>
            <div className="gm-fit-col no">
              <h3 className="display">{F.fit.noTitle}</h3>
              <ul>
                {F.fit.no.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="gm-chips">
            {F.fit.industries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/** S10. Related services: after the FAQ, before Contact (as in the HTML). */
export function FractionalCmoRelated() {
  return (
    <section className="gm gm-sec" aria-labelledby="fc-rel-title">
      <div className="gm-wrap">
        <div className="gm-head" style={{ marginBottom: 32 }}>
          <h2 className="gm-h2 small display" id="fc-rel-title">
            {F.related.title}
          </h2>
        </div>
        <div className="gm-related">
          {F.related.items.map((r) => (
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
