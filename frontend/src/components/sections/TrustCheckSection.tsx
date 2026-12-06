"use client";
import { useRef, useState } from "react";
import { scoreSection as S, ratingLabels, type Rating } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import Button from "@/components/ui/Button";

// Level colours, as in the HTML: needs work red, patchy amber, strong green.
const LEVEL_COLORS = ["#FB4B51", "#E8A13A", "#2F8F4E"] as const;

// Pills styled here (not in globals.css) so they apply even when the CSS pipeline is stale.
const PILL_CSS = `
.tc-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
.tc-pill { min-height: 36px; padding: 0 13px; border-radius: 999px; border: 1.5px solid #D6D4DC; background: #fff;
  color: #101010; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: background-color .3s, border-color .3s, color .3s, transform .3s; }
.tc-pill:hover { border-color: #101010; }
.tc-pill[aria-pressed="true"] { background: #101010; border-color: #101010; color: #fff; }
.tc-pill:active { transform: scale(.97); }
/* Updated HTML: section now follows Proof, so it needs its own top spacing. */
.tc-sec { padding: 96px 0; }
@media (min-width: 761px) { .tc-sec { padding: 120px 0; } }
@media (min-width: 1024px) and (max-height: 860px) { .tc-sec { padding: 96px 0; } }
/* Fieldsets default to min-width: min-content, which pushed the rows ~35px past a phone screen. */
.tc-list fieldset { min-width: 0; }
.tc-grid > * { min-width: 0; }
/* Under the rows: a "full picture" link to the ten-foundation check. */
.tc-more { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 24px; margin-top: 20px; padding: 18px 22px;
  border-radius: 16px; background: #fff; border: 1px solid #E4E2E8; font-size: 15px; color: #5A5664; }
.tc-more a { font-weight: 800; color: #C4323A; transition: color .3s; }
.tc-more a:hover { color: #FB4B51; }
/* Phones and tablets: a small score bar that stays at the bottom of the screen while you rate. */
.tc-mini { position: sticky; bottom: 12px; z-index: 5; display: flex; align-items: baseline; gap: 6px; margin-top: 14px; padding: 14px 18px;
  border-radius: 14px; background: #093160; color: #fff; box-shadow: 0 18px 34px -18px rgba(9,49,96,.6); }
.tc-mini-k { margin-right: 6px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #C7CFE0; }
.tc-mini b { font-size: 28px; font-weight: 900; line-height: 1; }
.tc-mini em { font-style: normal; font-size: 15px; color: #C7CFE0; }
.tc-mini-v { margin-left: auto; max-width: 160px; text-align: right; font-size: 13px; font-weight: 700; line-height: 1.3; }
@media (min-width: 1024px) { .tc-mini { display: none; } }
/* In the panel: where to start, based on the weakest answer. */
.tc-start { margin-top: 16px; padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,.08); font-size: 15px; line-height: 1.45; color: #D5DBE8; }
.tc-start b { color: #fff; }
`;

const verdictFor = (score: number) => S.verdicts.find((v) => score <= v.max) ?? S.verdicts[S.verdicts.length - 1];

/**
 * The Growth Score as an instrument: six areas as large typographic rows, each rated with a
 * three-bar signal meter; a sticky dark panel reads out the live score out of 10.
 */
