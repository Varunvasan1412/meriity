"use client";
import { useRef, useState } from "react";
import { perspectives as P } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import LiteYouTube, { LYT_CSS } from "@/components/ui/LiteYouTube";
import { usePauseOffscreen, PAUSE_OFFSCREEN_CSS } from "@/components/motion/perf";

/*
 * "Perspectives" (#watch), new in the updated HTML: four films listed on the left, one player on the right.
 * Choosing a film swaps the player. Our motion: the heading blurs in, the list and player rise in, a coral
 * marker slides to the chosen film, and the poster cross-fades to the new title (transform and opacity only).
 */
const CSS = `
.pv { background: #093160; color: #fff; padding: 96px 0; }
.pv-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.pv-h2 { font-size: clamp(2.2rem, 3.8vw, 3.4rem); line-height: 1; letter-spacing: -.04em; }
.pv-h2 span { display: block; color: #FB4B51; }
.pv-lead { margin-top: 20px; max-width: 44ch; font-size: 17px; line-height: 1.6; color: #D5DBE8; }
.pv-list-box { position: relative; margin-top: 28px; }
.pv-list { margin: 0; padding: 0; list-style: none; }
.pv-list li { border-top: 1px solid rgba(255,255,255,.18); }
.pv-list li:last-child { border-bottom: 1px solid rgba(255,255,255,.18); }
.pv-marker { position: absolute; left: -14px; top: 0; width: 3px; border-radius: 2px; background: #FB4B51; pointer-events: none; }
.pv-tp { width: 100%; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 14px; align-items: center; padding: 16px 8px 16px 0;
  background: none; border: 0; color: #fff; font: inherit; text-align: left; cursor: pointer; }
.pv-n { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.35);
  font-size: 13px; font-weight: 800; color: #D5DBE8; transition: background-color .3s, border-color .3s, color .3s; }
.pv-t b { display: block; font-size: 18px; font-weight: 800; letter-spacing: -.01em; color: #D5DBE8; transition: color .3s; }
.pv-t em { display: block; margin-top: 2px; font-style: normal; font-size: 12.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #8FA3C7; transition: color .3s; }
.pv-tp:hover .pv-t b { color: #fff; }
.pv-tp[aria-pressed="true"] .pv-n { background: #FB4B51; border-color: #FB4B51; color: #fff; }
.pv-tp[aria-pressed="true"] .pv-t b { color: #fff; }
.pv-tp[aria-pressed="true"] .pv-t em { color: #FF8A8E; }
.pv-tp:focus-visible { outline: 3px solid #FF8A8E; outline-offset: 2px; border-radius: 8px; }
.pv-player { aspect-ratio: 16 / 9; border-radius: 22px; box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); cursor: pointer; }
.pv-poster { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: clamp(20px, 3vw, 36px);
  background: radial-gradient(120% 90% at 85% 10%, rgba(251,75,81,.28), transparent 55%), linear-gradient(160deg, #17171B 0%, #0E0E10 100%); }
.pv-poster img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .55; }
.pv-ptxt { position: relative; max-width: 80%; }
.pv-ptxt em { display: block; font-style: normal; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #FF8A8E; }
.pv-ptxt b { display: block; margin-top: 8px; font-size: clamp(1.35rem, 2.4vw, 2.2rem); line-height: 1.1; letter-spacing: -.03em; }
@media (min-width: 761px) { .pv { padding: 120px 0; } }
@media (min-width: 1024px) {
  .pv-grid { grid-template-columns: minmax(0, .85fr) minmax(0, 1.4fr); gap: 56px; }
}
@media (min-width: 1024px) and (max-height: 860px) { .pv { padding: 96px 0; } .pv-tp { padding: 12px 8px 12px 0; } }
`;

export default function Perspectives() {
  const scope = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const film = P.films[i];
  usePauseOffscreen(scope, ".pv-player");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = { trigger: ".pv-grid", start: "top 80%", toggleActions: "play none none none" as const };
        gsap.from(".pv-lead, .pv-list li", { y: 26, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, scrollTrigger: once });
        gsap.from(".pv-player", { y: 60, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once });
      });
    },
    { scope },
  );

  // The coral marker slides to the chosen film; the poster text eases in.
  useGSAP(
    () => {
      const btn = scope.current?.querySelectorAll<HTMLElement>(".pv-list li")[i];
      if (!btn) return;
      const reduced = window.matchMedia(REDUCED).matches;
      gsap.to(".pv-marker", { y: btn.offsetTop + 12, height: btn.offsetHeight - 24, duration: reduced ? 0 : 0.6, ease: EASE });
      if (!reduced) gsap.fromTo(".pv-ptxt", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE });
    },
    { dependencies: [i], scope },
  );

  return (
    <section id="watch" ref={scope} aria-labelledby="pv-title" className="pv">
      <style dangerouslySetInnerHTML={{ __html: CSS + LYT_CSS + PAUSE_OFFSCREEN_CSS }} />
      <div className="mx-auto max-w-[1340px] px-4 pv-grid">
        <div>
          <p className="label text-coral" style={{ marginBottom: 18 }}>{P.kicker}</p>
          <BlurReveal as="h2" className="display pv-h2">
            <span id="pv-title" style={{ display: "inline", color: "inherit" }}>
              {P.title[0]} <span>{P.title[1]}</span>
            </span>
          </BlurReveal>
          <p className="pv-lead">{P.lead}</p>
          <div className="pv-list-box">
          <span className="pv-marker" aria-hidden />
          <ol className="pv-list" aria-label="Films">
            {P.films.map((f, k) => (
              <li key={f.title}>
                <button type="button" className="pv-tp" aria-pressed={k === i} onClick={() => setI(k)}>
                  <span className="pv-n">{String(k + 1).padStart(2, "0")}</span>
                  <span className="pv-t">
                    <b>{f.title}</b>
                    <em>{f.type}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          </div>
        </div>

        <LiteYouTube id={film.yt} title={film.title} className="pv-player" playLabel={`Play film: ${film.title}`}>
          <div className="pv-poster" aria-hidden>
            {P.poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={P.poster} alt="" loading="lazy" />
            ) : null}
            <span className="pv-ptxt">
              <em>{film.type}</em>
              <b className="display">{film.title}</b>
            </span>
          </div>
        </LiteYouTube>
      </div>
    </section>
  );
}
