"use client";
import { useRef } from "react";
import { framework } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import { useCycleClass } from "@/components/motion/perf";
import BlurReveal from "@/components/motion/BlurReveal";

/**
 * "Four stages. One direction." All four stage cards now sit in one row on desktop, so nothing
 * scrolls sideways and the last card is visible straight away (2 columns on tablet, 1 on phones).
 * The section has the same top and bottom spacing as the other sections at every screen size.
 * Our motion stays: the heading blurs in, the coral rule fills, cards rise in and their numbers
 * roll up. The previous sticky horizontal-track version is kept in FrameworkOld.tsx.
 * Styles live here so they apply even if the global CSS pipeline is stale.
 */
const CSS = `
.fw { padding: 96px 0; }
.fw-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
.fw-rule { margin-top: 48px; height: 1px; background: rgba(16,16,16,.1); }
.fw-progress { height: 1px; background: #FB4B51; transform-origin: left center; }
.fw-grid { margin: 32px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.fw-card { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; min-height: 280px; border-radius: 16px; padding: 28px; }
.fw-num { font-size: clamp(3.5rem, 5vw, 5.25rem); line-height: .9; }
.fw-card h3 { font-size: clamp(1.6rem, 2vw, 2.1rem); }
.fw-card p { margin-top: 12px; font-size: 16px; line-height: 1.6; }
/* Updated HTML: no dark last card. The coral line now grows with the scroll, and each stage's number
   turns coral as the line reaches it (colour only, so nothing re-lays out). */
.fw-card { border: 1px solid transparent; transition: border-color .6s cubic-bezier(.16,1,.3,1); }
.fw-num { transition: color .6s cubic-bezier(.16,1,.3,1); }
.fw-card.is-on { border-color: rgba(251,75,81,.35); }
.fw-card.is-on .fw-num { color: #FB4B51; }
@media (min-width: 640px) { .fw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 761px) { .fw { padding: 120px 0; } }
@media (min-width: 1024px) {
  .fw-head { grid-template-columns: 1.2fr 1fr; align-items: end; gap: 32px; }
  .fw-rule { margin-top: 56px; }
  .fw-grid { margin-top: 36px; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
  .fw-card { min-height: 340px; padding: 32px 28px; }
}
/* Short laptop screens (14-inch): a little tighter so the heading and all four cards fit in one view. */
@media (min-width: 1024px) and (max-height: 860px) {
  .fw-rule { margin-top: 40px; }
  .fw-grid { margin-top: 28px; }
  .fw-card { min-height: 290px; gap: 28px; padding: 26px 24px; }
  .fw-num { font-size: clamp(3.25rem, 4.4vw, 4.5rem); }
}
`;

/** Card layout (four tall cards): replaced by the HTML's process line below. Kept, no longer used. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function FrameworkCards() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        // Before the updated HTML the line filled once, on its own:
        // gsap.fromTo(".fw-progress", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: EASE, scrollTrigger: once(".fw-rule", "top 90%") });
        // Now it follows the scroll through the stages, and each stage lights up as the line reaches it.
        const cards = gsap.utils.toArray<HTMLElement>(".fw-card");
        let lit = -1;
        const light = (n: number) => {
          if (n === lit) return;
          lit = n;
          cards.forEach((c, k) => c.classList.toggle("is-on", k <= n));
        };
        gsap.fromTo(
          ".fw-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".fw-grid",
              start: "top 85%",
              end: "bottom 55%",
              scrub: 0.6,
              onUpdate: (st) => light(st.progress <= 0.02 ? -1 : Math.min(cards.length - 1, Math.floor(st.progress * cards.length))),
            },
          },
        );
        gsap.from(".fw-card", { y: 60, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, scrollTrigger: once(".fw-grid") });
        gsap.from(".fw-num", { yPercent: 100, duration: 1.1, ease: EASE, stagger: 0.1, delay: 0.15, scrollTrigger: once(".fw-grid") });
      });
    },
    { scope },
  );

  return (
    <section id="framework" ref={scope} className="fw relative bg-mist">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mx-auto w-full max-w-[1340px] px-4">
        <div className="fw-head">
          <div>
            <p className="label text-coral" style={{ marginBottom: 18 }}>{framework.kicker}</p>
            <BlurReveal className="display text-[clamp(2.75rem,6vw,5.375rem)] text-ink">
              {framework.title[0]} <span className="text-coral">{framework.title[1]}</span>
            </BlurReveal>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink-soft">{framework.intro}</p>
        </div>

        <div className="fw-rule">
          <div className="fw-progress" />
        </div>

        <ol className="fw-grid">
          {framework.stages.map((s, i) => {
            // The updated HTML drops the dark last card: every stage is light now.
            // const last = i === framework.stages.length - 1;
            const last = false;
            return (
              <li key={s.name} className={`fw-card ${last ? "bg-night text-on-dark" : "bg-ground text-ink"}`}>
                <div className="overflow-hidden">
                  <span className={`fw-num display tabular block ${last ? "text-coral" : "text-stone"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="display">{s.name}</h3>
                  <p className={last ? "text-on-dark-soft" : "text-ink-soft"}>{s.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/*
 * Updated HTML ("Four stages. One direction."): a slim process line instead of tall cards. Four numbered
 * circles on one line, each with its stage name and line underneath. The stages light up in turn (every 1.7s,
 * as in the HTML): the active circle fills coral, the ones before it keep a coral ring, and a coral line runs
 * along the track to the active stage. Tablets: two columns without the track. Phones: a vertical timeline.
 * Our motion on entry: the heading blurs in, the track draws across, the circles pop in and the text rises.
 * The cycle runs outside React and only while the section is on screen (useCycleClass).
 */
