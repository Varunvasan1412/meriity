"use client";
import { Fragment, useRef, type ReactNode } from "react";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

/**
 * Shared hero for the service pages (Growth Marketing, Fractional CMO, …).
 *
 * Why it exists: with the photo behind the copy and the "At a glance" card on the right, the card covered the
 * photo and faces ended up behind the heading. Here the photo gets its own rounded panel beside the copy, so it
 * is always clearly visible, and "At a glance" becomes a glass strip directly under the hero.
 *
 * The hero (copy + photo + statement line) fills one screen on laptops and desktops, including short and zoomed
 * screens: every size scales with the screen height as well as its width.
 * Motion: photo panel opens upwards with a slow settle, title resolves from blur, copy rises, strip cells stagger in.
 *
 * Optional: pass `aside` to put something else in the photo's place (CRM page: the live automation feed), and leave
 * `glance` empty to drop the "At a glance" strip (pages whose HTML has none).
 */
export type ServiceHeroData = {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  /** Small red pill after the eyebrow (Growth Foundations: "Start here"). */
  eyebrowTag?: string;
  title: string[];
  lead: string;
  ctas: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  /** Optional photo behind the whole hero, darkened (industry pages: the HTML's "has-bg" hero). */
  bg?: string;
  bgPosition?: string;
  glanceTitle?: string;
  glance?: { k: string; v: string }[];
  statement: string[];
};

