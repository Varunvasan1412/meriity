"use client";
import { useRef } from "react";
import { why, clients, clientsSection as CS, trustedBy, CTA } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import ScrubText from "@/components/motion/ScrubText";
import BlurReveal from "@/components/motion/BlurReveal";
import Button from "@/components/ui/Button";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";

// Layout lives here (not in globals.css) so it applies even when the CSS pipeline is stale.
const CSS = `
.wy-card { border-radius: 16px; background: #f3f3f3; color: #101010; padding: 32px 22px 22px; }
.wy-card + .wy-card { margin-top: 16px; }
.wy-head { display: grid; gap: 28px; align-items: end; }
.wy-h2 { font-size: clamp(2.4rem, 4.8vw, 4.5rem); line-height: .95; letter-spacing: -.04em; }
.wy-sub { margin-top: 12px; font-size: clamp(1.4rem, 2.4vw, 2.25rem); line-height: 1.05; letter-spacing: -.03em; color: rgba(16,16,16,.55); }
.wy-lead { max-width: 40ch; font-size: clamp(1.05rem, 1.3vw, 1.2rem); line-height: 1.5; }
.wy-pillars { margin-top: 44px; display: grid; gap: 32px 28px; }
.wy-rule { display: block; height: 1px; width: 100%; background: #101010; }
.wy-step { margin-top: 18px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #FB4B51; }
.wy-name { margin-top: 8px; font-size: clamp(1.35rem, 1.8vw, 1.7rem); line-height: 1.05; letter-spacing: -.03em; }
.wy-body { margin-top: 10px; max-width: 30ch; font-size: 15px; line-height: 1.55; color: rgba(16,16,16,.6); }
.wy-note { margin-top: 40px; border-radius: 12px; background: rgba(16,16,16,.05); padding: 16px 20px; font-size: 15px; line-height: 1.5; color: rgba(16,16,16,.75); }
.wy-strip { margin-top: 14px; border-radius: 14px; background: #101010; color: #fff; padding: 18px 18px 18px 24px;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.wy-strip p { font-size: clamp(1.1rem, 1.6vw, 1.4rem); letter-spacing: -.02em; }
.wy-strip p span { color: #FB4B51; }
.wy-strip p em { font-style: normal; color: rgba(255,255,255,.6); }
.tb-clients { margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px 24px; }
.tb-name { font-size: clamp(1.15rem, 1.6vw, 1.5rem); line-height: 1.1; letter-spacing: -.03em; }
.tb-sector { margin-top: 6px; font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #FB4B51; }
.tb-partners { margin-top: 40px; padding-top: 22px; border-top: 1px solid rgba(16,16,16,.12);
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.tb-label { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.tb-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.tb-pill { border: 1.5px solid #101010; border-radius: 999px; padding: 8px 16px; font-size: 14px; font-weight: 600;
  transition: background-color .3s, color .3s; }
.tb-pill:hover { background: #101010; color: #fff; }
/* Partner logos: straight on the grey card (no tile background or border), in their own colours,
   with a small lift on hover. Previously each sat on a white bordered tile. */
.tb-logos { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 44px; }
.tb-logo { display: flex; align-items: center; justify-content: center; height: 48px; min-width: 0; padding: 0;
  background: none; border: 0; border-radius: 0; transition: transform .5s cubic-bezier(.16,1,.3,1); }
/* Lift uses the translate property (not transform) so it never fights the GSAP entrance. */
.tb-logo { transition: translate .5s cubic-bezier(.16,1,.3,1); }
.tb-logo:hover { background: none; translate: 0 -3px; }
.tb-logo img { display: block; width: auto; max-width: 120px; }
@media (max-width: 639px) { .tb-logos { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 20px 24px; } .tb-logo { justify-content: flex-start; } }
/* ---- "Our clients" (updated HTML): its own navy section with a clients wall, one quote and the partners ---- */
.cl-sec { background: #093160; color: #fff; padding: 88px 0 80px; }
.cl-head { display: grid; gap: 20px; align-items: end; margin-bottom: 40px; }
.cl-h2 { font-size: clamp(2.2rem, 4.2vw, 3.6rem); line-height: 1; letter-spacing: -.04em; }
.cl-h2 span { color: #FB4B51; }
.cl-lead { max-width: 44ch; font-size: clamp(1.02rem, 1.2vw, 1.15rem); line-height: 1.55; color: rgba(255,255,255,.72); }
.cl-wall { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0,1fr);
  border-top: 1px solid rgba(255,255,255,.14); border-left: 1px solid rgba(255,255,255,.14); }
.cl-item { position: relative; display: flex; align-items: center; gap: 16px; padding: 22px 20px; min-width: 0;
  border-right: 1px solid rgba(255,255,255,.14); border-bottom: 1px solid rgba(255,255,255,.14); transition: background-color .35s; }
/* Previous hover (a coral bar ran across the top and the tile tinted), replaced by the shared spotlight (.sl):
.cl-item::after { content: ""; position: absolute; left: 0; top: -1px; height: 2px; width: 100%; background: #FB4B51;
  transform: scaleX(0); transform-origin: left; transition: transform .5s cubic-bezier(.16,1,.3,1); }
.cl-item:hover { background: rgba(255,255,255,.05); }
.cl-item:hover::after { transform: scaleX(1); } */
.cl-mark { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; font-size: 14px; font-weight: 800; letter-spacing: .03em;
  background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.18); transition: background-color .35s, border-color .35s, box-shadow .35s; }
/* .cl-item:hover .cl-mark { background: #FB4B51; border-color: #FB4B51; } */
.cl-item:hover .cl-mark { background: rgba(251,75,81,.16); border-color: rgba(251,75,81,.7); }
/* Client logos (30 Nov): a larger tile than the monograms so the mark and wordmark read; the monograms grow to match. */
.cl-mark { width: 56px; height: 56px; }
/* .cl-logo { padding: 5px; overflow: hidden; }  (white logos on the navy tile) */
/* Full-colour logos on a white tile, like the partner logos below; hover keeps it white with a coral ring. */
.cl-logo { padding: 5px; overflow: hidden; background: #fff; border-color: #fff; }
.cl-item:hover .cl-logo { background: #fff; border-color: rgba(251,75,81,.85); box-shadow: 0 0 0 3px rgba(251,75,81,.22); }
.cl-logo img { display: block; width: 100%; height: 100%; object-fit: contain; }
@media (min-width: 1024px) { .cl-mark { width: 64px; height: 64px; border-radius: 14px; } .cl-logo { padding: 6px; } }
.cl-name { display: block; font-size: clamp(1.05rem, 1.3vw, 1.3rem); line-height: 1.15; font-weight: 700; letter-spacing: -.02em; }
.cl-sector { display: block; margin-top: 6px; font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #FF8A8E; }
.cl-quote { margin: 40px 0 0; display: grid; grid-template-columns: minmax(0,1fr); gap: 0 24px; padding: 28px 24px; border-radius: 20px;
  background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); }
.cl-qmark { font-size: 80px; line-height: .8; height: 44px; font-weight: 800; color: #FB4B51; }
.cl-quote blockquote { margin: 0; font-size: clamp(1.3rem, 2vw, 1.75rem); line-height: 1.3; font-weight: 700; letter-spacing: -.02em; }
.cl-cap { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 36px; margin-top: 22px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.14); }
.cl-who { display: flex; align-items: center; gap: 12px; }
.cl-who img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
.cl-who b { display: block; font-size: 16px; }
.cl-who small { display: block; font-size: 14px; color: rgba(255,255,255,.7); }
.cl-stat { display: flex; align-items: baseline; gap: 8px; }
.cl-stat b { font-size: 34px; line-height: 1; font-weight: 800; letter-spacing: -.03em; color: #FF8A8E; }
.cl-stat small { font-size: 14px; color: rgba(255,255,255,.7); }
.cl-link { font-weight: 700; border-bottom: 1.5px solid #FB4B51; padding-bottom: 2px; transition: color .3s; }
.cl-link:hover { color: #FF8A8E; }
.cl-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px 40px; margin-top: 36px; }
.cl-foot .tb-label { color: rgba(255,255,255,.72); }
/* Partner logos on navy. They were turned white, but that hid Shopify's wordmark (only the bag showed) and
   Salesforce's name inside its cloud:
.cl-foot .tb-logo img { filter: brightness(0) invert(1); opacity: .9; }
.cl-foot .tb-logo img[alt="Salesforce"] { filter: none; opacity: 1; }
   Now each logo sits in its own colours on a white tile, so every one reads clearly. */
.cl-foot .tb-logos { gap: 10px; }
.cl-foot .tb-logo { height: 60px; min-width: 124px; padding: 0 20px; border-radius: 14px; background: #fff; }
.cl-foot .tb-logo:hover { background: #fff; }
@media (max-width: 639px) { .cl-foot .tb-logos { gap: 10px; } .cl-foot .tb-logo { justify-content: center; min-width: 0; } }
@media (min-width: 560px) { .cl-wall { grid-template-columns: repeat(2, minmax(0,1fr)); } }
@media (min-width: 768px) { .cl-quote { grid-template-columns: 72px minmax(0,1fr); padding: 36px 40px; } .cl-qmark { grid-row: span 2; font-size: 110px; height: auto; } .cl-link { margin-left: auto; } }
@media (min-width: 1024px) {
  .cl-sec { padding: 104px 0 96px; }
  .cl-head { grid-template-columns: minmax(0,1.2fr) minmax(0,1fr); gap: 48px; margin-bottom: 44px; }
  .cl-wall { grid-template-columns: repeat(4, minmax(0,1fr)); }
  .cl-item { min-height: 128px; padding: 26px 24px; }
}
@media (min-width: 1024px) and (max-height: 860px) { .cl-sec { padding: 80px 0 72px; } .cl-item { min-height: 108px; } }
@media (min-width: 640px) { .wy-pillars { grid-template-columns: 1fr 1fr; } }
@media (min-width: 768px) { .wy-card { padding: 44px 30px 30px; } }
@media (min-width: 1024px) {
  .wy-head { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 60px; }
  .wy-pillars { grid-template-columns: repeat(4, 1fr); }
  .tb-clients { grid-template-columns: repeat(4, 1fr); }
}
`;

