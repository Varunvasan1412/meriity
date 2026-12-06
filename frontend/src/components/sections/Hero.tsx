"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { hero, heroVideo } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import { onStingerLift } from "@/lib/stinger";
import RollText from "@/components/motion/RollText";
import { ArrowUpRight } from "@/components/ui/Icons";
import PhotoDepth from "@/components/hero/PhotoDepth";

// Time each statement stays up. Was 5500ms; now 4000ms, the same as meriity-homepage.html.
// const SLIDE_DURATION = 5500;
const SLIDE_DURATION = 4000;

// Mobile hero, client's option A ("Gradient fade"): the city shows clearly behind the big statement,
// then fades to solid black where the smaller text and buttons sit. Also slightly quicker statement
// transitions. Kept here so it applies even if the global CSS pipeline is stale.
const HERO_CSS = `
.animate-hero-lead { animation-duration: .42s; } /* was .55s (27 Nov: a bit quicker) */
.animate-hero-punch { animation-duration: .5s; animation-delay: .03s; } /* was .65s / .04s */
.hero-m-band { position: absolute; left: 0; right: 0; top: 0; height: 72%; z-index: -10; }
.hero-m-band::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(7,7,7,.6) 0%, rgba(7,7,7,.25) 20%, rgba(7,7,7,.3) 50%, rgba(7,7,7,.8) 78%, #070707 100%); }
@media (max-width: 767px) {
  .hero-legibility { background: none !important; }
  .hero-copy .lead-text, .hero-copy .punch-text { text-shadow: 0 2px 18px rgba(0,0,0,.6), 0 1px 3px rgba(0,0,0,.5); }
}
@media (min-width: 768px) { .hero-m-band { display: none; } }
/* Hero heading and support copy, sized as in meriity-homepage.html. */
.hero-h { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 30px; line-height: 1.2; font-weight: 800;
  text-transform: uppercase; letter-spacing: -.3px; color: #fff; }
.hero-support { margin: 12px 0 0; max-width: 640px; font-size: 18px; line-height: 1.55; color: #C9C5D6; }
@media (max-width: 760px) { .hero-h { font-size: 22px; } }
/* 14-inch laptops (short desktop screens, e.g. 1366x768 / 1536x864 with the browser bar): fit everything
   from the statement down to the service buttons in one view. Taller and narrower screens are untouched. */
@media (min-width: 1024px) and (max-height: 860px) {
  .hero-copy { padding-top: 76px !important; padding-bottom: 20px !important; }
  .hero-stage { padding-top: 8px !important; padding-bottom: 8px !important; }
  /* Room for a two-line statement, so the dashes don't jump as statements change. */
  .hero-title-box { min-height: calc(min(6.4vw, 10.5svh) * 1.72 + 3rem) !important; }
  .hero-copy .lead-text { font-size: clamp(.95rem, 1.6vw, 1.5rem) !important; }
  .hero-copy .punch-text { margin-top: 8px !important; font-size: clamp(2.75rem, min(6.4vw, 10.5svh), 6rem) !important; }
  .hero-dots { margin-top: 10px !important; }
  .hero-bottom { gap: 14px !important; padding-top: 16px !important; }
  .hero-h { font-size: 24px; }
  .hero-support { margin-top: 8px; font-size: 16px; }
  .hero-svc { height: 48px !important; }
}
`;

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  const [statementIdx, setStatementIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((targetIdx: number) => {
    setStatementIdx(targetIdx);
  }, []);

  // Auto rotation with hover pause
  useEffect(() => {
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || isPaused) return;

    const timer = setInterval(() => {
      setStatementIdx((prev) => (prev + 1) % hero.statements.length);
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isPaused]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        // Starts once the logo stinger lifts, after the headline has begun to resolve.
        // was duration 1.2, stagger 0.08, delay 0.9 (27 Nov: a bit quicker)
        const fades = gsap.from(".hero-fade", { y: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.06, delay: 0.6, paused: true });
        const offLift = onStingerLift(() => fades.restart(true));
        return () => offLift();
      });
    },
    { scope },
  );

  const curr = hero.statements[statementIdx];

  return (
    <section id="top" ref={scope} className="relative z-40 flex min-h-[100svh] flex-col overflow-hidden bg-[#070707] text-on-dark">
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      {heroVideo.mp4 || heroVideo.webm ? (
        <video
          className="absolute inset-0 -z-10 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={heroVideo.poster || undefined}
          aria-hidden
        >
          {heroVideo.webm && <source src={heroVideo.webm} type="video/webm" />}
          {heroVideo.mp4 && <source src={heroVideo.mp4} type="video/mp4" />}
        </video>
      ) : (
        <>
          {/* Mobile: crisp static 9:16 vertical night cityscape with zero low-poly distortion */}
          {/* Previous mobile image (full-bleed, skyline sat behind the small text and buttons):
          <Image src="/hero/city-mobile.jpg" alt="Melbourne skyline at night" fill priority unoptimized aria-hidden
            className="absolute inset-0 -z-10 size-full object-cover object-center md:hidden" /> */}
          <div className="hero-m-band" aria-hidden>
            <Image
              src="/hero/city-mobile.jpg"
              alt=""
              fill
              priority
              unoptimized
              style={{ objectFit: "cover", objectPosition: "50% 62%" }}
            />
          </div>
          {/* Tablet & Desktop: interactive 3D depth scene */}
          <PhotoDepth
            className="absolute inset-0 -z-10 size-full hidden md:block"
            src="/hero/city.jpg"
            depth="/hero/city-depth.png"
            focal={[0.55, 0.35]}
          />
        </>
      )}
      {/* Legibility: darken behind the headline and links without crushing the city */}
      <div
        aria-hidden
        className="hero-legibility pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.45)_0%,rgba(7,7,7,0.15)_35%,rgba(7,7,7,0.75)_100%)] md:bg-[linear-gradient(90deg,rgba(7,7,7,0.72)_0%,rgba(7,7,7,0.38)_38%,rgba(7,7,7,0)_64%),linear-gradient(0deg,rgba(7,7,7,0.85)_0%,rgba(7,7,7,0)_32%)]"
      />
      {/* Cinematic finish over the scene: soft vignette and film grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block bg-[radial-gradient(130%_100%_at_60%_45%,transparent_60%,rgba(0,0,0,0.6)_100%)]" />
      <div aria-hidden className="hero-grain pointer-events-none absolute -inset-[10%]" />

      <div className="hero-copy relative mx-auto flex w-full max-w-[1340px] flex-1 flex-col justify-between px-4 pt-24 pb-8 sm:px-6 md:pt-[72px] md:pb-10">
        {/* Rotating Headline Statements */}
        <div
          className="hero-stage flex flex-1 flex-col justify-center py-6 sm:py-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="display hero-title hero-title-box uppercase min-h-[160px] sm:min-h-[200px] lg:min-h-[250px] flex flex-col justify-center">
            <div key={statementIdx} className="overflow-hidden py-1">
              <span className="lead-text block text-[clamp(1rem,2.2vw,2rem)] font-bold tracking-[-0.01em] text-on-dark-soft animate-hero-lead">
                {curr.lead}
              </span>
              <span className="punch-text hero-giant mt-3 block text-[clamp(2.5rem,min(11vw,9.5svh),4.75rem)] sm:text-[clamp(3.2rem,min(10.5vw,11svh),5.75rem)] lg:text-[clamp(3.4rem,min(8vw,12svh),7.25rem)] animate-hero-punch">
                {curr.punch[0]} <span className="text-coral drop-shadow-[0_0_24px_rgba(251,75,81,0.3)]">{curr.punch[1]}</span>
                {curr.punch[2] ? ` ${curr.punch[2]}` : null}
              </span>
            </div>
          </div>

          {/* Dots / Dashes Indicator from meriity-homepage.html (large 36px touch/click target) */}
          <div className="hero-dots flex items-center gap-1.5 mt-6 sm:mt-7" aria-label="Statement slide navigation">
            {hero.statements.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToSlide(i)}
                className="group relative flex h-9 items-center justify-center px-1 cursor-pointer focus:outline-none"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === statementIdx ? "true" : undefined}
              >
                <span
                  className={`block h-1 rounded-[2px] transition-all duration-300 pointer-events-none ${
                    i === statementIdx
                      ? "w-12 bg-coral shadow-[0_0_10px_rgba(251,75,81,0.6)]"
                      : "w-4 bg-[#3A3A42] group-hover:bg-white/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Hero Footer: Heading, Support Copy & CTAs from meriity-homepage.html */}
        <div className="hero-bottom flex flex-col gap-6 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[620px]">
              {/* Previous: the second line ran on after the first from 640px up, in grey sentence case.
              <h2 className="text-[clamp(1.1rem,1.8vw,1.5rem)] font-extrabold uppercase tracking-[-0.02em] text-white">
                {hero.heading} <span className="text-on-dark-soft block normal-case sm:inline">{hero.subheading}</span>
              </h2>
              <p className="mt-2 text-[clamp(0.85rem,1.05vw,1rem)] leading-[1.5] text-on-dark-soft">{hero.support}</p> */}
              {/* As in the HTML: two lines (a line break between them), both white and uppercase. */}
              {/* Was an h2: the home page had no h1. Same look, now the page's main heading. */}
              <h1 className="hero-h">
                {hero.heading}
                <br />
                {hero.subheading}
              </h1>
              <p className="hero-support">{hero.support}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-coral px-6 text-[14px] sm:text-[15px] font-bold text-white transition-colors duration-300 hover:bg-coral-deep shadow-lg shadow-coral/25"
              >
                Book a Growth Call <span aria-hidden="true">→</span>
              </a>
              {/* Was href="#framework"; the HTML sends this button to the Growth Score section. */}
              <a
                href="#trust-check"
                className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/20 bg-white/5 px-6 text-[14px] sm:text-[15px] font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/40 hover:bg-white/10"
              >
                Check Your Growth Score
              </a>
            </div>
          </div>

          {/* 4 Core Services Buttons */}
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {hero.services.map((l) => (
              <li key={l.label} className="hero-fade">
                <a
                  href={l.href}
                  className="hero-svc group group/roll flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#161616]/90 px-2 text-[12px] sm:text-[13px] md:h-14 md:text-[14px] font-bold uppercase ring-1 ring-white/10 transition-colors duration-300 hover:bg-[#1f1f1f]"
                >
                  <RollText text={l.label} hoverClass="text-coral" />
                  <ArrowUpRight className="size-4 text-on-dark-soft transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