const LINE_CSS = `
.fw2 { padding: 96px 0; }
.fw2-head { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; }
.fw2-wrap { position: relative; margin-top: 48px; }
.fw2-steps { position: relative; margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); }
.fw2-steps li { position: relative; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; padding-bottom: 28px; }
/* Phones: a short connector between circles. */
.fw2-steps li:not(:last-child)::after { content: ""; position: absolute; left: 21px; top: 44px; bottom: 0; width: 2px; background: #D9D7DE; }
.fw2-n { position: relative; z-index: 2; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  background: #fff; border: 2px solid #101010; font-size: 14px; font-weight: 800; color: #101010;
  transition: background-color .45s, border-color .45s, color .45s, scale .45s cubic-bezier(.16,1,.3,1); }
.fw2-steps h3 { margin: 8px 0 8px; font-size: 24px; line-height: 1.1; letter-spacing: -.02em; color: #101010; transition: color .35s; }
.fw2-steps p { margin: 0; max-width: 34ch; font-size: 15px; line-height: 1.55; color: #5A5664; }
/* Lit states */
.fw2-steps li.active .fw2-n { background: #FB4B51; border-color: #FB4B51; color: #fff; scale: 1.08; }
.fw2-steps li.active h3 { color: #B8323A; }
.fw2-steps[data-on="1"] li:nth-child(-n+1) .fw2-n,
.fw2-steps[data-on="2"] li:nth-child(-n+2) .fw2-n,
.fw2-steps[data-on="3"] li:nth-child(-n+3) .fw2-n { border-color: #FB4B51; color: #B8323A; }
/* Track and coral fill: wide screens only. */
.fw2-track, .fw2-fill { display: none; }
@media (min-width: 641px) {
  .fw2-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 32px; }
  .fw2-steps li { display: block; padding: 0; }
  .fw2-steps li::after { display: none; }
  .fw2-steps h3 { margin-top: 22px; }
}
@media (min-width: 761px) { .fw2 { padding: 120px 0; } }
@media (min-width: 1024px) { .fw2-head { grid-template-columns: 1.2fr 1fr; align-items: end; gap: 32px; } .fw2-wrap { margin-top: 64px; } }
@media (min-width: 1101px) {
  .fw2-steps { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; }
  .fw2-steps li { padding-right: 8px; }
  .fw2-track, .fw2-fill { display: block; position: absolute; top: 21px; left: 22px; height: 2px; border-radius: 2px; pointer-events: none; }
  .fw2-track { right: 22px; background: #D9D7DE; transform-origin: left center; }
  /* From the first circle to the last: three column steps of (column + gap). */
  .fw2-fill { z-index: 1; width: calc((100% + 32px) * .75); background: #FB4B51; transform-origin: left center; transform: scaleX(0);
    transition: transform .9s cubic-bezier(.4,0,.2,1); }
  .fw2-steps[data-on="1"] ~ .fw2-fill { transform: scaleX(.3334); }
  .fw2-steps[data-on="2"] ~ .fw2-fill { transform: scaleX(.6667); }
  .fw2-steps[data-on="3"] ~ .fw2-fill { transform: scaleX(1); }
}
@media (min-width: 1024px) and (max-height: 860px) { .fw2 { padding: 96px 0; } .fw2-wrap { margin-top: 48px; } }
`;

export default function Framework() {
  const scope = useRef<HTMLElement>(null);
  useCycleClass(scope, ".fw2-steps", "li", 1700, "active");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".fw2-wrap", start: "top 85%", toggleActions: "play none none none" } });
        tl.from(".fw2-track", { scaleX: 0, duration: 1.4, ease: EASE }, 0)
          .from(".fw2-n", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.8)", stagger: 0.12, clearProps: "transform,opacity" }, 0.1)
          .from(".fw2-steps h3, .fw2-steps p", { y: 22, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.05 }, 0.25);
      });
    },
    { scope },
  );

  return (
    <section id="framework" ref={scope} className="fw2 relative bg-mist">
      <style dangerouslySetInnerHTML={{ __html: LINE_CSS }} />
      <div className="mx-auto w-full max-w-[1340px] px-4">
        <div className="fw2-head">
          <div>
            <p className="label text-coral" style={{ marginBottom: 18 }}>{framework.kicker}</p>
            <BlurReveal className="display text-[clamp(2.75rem,6vw,5.375rem)] text-ink">
              {framework.title[0]} <span className="text-coral">{framework.title[1]}</span>
            </BlurReveal>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink-soft">{framework.intro}</p>
        </div>

        <div className="fw2-wrap">
          <span className="fw2-track" aria-hidden />
          <ol className="fw2-steps">
            {framework.stages.map((st, i) => (
              <li key={st.name}>
                <span className="fw2-n tabular">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display">{st.name}</h3>
                  <p>{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <span className="fw2-fill" aria-hidden />
        </div>
      </div>
    </section>
  );
}
