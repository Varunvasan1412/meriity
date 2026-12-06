"use client";
import { useRef } from "react";
import { partner, leadership as L } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

// "A growth partner, not another vendor." with the design from meriity-homepage.html:
// big heading + founder photo and story on the left, four differentiators (2x2, ink top rule)
// on the right. Our motion on top: heading blurs in, founder and differentiators rise in,
// and each top rule draws across. Styles live here so they apply even if the global CSS is stale.
const CSS = `
.pa { background: #fff; padding: 96px 0; }
.pa-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 56px; align-items: start; }
/* Same as the HTML's .pgrid .h2: 92px / .97 / -3.6px (52px under 760px). */
.pa .pa-title { margin: 0; font-size: 92px; line-height: .97; letter-spacing: -3.6px; font-weight: 900; color: #101010; }
.pa-founder { margin-top: 36px; display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }
.pa-founder p { margin: 0; flex: 1 1 260px; font-size: 20px; line-height: 1.55; color: #2B2833; }
.pa-founder p b { color: #101010; }
.pa-ph { flex: none; width: 220px; aspect-ratio: 4 / 5; border-radius: 20px; overflow: hidden; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 8px; padding: 18px; text-align: center; font-size: 14px; line-height: 1.45; color: #5A5664;
  border: 1.5px dashed #C9C6D1; background: repeating-linear-gradient(135deg, #F4F3F6 0 14px, #ECEBEF 14px 28px); }
.pa-ph b { font-size: 12px; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.pa-ph img { width: 100%; height: 100%; object-fit: cover; }
.pa-ph.has-photo { padding: 0; border: 0; background: none; }
.pa-diffs { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.pa-diff { position: relative; padding-top: 26px; }
.pa-rule { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #101010; transform-origin: left center; }
.pa .pa-diff h3 { line-height: 1.05; margin: 0 0 10px; font-size: 32px; line-height: 1.05; font-weight: 900; letter-spacing: -1.1px; color: #101010; }
.pa-diff p { margin: 0; font-size: 17px; line-height: 1.55; color: #5A5664; }
@media (min-width: 761px) {
  .pa { padding: 120px 0; }
  .pa-diffs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1101px) {
  .pa-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 64px; }
  .pa-founder { flex-wrap: nowrap; }
}
@media (max-width: 760px) {
  .pa .pa-title { font-size: 52px; letter-spacing: -2px; }
}
`;

/** Previous layout (founder photo and story, 2×2 differentiators): kept, no longer used. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function PartnerOld() {
  const scope = useRef<HTMLElement>(null);
  const f = partner.founder;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        gsap.from(".pa-founder > *", { y: 40, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, scrollTrigger: once(".pa-founder") });
        gsap.from(".pa-rule", { scaleX: 0, duration: 1.2, ease: EASE, stagger: 0.1, scrollTrigger: once(".pa-diffs") });
        gsap.from(".pa-diff > :not(.pa-rule)", { y: 30, opacity: 0, duration: 1, ease: EASE, stagger: 0.06, scrollTrigger: once(".pa-diffs") });
      });
    },
    { scope },
  );

  return (
    <section id="about" ref={scope} aria-labelledby="partner-title" className="pa">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mx-auto max-w-[1340px] px-4 pa-grid">
        <div>
          <BlurReveal as="h2" className="pa-title display">
            <span id="partner-title">
              {partner.title[0]} <span className="text-coral">{partner.title[1]}</span>
            </span>
          </BlurReveal>
          <div className="pa-founder">
            <div className={`pa-ph${partner.photo ? " has-photo" : ""}`}>
              {partner.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={partner.photo} alt={partner.photoLabel} loading="lazy" />
              ) : (
                <>
                  <b>Photo · 4:5</b>
                  {partner.photoLabel}
                </>
              )}
            </div>
            <p>
              {f.before}
              <b>{f.bold}</b>
              {f.after}
            </p>
          </div>
        </div>
        <div className="pa-diffs">
          {partner.diffs.map((d) => (
            <div key={d.title} className="pa-diff">
              <span className="pa-rule" aria-hidden="true" />
              <h3 className="display">{d.title}</h3>
              <p>{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/*
 * Updated HTML ("Our leadership"): heading, a bold lead and body on the left, the team photo on the
 * right at the same height, then "How we operate" as four numbered principles across under an ink rule.
 * Our motion: heading blurs in, copy and photo rise in, the rule draws across and the principles follow.
 */
