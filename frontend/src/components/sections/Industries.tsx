"use client";
import { useRef } from "react";
import { industries, withBase } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";

// The design from meriity-homepage.html ("Who we work with"): a two-column list of industries,
// each row a square photo thumbnail, the name and line, and an arrow; a navy "More industries"
// tile sits under the right-hand column. Styles live here so they apply even when the global
// CSS pipeline is stale.
const CSS = `
.in-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 56px; margin-bottom: 56px; }
.in-head .in-lead { flex: 0 1 460px; margin: 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.in-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 56px; border-top: 1px solid #E4E2E8; }
.in-grid > a { min-width: 0; display: flex; justify-content: space-between; align-items: center; gap: 16px;
  padding: 30px 12px; border-bottom: 1px solid #E4E2E8; text-decoration: none; color: #101010; }
.in-thumb { flex: none; width: 96px; height: 96px; margin-right: 20px; border-radius: 16px; overflow: hidden;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 8px; text-align: center;
  border: 1.5px dashed #C7C4CE; background: repeating-linear-gradient(135deg, #F4F3F6 0 14px, #ECEBEF 14px 28px);
  color: #5A5664; font-size: 11px; line-height: 1.35; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.in-thumb b { font-size: 10px; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; }
.in-thumb img { width: 100%; height: 100%; object-fit: cover; display: block;
  /* Toned slightly so the six photos sit together on the site's neutral palette; full colour on hover. */
  filter: saturate(.78) contrast(1.04); transition: filter .5s; }
.in-grid > a:hover .in-thumb img { filter: none; }
.in-thumb.has-photo { padding: 0; border: 0; background: none; }
.in-txt { flex: 1; min-width: 0; }
.in-txt h3 { margin: 0 0 6px; font-size: 28px; line-height: 1.05; letter-spacing: -1px; overflow-wrap: anywhere; transition: color .3s; }
.in-txt p { margin: 0; font-size: 18px; line-height: 1.45; color: #5A5664; }
.in-arr { font-size: 26px; color: #9A97A3; transition: transform .5s cubic-bezier(.16,1,.3,1), color .3s; }
.in-grid > a:hover h3 { color: #FB4B51; }
.in-grid > a:hover .in-arr { color: #FB4B51; transform: translateX(6px); }
.in-grid > a:hover .in-thumb { transform: scale(1.04); }
.in-more-row { border-top: 0; margin-top: 24px; }
.in-more-row > span { display: none; }
.in-grid > a.in-more { background: #14305E; color: #fff; border-radius: 20px; border: 0; padding: 30px 36px; margin-top: -1px; }
.in-grid > a.in-more p, .in-grid > a.in-more .in-arr { color: #fff; }
.in-grid > a.in-more:hover h3 { color: #fff; }
@media (min-width: 760px) { .in-txt h3 { font-size: 40px; letter-spacing: -1.5px; } }
@media (min-width: 1101px) {
  .in-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .in-more-row > span { display: block; }
}
`;

/** Previous design (two-column list with thumbnails): kept, no longer used. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function IndustriesList({ base = "" }: { base?: string }) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".in-row", {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: EASE,
          stagger: { each: 0.06, grid: "auto" },
          scrollTrigger: { trigger: ".in-grid", start: "top 85%", toggleActions: "play none none none" },
        });
      });
    },
    { scope },
  );

  return (
    <section id="industries" ref={scope} aria-labelledby="ind-title" className="in-pad bg-ground">
      {/* Was py-28 md:py-40 (112px / 160px). Now the same spacing as the other sections: 96px on phones, 120px from 761px up. */}
      <style dangerouslySetInnerHTML={{ __html: ".in-pad{padding:96px 0}@media (min-width:761px){.in-pad{padding:120px 0}}" }} />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="in-head">
          <div>
            <p className="label text-coral" style={{ marginBottom: 14 }}>{industries.kicker}</p>
            <BlurReveal as="h2" className="display text-[clamp(2.75rem,6vw,5.375rem)] text-ink">
              <span id="ind-title">
                {industries.title[0]} <span className="text-coral">{industries.title[1]}</span> {industries.title[2]}
              </span>
            </BlurReveal>
          </div>
          <p className="in-lead">{industries.intro}</p>
        </div>

        <div className="in-grid">
          {industries.items.map((it) => (
            <a key={it.name} href={withBase(base, it.href)} className="in-row">
              <span className={`in-thumb${it.photo ? " has-photo" : ""}`}>
                {it.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.photo} alt="" loading="lazy" />
                ) : (
                  <>
                    <b>Photo</b>
                    {it.thumb}
                  </>
                )}
              </span>
              <div className="in-txt">
                <h3 className="display">{it.name}</h3>
                <p>{it.body}</p>
              </div>
              <span className="in-arr" aria-hidden>
                &rarr;
              </span>
            </a>
          ))}
        </div>

        {/* "More industries" sits under the right-hand column on wide screens. */}
        <div className="in-grid in-more-row">
          <span />
          <a href={withBase(base, industries.more.href)} className="in-row in-more">
            <div className="in-txt">
              <h3 className="display">{industries.more.name}</h3>
              <p>{industries.more.body}</p>
            </div>
            <span className="in-arr" aria-hidden>
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/*
 * Updated HTML ("Who we work with"): numbered cards in three columns, each with a photo, the line,
 * what trust is won on, and "Explore"; a "See all industries" link under the intro and an
 * "Also working with" strip at the end. Our motion: cards rise in, one after another; on hover a
 * card lifts (translate, never transform, so it never fights GSAP), its photo eases in, the coral
 * rule runs along the bottom and the arrow nudges.
 */
