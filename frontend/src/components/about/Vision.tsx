"use client";
import { useRef } from "react";
import { vision } from "@/content/about";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import RiseHeading from "@/components/motion/RiseHeading";
import Photo from "@/components/ui/Photo";

/**
 * Three milestones. As the row scrolls in, each marker drops its line down to a photo card
 * that swings up from a tilt and settles straight; the pill label slides in last.
 */
export default function Vision() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        // On short screens (14-inch laptops) the row is tall for the screen, so the scrubbed swing used to
        // still be mid-way (cards tilted, offset, half-faded) while the cards sat in the middle of the view.
        // There it now finishes earlier, so the three cards are straight and level by the time you read them.
        const short = window.innerHeight <= 860;
        gsap.utils.toArray<HTMLElement>(".vs-col").forEach((col, i) => {
          const tilt = [-7, 5, -4][i % 3];
          const tl = gsap.timeline({
            scrollTrigger: { trigger: col, start: "top 90%", end: short ? "top 58%" : "top 30%", scrub: 0.8 },
          });
          tl.from(col.querySelector(".vs-line"), { scaleY: 0, transformOrigin: "top", ease: "none", duration: 0.5 })
            .from(col.querySelector(".vs-card"), { yPercent: 35, rotate: tilt, autoAlpha: 0, ease: "power2.out", duration: 0.8 }, 0.1)
            .from(col.querySelector(".vs-pill"), { xPercent: 40, autoAlpha: 0, ease: "power2.out", duration: 0.4 }, 0.55);
          gsap.from(col.querySelector(".vs-tag"), {
            y: 30,
            autoAlpha: 0,
            duration: 1.1,
            ease: EASE,
            delay: i * 0.08,
            scrollTrigger: { trigger: col, start: "top 90%", toggleActions: "play none none none" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <section ref={scope} className="bg-ground pb-28 md:pb-40">
      {/* Short laptop screens: the photo cards keep their width but are less tall (4:3.4 instead of 4:4.6,
          they were ~390px tall at 1366x768), so the whole row of three fits on screen together and still
          lines up with the columns. Taller screens are unchanged. */}
      <style dangerouslySetInnerHTML={{ __html: "@media (min-width:640px) and (max-height:860px){.vs-card>:first-child{aspect-ratio:4/3.4!important}.vs-ol{margin-top:56px!important}}" }} />
      {/* Centred columns: tried and switched off (left-aligned reads better as a timeline). To bring it back:
      <style dangerouslySetInnerHTML={{ __html: ".vs-col{display:flex;flex-direction:column;align-items:center;text-align:center}.vs-col .vs-line{margin-left:0!important}.vs-col .vs-card{margin-left:0!important}" }} /> */}
      {/* Left-aligned timeline: the card's small sideways nudge (md:ml-4) is removed, so the title, marker,
          line and the card's left edge all sit on one straight vertical line. */}
      <style dangerouslySetInnerHTML={{ __html: ".vs-col .vs-card{margin-left:0!important}" }} />
      <div className="mx-auto max-w-[1340px] px-4">
        <RiseHeading
          lines={vision.lines.map((t) => ({ text: t }))}
          className="display text-center text-[clamp(2.75rem,7.4vw,7rem)] leading-[0.9] tracking-[-0.045em] uppercase"
        />

        <ol className="vs-ol mt-16 grid gap-14 sm:grid-cols-3 sm:gap-6 md:mt-24">
          {vision.milestones.map((m) => (
            <li key={m.tag} className="vs-col">
              <p className="vs-tag display text-[clamp(1.75rem,2.6vw,2.25rem)] tracking-[-0.03em]">{m.tag}</p>
              <span aria-hidden className="mt-4 block size-3 rounded-[2px] bg-coral" />
              <span aria-hidden className="vs-line ml-[5.5px] block h-16 w-px bg-gradient-to-b from-ink/50 to-ink/0 md:h-24" />
              <div className="vs-card relative -mt-4 w-[86%] md:ml-4 md:w-[80%]">
                <Photo className="aspect-[4/4.6] w-full rounded-[10px]" alt="" need={m.need} sizes="(min-width: 640px) 28vw, 86vw" />
                <span className="vs-pill absolute -right-4 bottom-5 rounded-[6px] bg-coral px-3.5 py-2 text-[12px] font-semibold tracking-[0.02em] text-white uppercase shadow-[0_12px_30px_-10px_rgba(251,75,81,0.6)]">
                  {m.pill}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