/**
 * Straight after the hero: two white cards framed by the dark band.
 *   1. Why Meriity: headline, an intro that fills word by word on scroll, the four pillars,
 *      the foundations note and the "Trust, at scale." strip with the Growth Call button.
 *   2. Trusted by: the client list with sectors and the certified-partner pills.
 */
export default function TrustCard() {
  const scope = useRef<HTMLDivElement>(null);
  useSpotlight(scope);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        // Pillars and clients: a line draws, then the words rise, one item after another.
        // (".tb-clients" belonged to the old Trusted by card, now switched off.)
        for (const group of [".wy-pillars", ".tb-clients"]) {
          if (!scope.current?.querySelector(group)) continue;
          const items = gsap.utils.toArray<HTMLElement>(`${group} > *`);
          const tl = gsap.timeline({ scrollTrigger: { trigger: group, start: "top 85%", toggleActions: "play none none none" } });
          items.forEach((el, i) => {
            const rule = el.querySelector(".wy-rule");
            if (rule) tl.from(rule, { scaleX: 0, transformOrigin: "left", duration: 1.2, ease: EASE }, i * 0.1);
            tl.from(el.querySelectorAll(".wy-t"), { y: 22, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.06 }, i * 0.1 + 0.15);
          });
        }
        gsap.from(".wy-reveal", {
          y: 24,
          opacity: 0,
          duration: 1,
          ease: EASE,
          stagger: 0.12,
          scrollTrigger: { trigger: ".wy-note", start: "top 92%", toggleActions: "play none none none" },
        });
        // Our clients: the wall's tiles rise in one after another, then the quote and the partners.
        gsap.from(".cl-item", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          ease: EASE,
          stagger: 0.06,
          scrollTrigger: { trigger: ".cl-wall", start: "top 85%", toggleActions: "play none none none" },
        });
        gsap.from(".cl-quote", { y: 40, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: { trigger: ".cl-quote", start: "top 88%", toggleActions: "play none none none" } });
        gsap.from(".tb-pill", {
          scale: 0.85,
          opacity: 0,
          duration: 0.7,
          ease: "back.out(1.8)",
          stagger: 0.07,
          scrollTrigger: { trigger: ".cl-foot", start: "top 95%", toggleActions: "play none none none" },
        });
      });
    },
    { scope },
  );

  return (
    <div ref={scope}>
    <section aria-label="Why Meriity" className="bg-night pt-6 pb-12 md:pt-[50px] md:pb-[50px]">
      <style dangerouslySetInnerHTML={{ __html: CSS + SPOTLIGHT_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        {/* 1. Why Meriity */}
        <div data-trust-card className="wy-card">
          <div className="wy-head">
            <div>
              <p className="label text-coral" style={{ marginBottom: 18 }}>{why.kicker}</p>
              <BlurReveal className="display wy-h2">{why.title[0]}</BlurReveal>
              <p className="display wy-sub">{why.title[1]}</p>
            </div>
            <ScrubText text={why.body} className="wy-lead font-medium text-ink" />
          </div>

          <ul className="wy-pillars">
            {why.pillars.map((p) => (
              <li key={p.name}>
                <span className="wy-rule" />
                <p className="wy-t wy-step">{p.step}</p>
                <h3 className="wy-t display wy-name">{p.name}</h3>
                <p className="wy-t wy-body">{p.body}</p>
              </li>
            ))}
          </ul>

          <p className="wy-reveal wy-note">{why.note}</p>
          <div className="wy-reveal wy-strip">
            <p className="display">
              {why.strip.lead} <span>{why.strip.accent}</span> <em>{why.strip.line}</em>
            </p>
            <Button href={CTA.growthCall.href} className="py-3!">
              {CTA.growthCall.label}
            </Button>
          </div>
        </div>

        {/* 2. Trusted by: replaced by the "Our clients" section below (updated HTML); switched off, not deleted. */}
        {false && (
        <div className="wy-card" style={{ paddingTop: 56 }}>
          <div className="wy-head">
            <BlurReveal className="display wy-h2">{trustedBy.title}</BlurReveal>
            <p className="wy-lead text-ink-soft">{trustedBy.blurb}</p>
          </div>

          <ul className="tb-clients">
            {clients.map((c) => (
              <li key={c.name}>
                <span className="wy-rule" style={{ background: "rgba(16,16,16,.15)" }} />
                <p className="wy-t display tb-name" style={{ marginTop: 18 }}>{c.name}</p>
                <p className="wy-t tb-sector">{c.sector}</p>
              </li>
            ))}
          </ul>

          <div className="tb-partners">
            <span className="tb-label">{trustedBy.partnersLabel}</span>
            {/* Previous text pills, switched off:
            <div className="tb-pills">
              {trustedBy.partners.map((p) => (<span key={p} className="tb-pill">{p}</span>))}
            </div> */}
            <ul className="tb-pills tb-logos">
              {trustedBy.partnerLogos.map((p) => (
                <li key={p.name} className="tb-pill tb-logo" title={`${p.name} certified partner`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.name} style={{ height: p.h }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        )}
      </div>
    </section>

    {/* 2b. Our clients (updated HTML) */}
    <section className="cl-sec" aria-labelledby="cl-title">
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="cl-head">
          <div>
            <p className="label text-coral" style={{ marginBottom: 18 }}>{CS.kicker}</p>
            <BlurReveal as="h2" className="display cl-h2">
              <span id="cl-title" style={{ color: "inherit" }}>
                {CS.title[0]} <span>{CS.title[1]}</span>
              </span>
            </BlurReveal>
          </div>
          <p className="cl-lead">{CS.lead}</p>
        </div>

        <ul className="cl-wall">
          {clients.map((c, i) => (
            <li key={c.name} className="cl-item sl sl-dark">
              {/* <span className="cl-mark" aria-hidden>{CS.marks[i]}</span> */}
              {/* 30 Nov: the client's logo where we have one, otherwise the monogram as before. */}
              {c.logo ? (
                <span className="cl-mark cl-logo" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt="" loading="lazy" decoding="async" />
                </span>
              ) : (
                <span className="cl-mark" aria-hidden>
                  {CS.marks[i]}
                </span>
              )}
              <span className="min-w-0">
                <b className="cl-name">{c.name}</b>
                <small className="cl-sector">{c.sector}</small>
              </span>
            </li>
          ))}
        </ul>

        <figure className="cl-quote">
          <span className="cl-qmark" aria-hidden>&ldquo;</span>
          <blockquote>{CS.quote.text}</blockquote>
          <figcaption className="cl-cap">
            <span className="cl-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={CS.quote.photo} alt="" loading="lazy" />
              <span>
                <b>{CS.quote.name}</b>
                <small>{CS.quote.role}</small>
              </span>
            </span>
            <span className="cl-stat">
              <b>{CS.quote.stat}</b>
              <small>{CS.quote.statLabel}</small>
            </span>
            <a className="cl-link" href={CS.quote.link.href} target="_blank" rel="noopener noreferrer">
              {CS.quote.link.label} <span aria-hidden>&rarr;</span>
            </a>
          </figcaption>
        </figure>

        <div className="cl-foot">
          <span className="tb-label">{trustedBy.partnersLabel}</span>
          <ul className="tb-pills tb-logos">
            {trustedBy.partnerLogos.map((p) => (
              <li key={p.name} className="tb-pill tb-logo" title={`${p.name} certified partner`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.name} style={{ height: p.h }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    </div>
  );
}
