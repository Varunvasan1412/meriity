"use client";
// 27 Nov: case-study links now open our own /case-studies pages in the same tab (they used to open meriity.com in a new tab: target="_blank" removed).
import { useRef } from "react";
import { proof } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";

// "Proof, not promises." with the design from meriity-homepage.html: four big stats, four
// case-study cards and "In their words" (one featured quote, three smaller ones), on black.
// Our motion on top: the heading blurs in, the stats count up, cards and quotes rise in.
// Styles live here so they apply even when the global CSS pipeline is stale.
const CSS = `
.pf { background: #0E0E10; color: #fff; padding: 96px 0; }
.pf-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 56px; margin-bottom: 56px; }
.pf-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.pf-all { font-size: 20px; font-weight: 700; text-decoration: underline; text-underline-offset: 6px; transition: color .3s; }
.pf-all:hover { color: #FB4B51; }

.pf-stats { margin: 0 0 72px; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; }
.pf-stats li { border-bottom: 1px solid #2A2A30; padding-bottom: 32px; display: flex; flex-direction: column; gap: 14px; }
.pf-stats li::before { content: ""; width: 22px; height: 22px; background: #FB4B51; display: block; margin-bottom: 28px; }
.pf-stats li:nth-child(odd)::before { background: #2A2A30; }
.pf-stats b { font-size: 84px; line-height: .9; font-weight: 900; letter-spacing: -4px; color: #fff; font-variant-numeric: tabular-nums; }
.pf-stats b span { color: #FB4B51; }
.pf-stats p { margin: 0; font-size: 19px; line-height: 1.45; color: #B9B6C2; }

.pf-cases { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.pf-case { background: #1A1A1E; border: 1px solid #2A2A30; border-radius: 26px; padding: 32px; display: flex; flex-direction: column; gap: 16px;
  /* Hover lift uses "translate", not "transform": transform belongs to the rise-in animation, and
     transitioning it made the scroll animation stall partway (the Magic Frames card sat ~55px low). */
  transition: border-color .4s, translate .6s cubic-bezier(.16,1,.3,1); }
/* .pf-case:hover { border-color: #3A3A42; translate: 0 -4px; } */
.pf-case:hover { border-color: #3A3A42; }
.pf-shot img { transition: scale .9s cubic-bezier(.16,1,.3,1); }
.pf-case:hover .pf-shot img { scale: 1.03; }
.pf-shot { aspect-ratio: 16 / 10; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 8px; padding: 20px; text-align: center; font-size: 14px; line-height: 1.45; color: #B9B6C2;
  border: 1.5px dashed #4A4752; background: repeating-linear-gradient(135deg, #1F1F24 0 14px, #26262C 14px 28px); }
.pf-shot b { font-size: 12px; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.pf-shot img { width: 100%; height: 100%; object-fit: cover; }
.pf-shot.has-photo { padding: 0; border: 0; background: none; }
.pf-tag { font-size: 14px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.pf-case h3 { margin: 0; font-size: 44px; line-height: 1; letter-spacing: -1.5px; }
.pf-statrow { display: flex; align-items: baseline; gap: 18px; flex-wrap: wrap; margin-top: 4px; }
.pf-stat { font-size: 96px; line-height: .9; font-weight: 900; letter-spacing: -4px; color: #FB4B51; font-variant-numeric: tabular-nums; }
.pf-slabel { font-size: 18px; line-height: 1.35; color: #E4E1EA; max-width: 240px; }
.pf-metrics { margin: 6px 0 0; padding: 16px 0 0; list-style: none; border-top: 1px solid #2E2E35; display: flex; flex-direction: column; gap: 8px; }
.pf-metrics li { font-size: 17px; color: #C9C6D1; padding-left: 22px; position: relative; }
/* .pf-metrics li::before { ... top: .55em; ... } sat ~2px below the line's middle (testers, 1 Dec). Now centred on the first line. */
.pf-metrics li { line-height: 1.5; }
.pf-metrics li::before { content: ""; position: absolute; left: 0; top: calc(.75em - 5px); top: calc(.5lh - 5px); width: 10px; height: 10px; background: #FB4B51; }
.pf-foot { margin-top: auto; padding-top: 18px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; }
.pf-chips { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
.pf-chips li { border: 1px solid #3A3A42; border-radius: 999px; padding: 6px 12px; font-size: 13px; font-weight: 600; color: #D6D3E0; }
.pf-caselink { font-weight: 700; font-size: 17px; color: #fff; text-decoration: underline; text-underline-offset: 5px; transition: color .3s; }
.pf-caselink:hover { color: #FB4B51; }

.pf-testi { margin-top: 96px; border-top: 1px solid #2A2A30; padding-top: 72px; }
.pf-feature { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 32px; }
.pf-q { font-size: 120px; line-height: .8; font-weight: 900; color: #FB4B51; }
.pf-feature blockquote { margin: 0; font-size: 28px; line-height: 1.22; font-weight: 500; letter-spacing: -1px; color: #E4E1EA; }
.pf-feature mark { background: none; color: #fff; font-weight: 700; box-shadow: inset 0 -.12em 0 rgba(251,75,81,.75); }
.pf-feature figcaption { margin-top: 44px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 20px; }
.pf-who b { display: block; font-size: 20px; color: #fff; }
.pf-who span { font-size: 16px; color: #B9B6C2; }
.pf-face { flex: none; width: 72px; height: 72px; border-radius: 50%; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 4px; text-align: center; font-size: 10px; color: #B9B6C2;
  border: 1.5px dashed #4A4752; background: repeating-linear-gradient(135deg, #1F1F24 0 14px, #26262C 14px 28px); }
.pf-face b { font-size: 9px; letter-spacing: 1px; text-transform: uppercase; color: #FF8A8E; }
.pf-face img { width: 100%; height: 100%; object-fit: cover; }
.pf-face.has-photo { padding: 0; border: 0; background: none; }
.pf-face.sm { width: 52px; height: 52px; font-size: 9px; }
.pf-worked { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
.pf-worked li { border: 1px solid #3A3A42; border-radius: 999px; padding: 8px 14px; font-size: 14px; font-weight: 600; color: #D6D3E0; }
.pf-minor { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; margin-top: 72px; padding-top: 56px; border-top: 1px solid #2A2A30; }
.pf-minor figure { margin: 0; display: flex; flex-direction: column; gap: 22px; }
.pf-q.sm { font-size: 90px; line-height: .55; }
.pf-minor blockquote { margin: 0; font-size: 21px; line-height: 1.55; color: #D6D3E0; }
.pf-minor figcaption { display: flex; align-items: center; gap: 14px; }

/* "In their words" (updated HTML): an intro column, a featured navy quote across two columns, then three
   smaller quote cards, each with the client's industry, what we delivered and a case-study link. */
.vc-wrap { margin-top: 72px; border-top: 1px solid #2A2A30; padding-top: 56px; }
.vc-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.vc-intro { display: flex; flex-direction: column; gap: 14px; }
.vc-intro h3 { margin: 0; font-size: clamp(2rem, 3vw, 2.6rem); line-height: 1.02; letter-spacing: -.035em; color: #fff; text-wrap: balance; }
.vc-intro p { margin: 0; font-size: 16px; line-height: 1.55; color: #B9B6C2; }
.vc-cta { align-self: flex-start; font-weight: 700; border-bottom: 1.5px solid #FB4B51; padding-bottom: 2px; transition: color .3s; }
.vc-cta:hover { color: #FF8A8E; }
.vc { position: relative; margin: 0; display: flex; flex-direction: column; gap: 16px; padding: 24px; border-radius: 22px; min-width: 0;
  background: #1A1A1E; border: 1px solid #2A2A30; overflow: hidden; transition: border-color .35s; }
/* Previous hover: a coral bar ran across the top. Replaced by the shared spotlight (.sl):
.vc::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: #FB4B51;
  transform: scaleX(0); transform-origin: left; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.vc:hover::before { transform: scaleX(1); } */
.vc:hover { border-color: #3A3A42; }
.vc-ind { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.vc blockquote { margin: 0; flex: 1; font-size: 16px; line-height: 1.6; color: #E4E1EA; }
.vc-svc { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
.vc-svc li { border: 1px solid #3A3A42; border-radius: 999px; padding: 5px 11px; font-size: 12.5px; font-weight: 600; color: #D6D3E0; }
.vc figcaption { display: flex; align-items: center; gap: 12px; }
.vc-who { min-width: 0; }
.vc-who b { display: block; font-size: 15px; color: #fff; }
.vc-who span { display: block; font-size: 13px; color: #B9B6C2; }
.vc-link { margin-left: auto; flex: none; font-size: 14px; font-weight: 700; color: #fff; text-decoration: underline; text-decoration-color: #FB4B51;
  text-underline-offset: 4px; transition: color .3s; }
.vc-link:hover { color: #FF8A8E; }
.vc-feature { background: linear-gradient(135deg, #0B3A70 0%, #093160 100%); border-color: rgba(255,255,255,.12); }
.vc-feature:hover { border-color: rgba(255,255,255,.24); }
.vc-mark { position: absolute; right: 24px; top: -10px; font-size: 140px; line-height: 1; font-weight: 900; color: rgba(251,75,81,.35); pointer-events: none; }
.vc-feature blockquote { font-size: clamp(1.2rem, 1.9vw, 1.65rem); line-height: 1.32; font-weight: 500; letter-spacing: -.02em; color: #E4E8F2; max-width: 92%; }
.vc-feature mark { background: none; color: #fff; font-weight: 700; box-shadow: inset 0 -.12em 0 rgba(251,75,81,.8); }
.vc-feature .vc-who span { color: #C7CFE0; }
.vc-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.16); }
.vc-foot .vc-link { margin-left: 0; }
@media (min-width: 761px) {
  .vc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  .vc-intro, .vc-feature { grid-column: span 2; }
  .vc { padding: 28px; }
  .vc-feature { padding: 36px 40px; }
  .vc-mark { font-size: 180px; right: 28px; }
}
@media (min-width: 1101px) {
  .vc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .vc-intro { grid-column: auto; padding-right: 16px; }
  .vc-intro .vc-cta { margin-top: auto; }
}

@media (min-width: 761px) {
  .pf { padding: 120px 0; }
  .pf-stats b { font-size: 120px; letter-spacing: -5px; }
  .pf-feature { grid-template-columns: 120px minmax(0, 1fr); }
  .pf-q { font-size: 200px; }
  .pf-q.sm { font-size: 90px; }
  .pf-feature blockquote { font-size: 44px; letter-spacing: -1.2px; }
  .pf-worked { margin-left: auto; }
}
@media (min-width: 1101px) {
  .pf-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .pf-cases { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pf-minor { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
`;

