"use client";
import { useRef, useState } from "react";
import { community as C, mmc } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import Button from "@/components/ui/Button";
import LiteYouTube, { LYT_CSS } from "@/components/ui/LiteYouTube";
import { useSpotlight, SPOTLIGHT_CSS } from "@/components/motion/spotlight";
import { useCycleClass, usePauseOffscreen, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/*
 * "My Marketing Circle" (#community), new in the updated HTML: logo and tag, heading, lead, the four
 * pillars, the formats, "Join the Circle" and "Watch the podcast" (YouTube channel), then a featured
 * podcast player and three episode cards. Our motion: heading blurs in, copy rises in, the formats pop in,
 * the pillars light up in turn (only while on screen), and the media column rises in.
 */
const CSS = `
.mm { background: #EEF0F4; padding: 96px 0; }
.mm-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: start; }
.mm-top { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }
.mm-logo { flex: none; width: 72px; height: auto; border-radius: 14px; display: block; background: #0A0908; }
.mm-tag { margin: 0; font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #C4323A; }
.mm-h2 { font-size: clamp(2.2rem, 3.8vw, 3.4rem); line-height: 1; letter-spacing: -.04em; color: #101010; }
.mm-h2 span { color: #FB4B51; }
.mm-lead { margin-top: 20px; max-width: 56ch; font-size: 17px; line-height: 1.6; color: #5A5664; }
.mm-pillars { margin: 28px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 10px; }
.mm-pillars li { padding: 11px 18px; border-radius: 999px; background: #101010; color: #fff; font-size: 17px; font-weight: 800; letter-spacing: -.01em;
  transition: background-color .45s; }
.mm-pillars li.on { background: #FB4B51; }
.mm-formats { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 28px; }
.mm-formats span { padding: 8px 13px; border-radius: 999px; background: #fff; border: 1px solid #D9D7DE; font-size: 14px; font-weight: 600; color: #101010; }
.mm-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.mm-media { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.mm-feature { aspect-ratio: 16 / 9; border-radius: 22px; cursor: pointer; box-shadow: 0 30px 60px -36px rgba(0,0,0,.55); }
.mm-poster { position: absolute; inset: 0; display: grid; place-items: center; background: radial-gradient(80% 80% at 50% 40%, #1d1a14 0%, #0A0908 70%); }
/* The logo sits behind the play button as a soft watermark, so the button never fights the lettering. */
.mm-poster img { width: min(58%, 340px); height: auto; opacity: .38; }
.mm-badge { position: absolute; right: 16px; bottom: 16px; padding: 6px 10px; border-radius: 8px; background: rgba(14,14,16,.8); color: #fff; font-size: 13px; font-weight: 700; }
.mm-eps { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
/* .mm-ep { ... translate lift on hover } replaced by the shared spotlight. Episode cards are buttons now. */
.mm-ep { display: block; width: 100%; padding: 0; border: 1px solid #E4E2E8; border-radius: 16px; overflow: hidden; background: #fff; text-align: left;
  font: inherit; color: inherit; cursor: pointer; transition: box-shadow .5s cubic-bezier(.16,1,.3,1); }
.mm-ep:hover { box-shadow: 0 20px 36px -28px rgba(0,0,0,.4); }
.mm-ep:focus-visible { outline: 3px solid #FB4B51; outline-offset: 3px; }
.mm-ep .mm-thumb { display: block; position: relative; }
.mm-ep .lyt-play { pointer-events: none; }
.mm-ep:hover .lyt-play { scale: 1.08; }
.mm-shot { position: absolute; inset: 0; width: 100% !important; height: 100% !important; object-fit: cover; opacity: 1 !important; }
.mm-ep .mm-shot { transition: scale .8s cubic-bezier(.16,1,.3,1); }
.mm-ep:hover .mm-shot { scale: 1.04; }
.mm-ep-t { display: block; }
.mm-ep-t em, .mm-ep-t b, .mm-ep-t span { display: block; }
/* Under the big player: what's playing. */
.mm-now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
.mm-now em { font-style: normal; font-size: 11px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.mm-now b { font-size: 17px; line-height: 1.3; color: #101010; }
.mm-now span { flex-basis: 100%; font-size: 14px; color: #5A5664; }
.mm-thumb { aspect-ratio: 16 / 9; cursor: pointer; }
.mm-thumb .mm-poster img { width: 70%; }
.mm-ep-t { padding: 12px 14px 14px; }
.mm-ep-t em { display: block; font-style: normal; font-size: 11px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.mm-ep-t b { display: block; margin-top: 4px; font-size: 15px; line-height: 1.25; color: #101010; }
.mm-ep-t span { display: block; margin-top: 2px; font-size: 13px; color: #5A5664; }
.mm-note { margin: 0; font-size: 13px; color: #5A5664; }
@media (min-width: 640px) { .mm-eps { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
/* Phones: episode cards as compact rows (thumbnail beside the title). */
@media (max-width: 639px) {
  /* .mm-ep { display: grid; grid-template-columns: 128px minmax(0, 1fr); align-items: center; }
  .mm-ep .mm-ep-t { padding: 10px 12px; }   (before 1 Dec: thumbnail flush to the card's edge, uneven space round it) */
  .mm-ep { display: grid; grid-template-columns: 120px minmax(0, 1fr); align-items: center; gap: 12px; padding: 12px; }
  .mm-ep .mm-thumb { border-radius: 10px; overflow: hidden; }
  .mm-ep .mm-ep-t { padding: 0; }
}
@media (min-width: 761px) { .mm { padding: 120px 0; } }
@media (min-width: 1101px) { .mm-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 56px; } }
@media (min-width: 1024px) and (max-height: 860px) { .mm { padding: 96px 0; } }
`;

function Poster({ label, yt, big }: { label?: string; yt?: string; big?: boolean }) {
  return (
    <div className="mm-poster" aria-hidden>
      {yt ? (
        // The episode's own YouTube thumbnail (the big player asks for the sharper one and falls back if it's missing).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="mm-shot"
          src={`https://i.ytimg.com/vi/${yt}/${big ? "maxresdefault" : "hqdefault"}.jpg`}
          alt=""
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.src.includes("hqdefault")) img.src = `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
          }}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={mmc.logo} alt="" loading="lazy" />
      )}
      {label ? <span className="mm-badge">{label}</span> : null}
    </div>
  );
}

export default function Community() {
  const scope = useRef<HTMLElement>(null);
  // Which episode is in the big player (newest first), and whether the visitor picked it (then it plays at once).
  const [cur, setCur] = useState(0);
  const [picked, setPicked] = useState(false);
  const ep = C.episodes[cur];
  useSpotlight(scope);
  // Pillars light up in turn, outside React and only while on screen (as in the HTML: 1.3s each).
  useCycleClass(scope, ".mm-pillars", "li", 1300, "on");
  usePauseOffscreen(scope, ".lyt");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string, start = "top 82%") => ({ trigger, start, toggleActions: "play none none none" as const });
        gsap.from(".mm-copy > :not(.mm-title)", { y: 26, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, scrollTrigger: once(".mm-grid") });
        gsap.from(".mm-formats span", { scale: 0.85, opacity: 0, duration: 0.6, ease: "back.out(1.8)", stagger: 0.04, scrollTrigger: once(".mm-formats", "top 90%") });
        gsap.from(".mm-media > *", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, scrollTrigger: once(".mm-media") });
      });
    },
    { scope },
  );

  return (
    <section id="community" ref={scope} aria-labelledby="mm-title" className="mm">
      <style dangerouslySetInnerHTML={{ __html: CSS + LYT_CSS + PAUSE_OFFSCREEN_CSS + SPOTLIGHT_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4 mm-grid">
        <div className="mm-copy">
          <div className="mm-top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mm-logo" src={mmc.logo} alt="My Marketing Circle logo" width={72} height={59} loading="lazy" />
            <p className="mm-tag">{C.tag}</p>
          </div>
          <div className="mm-title">
            <BlurReveal as="h2" className="display mm-h2">
              <span id="mm-title" style={{ color: "inherit" }}>
                {C.title[0]} <span>{C.title[1]}</span>
              </span>
            </BlurReveal>
          </div>
          <p className="mm-lead">{C.lead}</p>
          <ul className="mm-pillars" aria-label="Core purpose">
            {C.pillars.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="mm-formats">
            {C.formats.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          <div className="mm-ctas">
            <Button href={C.join.href} external className="py-3!">
              {C.join.label}
            </Button>
            <Button href={C.watch.href} external variant="ghost-dark" className="py-3!">
              {C.watch.label}
            </Button>
          </div>
        </div>

        <div className="mm-media">
          {/* Before the real episodes were added:
          <LiteYouTube id={C.featured.yt} ...><Poster label={C.featured.label} /></LiteYouTube>
          three episode cards with their own small players */}
          <LiteYouTube id={ep.yt} title={`${C.featured.title}: ${ep.label}, ${ep.title}`} className="mm-feature" playLabel={`Play ${ep.label}: ${ep.title}`} autoStart={picked}>
            <Poster label={`${C.featured.label} · ${ep.label}`} yt={ep.yt} big />
          </LiteYouTube>
          <div className="mm-now">
            <em>{ep.label}</em>
            <b>{ep.title}</b>
            <span>{ep.guest}</span>
          </div>
          <div className="mm-eps">
            {C.episodes.map((e, k) =>
              k === cur ? null : (
                <button
                  key={e.yt}
                  type="button"
                  className="mm-ep sl"
                  onClick={() => {
                    setPicked(true);
                    setCur(k);
                  }}
                  aria-label={`Play ${e.label}: ${e.title}`}
                >
                  <span className="mm-thumb lyt">
                    <Poster yt={e.yt} />
                    <span className="lyt-play sm" aria-hidden>
                      <span />
                    </span>
                  </span>
                  <span className="mm-ep-t">
                    <em>{e.label}</em>
                    <b>{e.title}</b>
                    <span>{e.guest}</span>
                  </span>
                </button>
              ),
            )}
          </div>
          <p className="mm-note">{C.note}</p>
        </div>
      </div>
    </section>
  );
}