const CSS = `
.sh { position: relative; overflow: hidden; color: #fff; padding: 112px 0 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column;
  background: radial-gradient(80% 70% at 92% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; }
.sh-wrap { width: 100%; max-width: 1340px; margin: 0 auto; padding: 0 16px; }
.sh-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-content: center; }
.sh-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; font-size: 14px; color: #9E9AAA; }
.sh-crumbs a { color: #D6D3E0; text-decoration: none; transition: color .3s; }
.sh-crumbs a:hover { color: #fff; }
.sh-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.sh-eyebrow-tag { display: inline-block; margin-left: 10px; padding: 4px 10px; border-radius: 999px; background: #D03C44; color: #fff; font-size: 11px; letter-spacing: 1px; vertical-align: middle; }
.sh .sh-h1 { margin: 0; font-size: clamp(2.25rem, 10.4vw, 2.875rem); line-height: .98; font-weight: 900; letter-spacing: -0.042em; color: #fff; }
.sh-h1 .red { color: #EC565D; }
.sh-lead { margin: 22px 0 28px; max-width: 620px; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.sh-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.sh-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 10px; text-decoration: none;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 17px; font-weight: 700; transition: background-color .3s, border-color .3s; }
.sh-btn.red { background: #D03C44; color: #fff; }
.sh-btn.red:hover { background: #B8323A; }
.sh-btn.ghost { color: #fff; border: 1.5px solid rgba(255,255,255,.55); }
.sh-btn.ghost:hover { border-color: #fff; }
.sh-btn .sh-arr { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.sh-btn:hover .sh-arr { transform: translateX(5px); }

/* Photo panel: always fully visible. */
.sh-photo { position: relative; margin: 0; border-radius: 24px; overflow: hidden; background: #1A1A1E; aspect-ratio: 4 / 3;
  box-shadow: 0 40px 80px -40px rgba(0,0,0,.7), inset 0 0 0 1px rgba(255,255,255,.08); }
.sh-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-photo::after { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: linear-gradient(180deg, rgba(14,14,16,0) 55%, rgba(14,14,16,.35) 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }

.sh-statement { margin: 40px 0 0; padding: 28px 0; border-top: 1px solid rgba(255,255,255,.14); font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 26px; line-height: 1.05; font-weight: 900; letter-spacing: -0.036em; text-transform: uppercase; color: #8F8A9C; }
.sh-statement span { color: #fff; }

/* Photo behind the whole hero (optional), darkened so the copy stays crisp: dark on the left behind the copy,
   lighter on the right, and fading to the page colour at the bottom. */
.sh.has-bg { isolation: isolate; background: #0E0E10; }
.sh-bg { position: absolute; inset: 0; z-index: -2; }
.sh-bg img { width: 100%; height: 100%; object-fit: cover; display: block; }
.sh-shade { position: absolute; inset: 0; z-index: -1;
  background:
    linear-gradient(90deg, rgba(14,14,16,.94) 0%, rgba(14,14,16,.86) 38%, rgba(14,14,16,.55) 64%, rgba(14,14,16,.62) 100%),
    linear-gradient(180deg, rgba(14,14,16,.7) 0%, rgba(14,14,16,0) 22%, rgba(14,14,16,0) 58%, rgba(14,14,16,.92) 82%, #0E0E10 100%); }
@media (max-width: 900px) {
  .sh-shade { background: linear-gradient(180deg, rgba(14,14,16,.78) 0%, rgba(14,14,16,.86) 35%, rgba(14,14,16,.92) 70%, #0E0E10 100%); }
}
.has-bg .sh-statement { color: #B9B6C2; }

/* Custom right-hand panel (instead of the photo). */
.sh-aside { position: relative; min-width: 0; }

/* "At a glance" strip, right under the hero. */
.sh-glance-band { background: #0E0E10; padding: 0 0 64px; }
.sh-glance { margin: 0; border-radius: 22px; border: 1px solid rgba(255,255,255,.12); background: linear-gradient(180deg, #17171B 0%, #131316 100%); padding: 22px 20px; }
.sh-glance-h { margin: 0 0 6px; font-size: 13px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.sh-glance dl { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr); }
.sh-glance dl > div { padding: 16px 0; border-top: 1px solid #26262C; }
.sh-glance .n { display: inline-block; min-width: 30px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 0; color: #FF8A8E; }
.sh-glance dt { font-size: 12.5px; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: #8F8C99; }
.sh-glance dd { margin: 6px 0 0; font-size: 16px; line-height: 1.45; color: #F1EFF5; }

@media (min-width: 641px) {
  .sh .sh-h1 { font-size: clamp(2.875rem, 7vw, 4.25rem); }
  .sh-glance { padding: 28px 30px; }
  .sh-glance dl { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 32px; }
  .sh-photo { aspect-ratio: 16 / 10; border-radius: 28px; }
  .sh-statement { font-size: 36px; }
}
/* Laptops and up: copy beside the photo, all sizes follow the screen height too (short / zoomed screens fit). */
@media (min-width: 1024px) {
  .sh { padding-top: clamp(90px, 14vh, 140px); }
  .sh-grid { grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); gap: clamp(32px, 4vw, 72px); align-items: stretch; }
  .sh-copy { align-self: center; }
  .sh-crumbs { margin-bottom: clamp(10px, 2.4vh, 26px); }
  .sh-eyebrow { margin-bottom: clamp(8px, 1.4vh, 14px); }
  .sh .sh-h1 { font-size: min(4.75rem, 4.7vw, 8.2vh); }
  .sh-lead { margin: clamp(12px, 2.4vh, 24px) 0 clamp(16px, 3.2vh, 32px); font-size: clamp(15.5px, 2.15vh, 19px); }
  .sh-btn { min-height: clamp(46px, 6.2vh, 56px); }
  .sh-photo { aspect-ratio: auto; min-height: clamp(280px, 50vh, 620px); height: 100%; }
  .sh-aside { align-self: center; }
  .sh-statement { margin-top: clamp(18px, 4.6vh, 64px); padding: clamp(14px, 3.2vh, 36px) 0; font-size: min(44px, 3.2vw, 4.4vh); }
  .sh-glance-band { padding-bottom: clamp(56px, 9vh, 96px); }
  .sh-glance { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 24px; align-items: start; padding: 30px 32px; }
  .sh-glance-h { margin: 18px 0 0; }
  .sh-glance dl { grid-template-columns: repeat(5, minmax(0, 1fr)); column-gap: 0; }
  .sh-glance dl > div { border-top: 0; border-left: 1px solid #26262C; padding: 14px 20px; }
  .sh-glance .n { display: block; margin-bottom: 8px; }
  .sh-glance dd { font-size: 15px; }
}
@media (min-width: 1280px) {
  .sh-glance { grid-template-columns: 170px minmax(0, 1fr); }
  .sh-glance dd { font-size: 16px; }
}
`;

const pad = (i: number) => String(i + 1).padStart(2, "0");