const Face = ({ photo, label, small }: { photo: string; label?: string; small?: boolean }) => (
  <span className={`pf-face${small ? " sm" : ""}${photo ? " has-photo" : ""}`}>
    {photo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo} alt="" loading="lazy" />
    ) : (
      <>
        <b>Photo</b>
        {label}
      </>
    )}
  </span>
);

/** "300+" → a counting number plus its fixed suffix ("+", "×"). Text that isn't a number stays as it is. */
const StatCount = ({ text }: { text: string }) => {
  const m = text.match(/^([^\d]*)(\d+)(.*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="pf-cnum" data-value={m[2]}>
        {m[2]}
      </span>
      {m[3]}
    </>
  );
};

export default function Proof() {
  const scope = useRef<HTMLElement>(null);
  const t = proof.testimonials;
  useSpotlight(scope);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string | Element, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        // Stats rise in and count up to their value.
        gsap.from(".pf-stats li", { y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, scrollTrigger: once(".pf-stats") });
        gsap.utils.toArray<HTMLElement>(".pf-num").forEach((el) => {
          const end = Number(el.dataset.value || 0);
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: once(".pf-stats"),
            onUpdate: () => {
              el.textContent = String(Math.round(o.v));
            },
          });
        });
        // gsap.from(".pf-case", { y: 60, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, scrollTrigger: once(".pf-cases") });
        // Same rise-in, but it clears its transform when done so no card can be left offset.
        gsap.from(".pf-case", { y: 60, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, clearProps: "transform,opacity", scrollTrigger: once(".pf-cases") });
        // Each card's headline number (5×, 300+, 400+, 250+) counts up from 0 as the card comes into view,
        // as in meriity-homepage.html (1.5s, easing out).
        gsap.utils.toArray<HTMLElement>(".pf-cnum").forEach((el) => {
          const end = Number(el.dataset.value || 0);
          const o = { v: 0 };
          el.textContent = "0";
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: once(el.closest(".pf-case") ?? el, "top 70%"),
            onUpdate: () => {
              el.textContent = String(Math.round(o.v));
            },
          });
        });
        // "In their words" (updated HTML): the intro and cards rise in, one after another.
        gsap.from(".vc-grid > *", { y: 40, opacity: 0, duration: 1.05, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".vc-grid") });
        // The previous testimonials layout is switched off, so only animate it if it's on the page.
        if (scope.current?.querySelector(".pf-testi")) {
          gsap.from(".pf-feature > *", { y: 40, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, scrollTrigger: once(".pf-testi") });
          gsap.from(".pf-minor figure", { y: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.12, scrollTrigger: once(".pf-minor") });
        }
        // If motion is switched off later, put the real numbers back.
        return () =>
          gsap.utils.toArray<HTMLElement>(".pf-cnum").forEach((el) => {
            el.textContent = el.dataset.value || el.textContent;
          });
      });
    },
    { scope },
  );

  return (
    <section id="results" ref={scope} aria-labelledby="proof-title" className="pf">
      <style dangerouslySetInnerHTML={{ __html: CSS + SPOTLIGHT_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="pf-head">
          <div>
            <p className="pf-eyebrow">{proof.kicker}</p>
            <BlurReveal as="h2" className="display text-[clamp(2.75rem,6vw,5.375rem)] text-white">
              <span id="proof-title">
                {proof.title[0]} <span className="text-coral">{proof.title[1]}</span>
              </span>
            </BlurReveal>
          </div>
          <a className="pf-all display" href={proof.allLink.href}>
            {proof.allLink.label} &#8599;
          </a>
        </div>

        <ul className="pf-stats">
          {proof.stats.map((s) => (
            <li key={s.body}>
              <b className="display">
                <span className="pf-num" data-value={s.value} style={{ color: "#fff" }}>
                  {s.value}
                </span>
                {s.suffix ? <span>{s.suffix}</span> : null}
              </b>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>

        <div className="pf-cases">
          {proof.cases.map((c) => (
            <article key={c.name} className="pf-case sl sl-dark">
              <div className={`pf-shot${c.shot ? " has-photo" : ""}`}>
                {c.shot ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.shot} alt={c.shotLabel} loading="lazy" />
                ) : (
                  <>
                    <b>Screenshot</b>
                    {c.shotLabel}
                  </>
                )}
              </div>
              <span className="pf-tag">{c.tag}</span>
              <h3 className="display">{c.name}</h3>
              <div className="pf-statrow">
                {/* <span className="pf-stat display">{c.stat}</span> */}
                <span className="pf-stat display">
                  <StatCount text={c.stat} />
                </span>
                <span className="pf-slabel">{c.statLabel}</span>
              </div>
              <ul className="pf-metrics">
                {c.metrics.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <div className="pf-foot">
                <ul className="pf-chips">
                  {c.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="pf-caselink display" href={c.href}>
                  {proof.caseLinkLabel} &#8599;
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* "In their words", updated HTML: intro, featured quote and three smaller cards with industry,
            services and case-study links. */}
        <div className="vc-wrap">
          <div className="vc-grid">
            <div className="vc-intro">
              <p className="pf-eyebrow" style={{ margin: 0 }}>{t.kicker}</p>
              <h3 className="display">
                {t.title[0]} <span className="text-coral">{t.title[1]}</span>
              </h3>
              <p>{t.intro}</p>
              <a className="vc-cta" href={t.cta.href}>
                {t.cta.label} &rarr;
              </a>
            </div>
            <figure className="vc vc-feature sl sl-dark">
              <span className="vc-mark display" aria-hidden>
                &ldquo;
              </span>
              <span className="vc-ind">{t.feature.industry}</span>
              <blockquote>
                {t.feature.before}
                <mark>{t.feature.highlight}</mark>
                {t.feature.after}
              </blockquote>
              <div className="vc-foot">
                <figcaption>
                  <Face photo={t.feature.photo} label={t.feature.photoLabel} small />
                  <span className="vc-who">
                    <b>{t.feature.name}</b>
                    <span>{t.feature.role}</span>
                  </span>
                </figcaption>
                <ul className="vc-svc" aria-label="What we delivered">
                  {t.feature.worked.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <a className="vc-link" href={t.feature.href}>
                  {t.caseLabel} <span aria-hidden>&rarr;</span>
                </a>
              </div>
            </figure>
            {t.minor.map((m) => (
              <figure key={m.name} className="vc sl sl-dark">
                <span className="vc-ind">{m.industry}</span>
                <blockquote>{m.quote}</blockquote>
                <ul className="vc-svc" aria-label="What we delivered">
                  {m.services.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <figcaption>
                  <Face photo={m.photo} small />
                  <span className="vc-who">
                    <b>{m.name}</b>
                    <span>{m.role}</span>
                  </span>
                  <a className="vc-link" href={m.href} aria-label={`Read the ${m.name.split(" ")[0]} case study`}>
                    {t.caseShort} <span aria-hidden>&rarr;</span>
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Previous "In their words" layout: switched off, not deleted. */}
        {false && (
        <div className="pf-testi">
          <p className="pf-eyebrow">{t.kicker}</p>
          <figure className="pf-feature">
            <span className="pf-q display" aria-hidden>
              &ldquo;
            </span>
            <div>
              <blockquote className="display">
                {t.feature.before}
                <mark>{t.feature.highlight}</mark>
                {t.feature.after}
              </blockquote>
              <figcaption>
                <Face photo={t.feature.photo} label={t.feature.photoLabel} />
                <div className="pf-who">
                  <b className="display">{t.feature.name}</b>
                  <span>{t.feature.role}</span>
                </div>
                <ul className="pf-worked" aria-label="What we deliver">
                  {t.feature.worked.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </figcaption>
            </div>
          </figure>

          <div className="pf-minor">
            {t.minor.map((m) => (
              <figure key={m.name}>
                <span className="pf-q sm display" aria-hidden>
                  &ldquo;
                </span>
                <blockquote>{m.quote}</blockquote>
                <figcaption>
                  <Face photo={m.photo} small />
                  <div className="pf-who">
                    <b className="display">{m.name}</b>
                    <span>{m.role}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