const LEAD_CSS = `
.ld { background: #fff; padding: 96px 0; }
.ld-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 36px; }
.ld-copy { display: flex; flex-direction: column; justify-content: center; }
.ld .ld-title { margin: 0 0 28px; font-size: clamp(2.6rem, 5.4vw, 4.75rem); line-height: .97; letter-spacing: -.04em; font-weight: 900; color: #101010; }
.ld-lead { margin: 0; font-size: clamp(1.15rem, 1.6vw, 1.45rem); line-height: 1.45; font-weight: 500; letter-spacing: -.01em; color: #2B2833; }
.ld-lead strong { display: block; margin-bottom: 6px; font-weight: 800; color: #101010; }
.ld-body { margin: 18px 0 0; max-width: 620px; font-size: 17px; line-height: 1.65; color: #5A5664; }
.ld-photo { position: relative; width: 100%; aspect-ratio: 4 / 3; border-radius: 22px; overflow: hidden; background: #ECEBEF; }
.ld-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ld-ops { margin-top: 56px; }
.ld-k { margin: 0 0 4px; font-size: 13px; font-weight: 800; letter-spacing: .15em; text-transform: uppercase; color: #C4323A; }
.ld-rule { height: 2px; background: #101010; transform-origin: left center; }
.ld-list { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); }
.ld-list li { padding: 18px 0; border-bottom: 1px solid #E4E2E8; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 14px; }
.ld-n { font-size: 14px; font-weight: 800; color: #C4323A; padding-top: 5px; }
.ld-list h3 { margin: 0 0 4px; font-size: 22px; line-height: 1.1; letter-spacing: -.02em; color: #101010; }
.ld-list p { margin: 0; font-size: 15px; line-height: 1.55; color: #5A5664; }
@media (min-width: 761px) {
  .ld { padding: 120px 0; }
  .ld-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 32px; }
  .ld-list li { display: block; padding: 22px 0 0; border: 0; }
  .ld-n { display: block; padding: 0 0 10px; }
}
@media (min-width: 1101px) {
  .ld-grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 64px; align-items: stretch; }
  .ld-photo { aspect-ratio: auto; height: 100%; min-height: 420px; }
  .ld-list { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1024px) and (max-height: 860px) { .ld { padding: 96px 0; } .ld-photo { min-height: 360px; } .ld-ops { margin-top: 44px; } }
`;

export default function Partner() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        gsap.from(".ld-copy > p", { y: 30, opacity: 0, duration: 1.05, ease: EASE, stagger: 0.12, scrollTrigger: once(".ld-grid") });
        gsap.from(".ld-photo", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".ld-grid") });
        gsap.from(".ld-rule", { scaleX: 0, duration: 1.3, ease: EASE, scrollTrigger: once(".ld-ops", "top 88%") });
        gsap.from(".ld-list li", { y: 30, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.15, scrollTrigger: once(".ld-ops", "top 88%") });
      });
    },
    { scope },
  );

  return (
    <section id="about" ref={scope} aria-labelledby="partner-title" className="ld">
      <style dangerouslySetInnerHTML={{ __html: LEAD_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="ld-grid">
          <div className="ld-copy">
            <p className="label text-coral" style={{ marginBottom: 18 }}>{L.kicker}</p>
            <BlurReveal as="h2" className="ld-title display">
              <span id="partner-title">
                {partner.title[0]} <span className="text-coral">{partner.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="ld-lead">
              <strong>{L.leadBold}</strong> {L.lead}
            </p>
            <p className="ld-body">{L.body}</p>
          </div>
          <div className="ld-photo">
            {partner.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={partner.photo} alt={partner.photoLabel} loading="lazy" />
            ) : null}
          </div>
        </div>

        <div className="ld-ops">
          <p className="ld-k">{L.opsLabel}</p>
          <div className="ld-rule" />
          <ol className="ld-list">
            {partner.diffs.map((d, i) => (
              <li key={d.title}>
                <span className="ld-n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display">{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