export default function TrustCheckSection() {
  const scope = useRef<HTMLElement>(null);
  const scoreEl = useRef<HTMLSpanElement>(null);
  const [ratings, setRatings] = useState<Rating[]>(S.areas.map((a) => a.example));
  const [touched, setTouched] = useState(false);
  // Out of 10: the six ratings (0–2 each) as a share of the maximum.
  const score = Math.round((ratings.reduce<number>((a, b) => a + b, 0) / (S.areas.length * 2)) * 10);
  const shown = useRef(score);
  const verdict = verdictFor(score);
  // Best place to start: the first of the lowest-rated areas (as in the HTML).
  const lowest = ratings.reduce<number>((m, r, i) => (r < ratings[m] ? i : m), 0);
  const allStrong = ratings[lowest] === 2;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".tc-row", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: EASE,
          stagger: 0.08,
          scrollTrigger: { trigger: ".tc-list", start: "top 82%", toggleActions: "play none none none" },
        });
        gsap.from(".tc-panel", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: { trigger: ".tc-list", start: "top 82%", toggleActions: "play none none none" } });
      });
    },
    { scope },
  );

  // Count the big number to the new score.
  useGSAP(
    () => {
      const o = { v: shown.current };
      gsap.to(o, {
        v: score,
        duration: 0.7,
        ease: "power3.out",
        onUpdate: () => {
          shown.current = o.v;
          if (scoreEl.current) scoreEl.current.textContent = String(Math.round(o.v));
        },
      });
    },
    { dependencies: [score], scope },
  );

  const rate = (i: number, v: Rating) => {
    setTouched(true);
    setRatings((r) => r.map((x, j) => (j === i ? v : x)));
  };

  return (
    <section id="trust-check" ref={scope} aria-labelledby="tc-title" className="tc-sec bg-ground">
      <style dangerouslySetInnerHTML={{ __html: PILL_CSS }} />
      {/* It used to follow the white photo section with no top padding; it now follows Proof (updated HTML), so .tc-sec spaces it. */}
      <div className="mx-auto max-w-[1340px] px-4">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="label text-coral" style={{ marginBottom: 18 }}>{S.kicker}</p>
            <BlurReveal as="h2" className="display text-[clamp(2.75rem,6vw,5.375rem)] text-ink">
              <span id="tc-title">
                {S.title[0]} <span className="text-coral">{S.title[1]}</span>
              </span>
            </BlurReveal>
          </div>
          <p className="max-w-[40ch] text-lg leading-relaxed text-ink-soft lg:justify-self-end">{S.intro}</p>
        </div>

        <div className="tc-grid mt-14 grid gap-10 md:mt-20 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="min-w-0">
          <ol className="tc-list border-t border-ink/15">
            {S.areas.map((t, i) => {
              const r = ratings[i];
              return (
                <li key={t.title} className="tc-row border-b border-ink/15">
                  <fieldset className="group relative grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-4 overflow-hidden rounded-2xl px-2 py-7 transition-[padding] duration-500 ease-out-expo hover:px-6 sm:grid-cols-[3rem_1fr_auto] md:py-8">
                    <span className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 rounded-2xl bg-[#093160] transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                    <legend className="sr-only">
                      {t.title}: {t.question}
                    </legend>
                    <span className="tabular relative z-10 self-start pt-2 text-[14px] font-semibold text-ink-soft transition-colors duration-500 group-hover:text-white/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="relative z-10">
                      <p className="label text-coral transition-colors duration-500 group-hover:text-white/70" style={{ marginBottom: 6 }}>
                        {t.area}
                      </p>
                      <p className="display text-[clamp(1.6rem,2.6vw,2.4rem)] text-ink transition-colors duration-500 group-hover:text-white">
                        {t.title}
                      </p>
                      <p className="mt-1.5 text-[16px] text-ink-soft transition-colors duration-500 group-hover:text-white/80">
                        {t.question}
                      </p>
                      {/* Pills: the main way to rate (the bars beside them are clickable too). */}
                      <div className="tc-pills" role="radiogroup" aria-label={`${t.title} rating`}>
                        {ratingLabels.map((label, v) => (
                          <button key={label} type="button" role="radio" aria-checked={r === v} aria-pressed={r === v} onClick={() => rate(i, v as Rating)} className="tc-pill">
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Signal meter: three ascending bars; click a bar to set that level. */}
                    <div className="relative z-10 col-start-2 flex items-end gap-4 sm:col-start-3">
                      <div className="flex items-end gap-1.5" aria-hidden>
                        {ratingLabels.map((label, v) => {
                          const filled = v <= r;
                          return (
                            <button
                              key={label}
                              type="button"
                              tabIndex={-1}
                              aria-label={label}
                              onClick={() => rate(i, v as Rating)}
                              className="group/bar grid h-12 w-5 cursor-pointer items-end"
                            >
                              <span
                                className={`block w-full rounded-[3px] transition-[background-color,transform] duration-500 ease-out-expo group-hover/bar:scale-y-110 ${
                                  filled ? "" : "bg-stone group-hover:bg-white/25 group-hover/bar:bg-white/40"
                                }`}
                                style={{
                                  height: `${14 + v * 15}px`,
                                  transformOrigin: "bottom",
                                  // Filled bars take the chosen level's colour: red, amber or green.
                                  ...(filled ? { backgroundColor: LEVEL_COLORS[r] } : null),
                                }}
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="w-[5.5rem] pb-0.5 text-[14px] font-semibold text-ink transition-colors duration-500 group-hover:text-white" aria-hidden>
                        {ratingLabels[r]}
                      </span>
                    </div>
                  </fieldset>
                </li>
              );
            })}
          </ol>
            {/* Mobile score bar (hidden from 1024px, where the panel sits beside the rows). */}
            <div className="tc-mini" aria-hidden>
              <span className="tc-mini-k">{S.miniLabel}</span>
              <b className="tabular">{score}</b>
              <em>/10</em>
              <span className="tc-mini-v">{verdict.title}</span>
            </div>
            <p className="tc-more">
              <span>{S.more.lead}</span>
              <a href={S.more.href}>
                {S.more.label} <span aria-hidden>&rarr;</span>
              </a>
            </p>
          </div>

          {/* Live read-out */}
          <aside className="tc-panel self-start rounded-[16px] bg-night p-6 text-on-dark sm:p-8 lg:sticky lg:top-28">
            <p className="display tabular flex items-baseline leading-none" aria-live="polite">
              <span ref={scoreEl} className="text-[clamp(5rem,10vw,9rem)]">
                {score}
              </span>
              <span className="ml-2 text-[2rem] text-on-dark-soft">/10</span>
              <span className="sr-only"> Growth score {score} out of 10</span>
            </p>

            {/* Ten segments, one per point */}
            <div className="mt-6 grid grid-cols-10 gap-1" aria-hidden>
              {Array.from({ length: 10 }, (_, k) => (
                <span
                  key={k}
                  className={`h-2 rounded-[2px] transition-colors duration-500 ${k < score ? "" : "bg-white/12"}`}
                  // Coral while there are gaps; green once the score reaches 7.
                  style={{ transitionDelay: `${k * 30}ms`, ...(k < score ? { backgroundColor: score >= 7 ? "#2F8F4E" : "#FB4B51" } : null) }}
                />
              ))}
            </div>

            <p className="display mt-8 text-[1.75rem] leading-tight">{verdict.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-on-dark-soft">{verdict.body}</p>
            <p className="tc-start">
              {allStrong ? (
                <>
                  {S.allStrong.lead} <b>{S.allStrong.bold}</b>
                </>
              ) : (
                <>
                  {S.startLabel} <b>{S.areas[lowest].title}</b>
                </>
              )}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-on-dark-soft" style={{ opacity: 0.75 }}>
              {touched ? S.yourNote : S.exampleNote}
            </p>
            <Button href={S.cta.href} className="mt-8 w-full justify-between">
              {S.cta.label}
            </Button>
            <p className="mt-4 text-[13px] leading-relaxed text-on-dark-soft">{S.ctaNote}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