export default function ServiceHero({ data: h, aside }: { data: ServiceHeroData; aside?: ReactNode }) {
  const glance = h.glance ?? [];
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".sh-crumbs, .sh-eyebrow", { y: 16, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
        gsap.from(".sh-lead, .sh-ctas", { y: 24, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, delay: 0.55 });
        const has = (sel: string) => !!scope.current?.querySelector(sel);
        // Photo panel opens upwards while the picture settles from a slight zoom.
        if (has(".sh-photo")) {
          gsap.fromTo(".sh-photo", { clipPath: "inset(22% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: EASE, delay: 0.3, clearProps: "clipPath" });
          gsap.from(".sh-photo img", { scale: 1.16, duration: 2.2, ease: EASE, delay: 0.3 });
        }
        // A custom panel rises in instead (its own content animates itself).
        if (has(".sh-bg")) gsap.from(".sh-bg img", { scale: 1.12, duration: 2.4, ease: EASE });
        if (has(".sh-aside")) gsap.from(".sh-aside", { y: 40, opacity: 0, duration: 1.3, ease: EASE, delay: 0.35, clearProps: "transform,opacity" });
        gsap.from(".sh-statement", { y: 30, opacity: 0, duration: 1.1, ease: EASE, delay: 0.8 });
        if (has(".sh-glance"))
          gsap.from(".sh-glance dl > div", {
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease: EASE,
            stagger: 0.08,
            scrollTrigger: { trigger: ".sh-glance", start: "top 92%", toggleActions: "play none none none" },
          });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <header className={`sh${h.bg ? " has-bg" : ""}`} id="top" aria-labelledby="sh-title">
        {h.bg ? (
          <>
            <div className="sh-bg" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.bg} alt="" fetchPriority="high" style={h.bgPosition ? { objectPosition: h.bgPosition } : undefined} />
            </div>
            <div className="sh-shade" aria-hidden="true" />
          </>
        ) : null}
        <div className="sh-wrap sh-grid">
          <div className="sh-copy">
            <nav className="sh-crumbs" aria-label="Breadcrumb">
              {h.crumbs.map((c, i) => (
                <Fragment key={c.label}>
                  {i ? <span aria-hidden="true">/</span> : null}
                  {c.href ? (
                    <a href={c.href}>{c.label}</a>
                  ) : (
                    <span aria-current={i === h.crumbs.length - 1 ? "page" : undefined}>{c.label}</span>
                  )}
                </Fragment>
              ))}
            </nav>
            <p className="sh-eyebrow">
              {h.eyebrow}
              {h.eyebrowTag ? <span className="sh-eyebrow-tag">{h.eyebrowTag}</span> : null}
            </p>
            <BlurReveal as="h1" className="sh-h1 display" immediate>
              <span id="sh-title">
                {h.title[0]} <span className="red">{h.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="sh-lead">{h.lead}</p>
            <div className="sh-ctas">
              <a className="sh-btn red" href={h.ctas[0].href}>
                {h.ctas[0].label}{" "}
                <span className="sh-arr" aria-hidden="true">
                  →
                </span>
              </a>
              {h.ctas[1] ? (
                <a className="sh-btn ghost" href={h.ctas[1].href}>
                  {h.ctas[1].label}
                </a>
              ) : null}
            </div>
          </div>
          {aside ? (
            <div className="sh-aside">{aside}</div>
          ) : (
            <figure className="sh-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={h.image} alt={h.imageAlt ?? ""} fetchPriority="high" style={h.imagePosition ? { objectPosition: h.imagePosition } : undefined} />
            </figure>
          )}
        </div>
        <div className="sh-wrap">
          <p className="sh-statement">
            {h.statement[0]} <span>{h.statement[1]}</span>
          </p>
        </div>
      </header>

      {glance.length ? (
      <section className="sh-glance-band" aria-label={h.glanceTitle}>
        <div className="sh-wrap">
          <div className="sh-glance">
            <p className="sh-glance-h">{h.glanceTitle}</p>
            <dl>
              {glance.map((g, i) => (
                <div key={g.k}>
                  <dt>
                    <span className="n" aria-hidden="true">
                      {pad(i)}
                    </span>
                    {g.k}
                  </dt>
                  <dd>{g.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      ) : null}
    </div>
  );
}