const CARD_CSS = `
.ix-head { display: grid; gap: 24px; align-items: end; margin-bottom: 48px; }
.ix-lead { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.ix-lead p { margin: 0; max-width: 40ch; font-size: clamp(1.05rem, 1.3vw, 1.25rem); line-height: 1.55; font-weight: 500; color: #5A5664; }
.ix-link { font-weight: 700; color: #101010; border-bottom: 1.5px solid #FB4B51; padding-bottom: 2px; transition: color .3s; }
.ix-link:hover { color: #FB4B51; }
.ix-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.ix-card { position: relative; display: flex; min-width: 0; border-radius: 20px; background: #fff; border: 1px solid #E4E2E8; overflow: hidden; color: #101010;
  transition: translate .5s cubic-bezier(.16,1,.3,1), box-shadow .5s cubic-bezier(.16,1,.3,1), border-color .3s; }
/* Previous hover bar along the bottom, replaced by the shared spotlight (.sl):
.ix-card::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: #FB4B51;
  transform: scaleX(0); transform-origin: left; transition: transform .55s cubic-bezier(.16,1,.3,1); } */
/* .ix-img { position: relative; flex: none; width: 96px; overflow: hidden; background: #ECEBEF; }
   1 Dec (testers): on phones the photo was a thin 96px strip beside the text. It now sits full width on top, as on tablets. */
.ix-card { flex-direction: column; }
.ix-img { position: relative; flex: none; width: auto; aspect-ratio: 16 / 9; overflow: hidden; background: #ECEBEF; }
.ix-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
  filter: saturate(.8) contrast(1.04); transition: scale .9s cubic-bezier(.16,1,.3,1), filter .5s; }
.ix-ph { position: absolute; inset: 0; display: grid; place-items: center; padding: 8px; text-align: center; font-size: 10px; color: #5A5664;
  background: repeating-linear-gradient(135deg, #F4F3F6 0 14px, #ECEBEF 14px 28px); }
.ix-n { position: absolute; top: 10px; left: 10px; z-index: 1; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%;
  background: #101010; color: #fff; font-size: 11px; font-weight: 800; transition: background-color .3s; }
.ix-body { display: flex; flex-direction: column; flex: 1; min-width: 0; padding: 16px; }
.ix-body h3 { margin: 0 0 6px; font-size: 20px; line-height: 1.1; letter-spacing: -.02em; }
.ix-body > p { margin: 0; font-size: 14px; line-height: 1.5; color: #5A5664; }
.ix-k { margin-top: 12px; padding-top: 10px; border-top: 1px solid #E4E2E8; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #8A8694; }
.ix-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.ix-tags em { font-style: normal; font-size: 12px; font-weight: 600; padding: 5px 10px; border-radius: 999px; background: #F2F2F2; color: #3A3641; }
.ix-go { margin-top: auto; padding-top: 12px; font-size: 15px; font-weight: 700; color: #C4323A; }
.ix-go span { display: inline-block; transition: translate .4s cubic-bezier(.16,1,.3,1); }
/* .ix-card:hover { translate: 0 -4px; border-color: #D9D7DE; box-shadow: 0 26px 44px -30px rgba(9,49,96,.45); }
.ix-card:hover::after { transform: scaleX(1); } */
/* Now: no lift and no bar. The light follows the cursor, the edge glows, the shadow deepens a little. */
.ix-card:hover { box-shadow: 0 22px 40px -32px rgba(9,49,96,.4); }
.ix-card:hover .ix-img img { scale: 1.05; filter: none; }
.ix-card:hover .ix-n { background: #FB4B51; }
.ix-card:hover .ix-go span { translate: 4px 0; }
.ix-also { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 32px; margin-top: 24px; padding: 20px; border-radius: 18px; background: #F2F2F2; }
.ix-also p { margin: 0; font-size: 16px; line-height: 1.5; color: #5A5664; }
.ix-also b { color: #101010; }
@media (min-width: 640px) {
  .ix-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .ix-card { flex-direction: column; }
  .ix-img { width: auto; aspect-ratio: 16 / 9; }
  .ix-n { top: 14px; left: 14px; width: 38px; height: 38px; font-size: 13px; }
  .ix-body { padding: 22px 24px; }
  .ix-body h3 { font-size: 24px; }
  .ix-body > p { font-size: 15px; }
  .ix-k { margin-top: 18px; padding-top: 14px; }
  .ix-go { padding-top: 18px; }
  .ix-also { padding: 22px 28px; }
}
@media (min-width: 1024px) {
  .ix-head { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 56px; margin-bottom: 56px; }
  .ix-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
}
/* Short laptop screens: slimmer photos so a row of cards fits the view. */
@media (min-width: 1024px) and (max-height: 860px) { .ix-img { aspect-ratio: 16 / 7.5; } .ix-body { padding: 18px 22px; } }
`;

export default function Industries({ base = "" }: { base?: string }) {
  const scope = useRef<HTMLElement>(null);
  useSpotlight(scope);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".ix-card", {
          y: 50,
          opacity: 0,
          duration: 1.1,
          ease: EASE,
          stagger: 0.08,
          scrollTrigger: { trigger: ".ix-grid", start: "top 85%", toggleActions: "play none none none" },
        });
        gsap.from(".ix-also", { y: 24, opacity: 0, duration: 1, ease: EASE, scrollTrigger: { trigger: ".ix-also", start: "top 92%", toggleActions: "play none none none" } });
      });
    },
    { scope },
  );

  const I = industries;
  return (
    <section id="industries" ref={scope} aria-labelledby="ind-title" className="in-pad bg-ground">
      <style dangerouslySetInnerHTML={{ __html: ".in-pad{padding:96px 0}@media (min-width:761px){.in-pad{padding:120px 0}}@media (min-width:1024px) and (max-height:860px){.in-pad{padding:96px 0}}" }} />
      <style dangerouslySetInnerHTML={{ __html: CARD_CSS + SPOTLIGHT_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="ix-head">
          <div>
            <p className="label text-coral" style={{ marginBottom: 14 }}>{I.kicker}</p>
            <BlurReveal as="h2" className="display text-[clamp(2.5rem,5.2vw,4.75rem)] text-ink">
              <span id="ind-title">
                {I.title[0]} <span className="text-coral">{I.title[1]}</span> {I.title[2]}
              </span>
            </BlurReveal>
          </div>
          <div className="ix-lead">
            <p>{I.intro}</p>
            <a className="ix-link" href={withBase(base, I.allLink.href)}>
              {I.allLink.label} &rarr;
            </a>
          </div>
        </div>

        <div className="ix-grid">
          {I.items.map((it, i) => (
            <a key={it.name} href={withBase(base, it.href)} className="ix-card sl">
              <span className="ix-img">
                {it.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.photo} alt="" loading="lazy" />
                ) : (
                  <span className="ix-ph">{it.thumb}</span>
                )}
                <span className="ix-n">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <div className="ix-body">
                <h3 className="display">{it.name}</h3>
                <p>{it.body}</p>
                <span className="ix-k">{I.trustLabel}</span>
                <span className="ix-tags">
                  {it.wins.map((w) => (
                    <em key={w}>{w}</em>
                  ))}
                </span>
                <span className="ix-go">
                  {I.exploreLabel} <span aria-hidden>&rarr;</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="ix-also">
          <p>
            <b>{I.also.lead}</b> {I.also.rest}
          </p>
          <a className="ix-link" href={withBase(base, I.also.link.href)}>
            {I.also.link.label} &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
