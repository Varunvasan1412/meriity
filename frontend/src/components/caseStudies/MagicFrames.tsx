"use client";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import type { magicFrames, CaseStudy } from "@/content/caseStudies";
import { CS_CSS, CaseHero, heroIn, About, Challenge, Outcomes, scoreIn, QuoteBand, NextCase, Head, Count, pad } from "./shared";

/**
 * MAGIC FRAMES: "The festive sprint".
 * A photography studio with no time to spare. Signature sections: the studio's motto as a kinetic line, the sprint
 * as a film strip (frames expose one by one as you scroll), hyper-local targeting as a viewfinder with a sweeping
 * focus ring, and the campaign as a narrowing lens: impressions → people reached → quality leads.
 */
const CSS = `
/* Motto */
.mf-motto { display: flex; flex-wrap: wrap; gap: 0 .35em; margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(48px, 9vw, 150px);
  line-height: .9; font-weight: 900; letter-spacing: -.055em; }
.mf-motto span:nth-child(2) { color: #EC565D; }
.mf-motto span:nth-child(3) { color: #C9C6D1; }

/* Film strip */
.mf-strip { position: relative; padding: 30px 0; background: #17171B; border-radius: 22px; overflow: hidden; }
.mf-strip::before, .mf-strip::after { content: ""; position: absolute; left: 0; right: 0; height: 14px;
  background: radial-gradient(circle at 12px 7px, #0E0E10 4.5px, transparent 5px) 0 0 / 28px 14px repeat-x; }
.mf-strip::before { top: 8px; }
.mf-strip::after { bottom: 8px; }
.mf-frames { list-style: none; margin: 0; padding: 0 16px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.mf-frames li { position: relative; display: flex; flex-direction: column; gap: 8px; min-height: 190px; padding: 22px 20px; border-radius: 12px; background: #222228; color: #8F8C99;
  transition: background-color .6s, color .6s; }
.mf-frames li .w { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #5A5664; transition: color .6s; }
.mf-frames li h3 { margin: auto 0 0; font-size: 24px; line-height: 1.05; font-weight: 900; letter-spacing: -.03em; color: #B9B6C2; transition: color .6s; }
.mf-frames li p { margin: 0; font-size: 15px; line-height: 1.45; }
.mf-frames li .no { position: absolute; right: 16px; top: 18px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; }
.mf-frames li.on { background: #fff; color: #5A5664; }
.mf-frames li.on .w { color: #C4323A; }
.mf-frames li.on h3 { color: #111; }
.mf-frames li.on:last-child { background: #D03C44; color: #FFE3E4; }
.mf-frames li.on:last-child .w, .mf-frames li.on:last-child h3 { color: #fff; }
@media (min-width: 641px) { .mf-frames { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .mf-frames { grid-template-columns: repeat(5, minmax(0, 1fr)); } .mf-frames li { min-height: 240px; } }

/* Viewfinder targeting + steps */
.mf-ap { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.mf-vf { position: relative; aspect-ratio: 1; max-width: 520px; width: 100%; margin: 0 auto; }
.mf-vf svg { width: 100%; height: 100%; display: block; overflow: visible; }
.mf-vf .ring { fill: none; stroke: #DEDCE3; stroke-width: 1.5; }
.mf-vf .ring.c { stroke: #EC565D; stroke-width: 2.5; }
.mf-vf .lbl { font: 800 12px Inter, system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; fill: #111; }
.mf-vf .sub { font: 600 11px Inter, system-ui, sans-serif; fill: #8F8C99; }
.mf-vf .corner { fill: none; stroke: #111; stroke-width: 4; stroke-linecap: round; }
.mf-vf .dot { fill: #EC565D; }
.mf-sweep { transform-origin: 260px 260px; animation: mf-sweep 6s linear infinite; }
.mf-sweep path { fill: url(#mf-beam); }
@keyframes mf-sweep { to { transform: rotate(360deg); } }
.mf-plat { position: absolute; left: 50%; bottom: -6px; translate: -50% 0; display: flex; gap: 8px; }
.mf-plat span { padding: 7px 14px; border-radius: 999px; background: #0E0E10; color: #fff; font-size: 13px; font-weight: 700; }
.mf-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.mf-steps li { display: grid; grid-template-columns: 54px minmax(0, 1fr); gap: 4px 16px; padding: 22px; border-radius: 20px; background: #F2F2F3; }
.mf-steps .n { grid-row: span 3; display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #0E0E10; color: #fff;
  font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; }
.mf-steps small { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.mf-steps h3 { margin: 0; font-size: 21px; line-height: 1.15; font-weight: 900; letter-spacing: -.02em; }
.mf-steps p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #5A5664; }
@media (min-width: 1001px) { .mf-ap { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 72px; } }

/* Lens funnel */
.mf-lens { display: grid; gap: 10px; margin-bottom: 48px; }
.mf-lens > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 0 auto; width: 100%; min-height: 96px; padding: 18px 26px; border-radius: 999px;
  background: #17171B; border: 1px solid #2A2A30; transform-origin: 50% 50%; }
.mf-lens > div:last-child { background: #D03C44; border-color: #D03C44; }
.mf-lens b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(30px, 4vw, 58px); line-height: 1; font-weight: 900; letter-spacing: -.045em; }
.mf-lens span { font-size: 15px; font-weight: 600; color: #C9C6D1; text-align: right; }
.mf-lens > div:last-child span { color: #FFE3E4; }
@media (min-width: 761px) { .mf-lens > div { width: var(--w); } }
/* Shutter: the aperture opens with the scroll (pinned) and the campaign's figures come into focus one by one. */
.mf-shut { position: relative; overflow: hidden; background: #0E0E10; color: #fff; }
.mf-stage { position: relative; height: 100vh; height: 100svh; min-height: 560px; display: grid; place-items: center; overflow: hidden; }
.mf-ph { position: absolute; inset: 0; clip-path: circle(var(--r, 75%) at 50% 50%); }
.mf-ph img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(var(--s, 1)); }
.mf-ph::after { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, rgba(14,14,16,.35), rgba(14,14,16,.8)); }
.mf-ring { position: absolute; left: 50%; top: 50%; width: min(86vmin, 760px); aspect-ratio: 1; translate: -50% -50%; pointer-events: none; }
.mf-ring svg { width: 100%; height: 100%; display: block; overflow: visible; }
.mf-ring .r1 { fill: none; stroke: rgba(255,255,255,.35); stroke-width: 1.5; stroke-dasharray: 2 10; }
.mf-ring .r2 { fill: none; stroke: #EC565D; stroke-width: 3; stroke-dasharray: 60 30; }
.mf-ring .r3 { fill: none; stroke: rgba(255,255,255,.18); stroke-width: 18; stroke-dasharray: 1 14; }
.mf-ring g { transform-origin: 50% 50%; transform-box: view-box; }
.mf-cap { position: relative; z-index: 1; display: flex; flex-wrap: wrap; justify-content: center; gap: 24px 48px; padding: 0 16px; text-align: center; }
.mf-cap div b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(64px, 11vw, 170px); line-height: .85; font-weight: 900; letter-spacing: -.06em;
  text-shadow: 0 10px 40px rgba(0,0,0,.5); }
.mf-cap div:last-child b { color: #FF8A8E; }
.mf-cap div span { display: block; margin-top: 12px; font-size: 14px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #D6D3E0; }
.mf-shut.is-pin .mf-cap { display: block; }
.mf-shut.is-pin .mf-cap div { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: max-content; max-width: 92vw; opacity: 0; scale: .92;
  transition: opacity .6s cubic-bezier(.16,1,.3,1), scale .8s cubic-bezier(.16,1,.3,1); }
.mf-shut.is-pin .mf-cap div.on { opacity: 1; scale: 1; }
.mf-steps-dots { position: absolute; left: 50%; bottom: 36px; translate: -50% 0; display: flex; gap: 10px; z-index: 1; }
.mf-steps-dots i { width: 36px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.25); transition: background-color .4s; }
.mf-steps-dots i.on { background: #EC565D; }
.mf-shut-k { position: absolute; left: 0; right: 0; top: 96px; z-index: 1; text-align: center; }

/* THE CAMPAIGN: the Christmas Mini Sessions ad as it appeared in the feed (an illustration), with the results
   arriving around the phone as notifications. */
.mf-cam { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: center; }
.mf-cam-copy .gm-lead { margin-top: 18px; }
.mf-cam-copy ul { list-style: none; margin: 28px 0 0; padding: 0; display: grid; gap: 10px; }
.mf-cam-copy li { display: flex; gap: 12px; align-items: center; font-size: 16.5px; font-weight: 600; }
.mf-cam-copy li::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; }
.mf-phone-wrap { position: relative; display: grid; place-items: center; padding: 30px 0; }
.mf-phone { position: relative; width: min(320px, 78vw); aspect-ratio: 9 / 19.5; padding: 12px; border-radius: 48px; background: #0E0E10; box-shadow: 0 60px 100px -50px rgba(14,14,16,.7), inset 0 0 0 2px #2A2A30; }
.mf-phone::before { content: ""; position: absolute; left: 50%; top: 22px; width: 90px; height: 24px; translate: -50% 0; border-radius: 14px; background: #0E0E10; z-index: 2; }
.mf-feed { height: 100%; border-radius: 38px; overflow: hidden; background: #fff; color: #111; display: flex; flex-direction: column; }
.mf-feed-top { display: flex; align-items: center; gap: 10px; padding: 52px 14px 10px; }
.mf-feed-top i { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, #EC565D, #A8262E); display: grid; place-items: center; color: #fff; font-style: normal; font-size: 12px; font-weight: 900; }
.mf-feed-top b { display: block; font-size: 13.5px; }
.mf-feed-top small { display: block; font-size: 11.5px; color: #8F8C99; }
.mf-feed-img { position: relative; aspect-ratio: 1; overflow: hidden; background: #17171B; }
.mf-feed-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.mf-feed-img span { position: absolute; left: 14px; bottom: 14px; padding: 8px 12px; border-radius: 10px; background: rgba(14,14,16,.75); color: #fff; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 17px; font-weight: 900; letter-spacing: -.02em; }
.mf-feed-cta { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: #F2F2F3; font-size: 13px; font-weight: 700; }
.mf-feed-cta em { font-style: normal; color: #C4323A; }
.mf-feed-act { display: flex; gap: 14px; padding: 12px 14px 6px; }
.mf-feed-act i { width: 22px; height: 22px; border-radius: 6px; border: 2px solid #111; }
.mf-feed-act i:first-child { border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; border-color: #EC565D; background: #EC565D; }
.mf-feed-cap { padding: 4px 14px; font-size: 12.5px; line-height: 1.45; color: #5A5664; }
.mf-feed-cap b { color: #111; }
.mf-note { position: absolute; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 12px 16px 12px 12px; border-radius: 18px; background: #fff;
  box-shadow: 0 24px 50px -20px rgba(14,14,16,.45); border: 1px solid #E6E4EA; white-space: nowrap; }
.mf-note i { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 12px; background: #0E0E10; color: #fff; font-style: normal; font-size: 16px; }
.mf-note.hot i { background: #D03C44; }
.mf-note b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; line-height: 1; font-weight: 900; letter-spacing: -.03em; }
.mf-note span { display: block; margin-top: 3px; font-size: 12.5px; color: #5A5664; }
.mf-note.n1 { left: 0; top: 10%; } .mf-note.n2 { right: 0; top: 30%; } .mf-note.n3 { left: 2%; bottom: 26%; } .mf-note.n4 { right: 2%; bottom: 8%; }
.mf-bob { animation: mf-bob 6s ease-in-out infinite; }
.mf-note.n2.mf-bob { animation-delay: -1.5s; } .mf-note.n3.mf-bob { animation-delay: -3s; } .mf-note.n4.mf-bob { animation-delay: -4.5s; }
@keyframes mf-bob { 50% { translate: 0 -8px; } }
.mf-illus { margin: 10px 0 0; text-align: center; font-size: 12.5px; color: #8F8C99; }
@media (max-width: 640px) { .mf-note { position: relative; left: auto !important; right: auto !important; top: auto !important; bottom: auto !important; margin-top: 10px; } .mf-phone-wrap { display: flex; flex-direction: column; } }
@media (min-width: 1001px) { .mf-cam { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 64px; } }

/* Post mockup, fuller version (27 Nov): status bar, app bar, like / comment / share / save, caption, app nav. */
.mf-feed { position: relative; }
.mf-status { display: flex; justify-content: space-between; align-items: center; padding: 16px 26px 0; height: 44px; font-size: 13px; font-weight: 700; }
.mf-status .sig { display: flex; gap: 2px; align-items: flex-end; }
.mf-status .sig i { width: 3px; border-radius: 1px; background: #111; }
.mf-status .sig i:nth-child(1) { height: 5px; } .mf-status .sig i:nth-child(2) { height: 8px; } .mf-status .sig i:nth-child(3) { height: 11px; }
.mf-app { display: flex; justify-content: space-between; align-items: center; padding: 8px 14px 6px; }
.mf-app b { font-family: "Brush Script MT", "Segoe Script", cursive; font-size: 24px; font-weight: 400; letter-spacing: 0; }
.mf-app .ic { display: flex; gap: 14px; }
.mf-feed .mf-feed-top { padding: 8px 12px; border-top: 1px solid #EFEFF2; }
.mf-feed-top .more { margin-left: auto; font-size: 12px; letter-spacing: 1px; color: #111; }
.mf-feed-img { aspect-ratio: 1; }
.mf-feed .mf-feed-cta { background: #fff; border-bottom: 1px solid #EFEFF2; color: #111; }
.mf-feed .mf-feed-cta em { color: #111; font-size: 18px; line-height: 1; }
.mf-feed .mf-feed-act { display: flex; align-items: center; gap: 14px; padding: 10px 12px 4px; color: #111; }
.mf-feed .mf-feed-act i { display: none; }
.mf-feed-act .like { color: #ED4956; }
.mf-feed-act .like svg { fill: #ED4956; }
.mf-feed-act .save { margin-left: auto; }
.mf-feed .mf-feed-cap { padding: 4px 12px 8px; }
.mf-nav { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-around; align-items: center; padding: 10px 6px 22px; background: #fff; border-top: 1px solid #EFEFF2; color: #111; }
.mf-nav .me { width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg, #EC565D, #A8262E); }
/* notes sit around the phone without covering the post's controls */
.mf-note.n1 { left: 0; top: 6%; } .mf-note.n2 { right: 0; top: 24%; } .mf-note.n3 { left: 0; top: 44%; bottom: auto; } .mf-note.n4 { right: 0; top: auto; bottom: 10%; }
@media (min-width: 641px) and (max-width: 1200px) { .mf-note { scale: .9; } }
.mf-fast { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; align-items: stretch; }
.mf-fast-n { display: flex; flex-direction: column; justify-content: center; padding: 26px; border-radius: 22px; background: #fff; color: #111; }
.mf-fast-n b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(64px, 7vw, 110px); line-height: .85; font-weight: 900; letter-spacing: -.055em; color: #D03C44; }
.mf-fast-n > span { margin-top: 10px; font-size: 17px; font-weight: 600; color: #5A5664; }
.mf-fast .cs-out { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 1001px) { .mf-fast { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); } }
`;

type MF = typeof magicFrames;

/** A small outline icon for the post mockup. */
function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function MagicFrames({ c, next }: { c: MF; next: CaseStudy }) {
  const scope = useScope();
  const words = c.motto.split(" ");
  const RINGS = [210, 160, 110, 60];

  useV2Motion(scope, (once) => {
    heroIn();
    scoreIn(once); // also animates the outcomes list
    gsap.from(".mf-motto span", { yPercent: 60, opacity: 0, duration: 1.2, ease: EASE, stagger: 0.12, scrollTrigger: once(".mf-motto") });
    // Film strip: frames expose one by one with the scroll.
    const frames = gsap.utils.toArray<HTMLElement>(".mf-frames li");
    ScrollTrigger.create({
      trigger: ".mf-strip",
      start: "top 75%",
      end: "bottom 45%",
      onUpdate: (st) => {
        const k = Math.min(frames.length, Math.floor(st.progress * frames.length) + 1);
        frames.forEach((f, i) => f.classList.toggle("on", i < k));
      },
      onLeave: () => frames.forEach((f) => f.classList.add("on")),
      onLeaveBack: () => frames.forEach((f) => f.classList.remove("on")),
    });
    const vf = gsap.timeline({ scrollTrigger: once(".mf-vf", "top 78%") });
    vf.from(".mf-vf .ring", { scale: 0.4, opacity: 0, svgOrigin: "260 260", duration: 1, ease: EASE, stagger: 0.1 })
      .from(".mf-vf .lbl, .mf-vf .sub", { opacity: 0, duration: 0.6, stagger: 0.06 }, 0.6)
      .from(".mf-vf .corner", { opacity: 0, scale: 1.2, svgOrigin: "260 260", duration: 0.8, ease: EASE }, 0.2);
    gsap.from(".mf-steps li", { x: 40, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".mf-steps") });
    // Shutter: pinned; the aperture opens, the focus rings turn and the three figures come into focus in turn.
    const sh = document.querySelector<HTMLElement>(".mf-shut");
    const ph = document.querySelector<HTMLElement>(".mf-ph");
    const caps = gsap.utils.toArray<HTMLElement>(".mf-cap div");
    const dots = gsap.utils.toArray<HTMLElement>(".mf-steps-dots i");
    if (sh && ph && sh.querySelector(".mf-stage")) {
      sh.classList.add("is-pin");
      const show = (p: number) => {
        ph.style.setProperty("--r", `${12 + p * 68}%`);
        ph.style.setProperty("--s", String(1.25 - p * 0.25));
        const k = Math.min(caps.length - 1, Math.floor(p * caps.length * 0.999));
        caps.forEach((el, i) => el.classList.toggle("on", i === k));
        dots.forEach((el, i) => el.classList.toggle("on", i <= k));
      };
      show(0);
      ScrollTrigger.create({ trigger: sh, start: "top top", end: "+=220%", pin: true, scrub: true, onUpdate: (st) => show(st.progress) });
      gsap.to(".mf-ring .g1", { rotate: 120, ease: "none", scrollTrigger: { trigger: sh, start: "top top", end: "+=220%", scrub: true } });
      gsap.to(".mf-ring .g2", { rotate: -200, ease: "none", scrollTrigger: { trigger: sh, start: "top top", end: "+=220%", scrub: true } });
      gsap.to(".mf-ring .g3", { rotate: 90, scale: 1.12, ease: "none", scrollTrigger: { trigger: sh, start: "top top", end: "+=220%", scrub: true } });
    }
    // The campaign: phone rises, then the notifications pop in one by one.
    const cam = gsap.timeline({ scrollTrigger: once(".mf-phone-wrap", "top 75%") });
    cam.from(".mf-phone", { y: 80, rotate: -4, opacity: 0, duration: 1.2, ease: EASE })
      .from(".mf-feed-img img", { scale: 1.2, duration: 1.6, ease: EASE }, 0.2)
      .from(".mf-note", { scale: 0.6, opacity: 0, y: 20, duration: 0.7, ease: "back.out(1.8)", stagger: 0.35, clearProps: "transform,opacity" }, 0.7);
    // Lens funnel (now inside the shutter): kept for reference.
    if (document.querySelector(".mf-lens")) gsap.from(".mf-lens > div", { scaleX: 1.25, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.18, clearProps: "transform,opacity", scrollTrigger: once(".mf-lens", "top 80%") });
  });

  return (
    <Shell scope={scope} css={CS_CSS + CSS} cls="cs mf">
      <CaseHero c={c} />
      <About c={c} />

      {/* MOTTO */}
      <section className="gm-sec" aria-label="The studio's philosophy" style={{ paddingTop: 0 }}>
        <div className="gm-wrap">
          <p className="mf-motto display">
            {words.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </p>
        </div>
      </section>

      <Challenge c={c} />

      {/* SPRINT: film strip */}
      <section className="gm-sec dark" aria-labelledby="mf-sp-title">
        <div className="gm-wrap">
          <Head id="mf-sp-title" light eyebrow="The sprint" title={["From first call", "to a full calendar."]} lead="Engaged in November 2024. Results reported in the first month." />
          <div className="mf-strip">
            <ol className="mf-frames">
              {c.sprint.map((s, i) => (
                <li key={s.title}>
                  <span className="w">{s.when}</span>
                  <span className="no" aria-hidden="true">
                    {pad(i)}
                  </span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* APPROACH: viewfinder + steps */}
      <section className="gm-sec" aria-labelledby="mf-ap-title">
        <div className="gm-wrap">
          <Head id="mf-ap-title" eyebrow={c.approach.eyebrow} title={c.approach.title} lead={c.approach.lead} />
          <div className="mf-ap">
            <div className="mf-vf">
              <svg viewBox="0 0 520 520" role="img" aria-label="Targeting: hyper-local, demographic, behavioural and interest-based, across Meta and Google">
                <defs>
                  <linearGradient id="mf-beam" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#EC565D" stopOpacity="0" />
                    <stop offset="1" stopColor="#EC565D" stopOpacity=".28" />
                  </linearGradient>
                </defs>
                <g className="mf-sweep v2-loop">
                  <path d="M260 260 L470 260 A210 210 0 0 0 408 111 Z" />
                </g>
                {RINGS.map((r, i) => (
                  <circle key={r} className={`ring${i === RINGS.length - 1 ? " c" : ""}`} cx="260" cy="260" r={r} />
                ))}
                {c.targeting
                  .slice()
                  .reverse()
                  .map((t, i) => (
                    <g key={t.ring}>
                      <text className="lbl" x="260" y={260 - RINGS[i] + 22} textAnchor="middle">
                        {t.ring}
                      </text>
                      <text className="sub" x="260" y={260 - RINGS[i] + 38} textAnchor="middle">
                        {t.items[0]}
                      </text>
                    </g>
                  ))}
                <circle className="dot" cx="260" cy="260" r="8" />
                <path className="corner" d="M20 70 V20 H70 M450 20 H500 V70 M500 450 V500 H450 M70 500 H20 V450" />
              </svg>
              <div className="mf-plat" aria-hidden="true">
                <span>Meta</span>
                <span>Google</span>
              </div>
            </div>
            <ol className="mf-steps">
              {c.approach.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="n">{pad(i)}</span>
                  <small>{s.tag}</small>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Removed 27 Nov (client feedback): the pinned camera shutter. Kept for reference; the lens funnel below is back.
      {/ * SHUTTER * /}
      <section className="mf-shut" aria-labelledby="mf-sh-title">
        <div className="mf-stage">
          <div className="mf-ph" aria-hidden="true">
            {/ * eslint-disable-next-line @next/next/no-img-element * /}
            <img src={c.hero.image} alt="" loading="lazy" />
          </div>
          <div className="mf-ring" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              <g className="g1">
                <circle className="r1" cx="200" cy="200" r="196" />
              </g>
              <g className="g2">
                <circle className="r2" cx="200" cy="200" r="172" />
              </g>
              <g className="g3">
                <circle className="r3" cx="200" cy="200" r="150" />
              </g>
            </svg>
          </div>
          <p className="gm-eyebrow light mf-shut-k" id="mf-sh-title">
            The Christmas Mini Sessions campaign, in focus
          </p>
          <div className="mf-cap">
            {c.funnel.map((f) => (
              <div key={f.k}>
                <b className="display">{f.v}</b>
                <span>{f.k}</span>
              </div>
            ))}
          </div>
          <div className="mf-steps-dots" aria-hidden="true">
            {c.funnel.map((f) => (
              <i key={f.k} />
            ))}
          </div>
        </div>
      </section>

      */}
      {/* THE CAMPAIGN: the ad in the feed */}
      <section className="gm-sec grey" aria-labelledby="mf-cam-title">
        <div className="gm-wrap mf-cam">
          <div className="mf-cam-copy">
            <p className="gm-eyebrow">The campaign</p>
            <h2 id="mf-cam-title" className="gm-h2 display">
              One festive offer. <span className="red">The right people.</span>
            </h2>
            <p className="gm-lead">Christmas Mini Sessions, shown on Meta to a hyper-local audience chosen by demographics, behaviour and interests, with Google alongside.</p>
            <ul>
              <li>Launched within weeks of the first conversation</li>
              <li>Creative shaped with the Magic Frames team</li>
              <li>100+ leads in the first two weeks</li>
            </ul>
          </div>
          <div>
            <div className="mf-phone-wrap">
              <div className="mf-phone" aria-hidden="true">
                {/* First version of the post (no like / comment / share row) replaced 27 Nov by a fuller post below.
                <div className="mf-feed">
                  <div className="mf-feed-top">
                    <i>MF</i>
                    <div>
                      <b>Magic Frames</b>
                      <small>Sponsored</small>
                    </div>
                  </div>
                  <div className="mf-feed-img">
                    {/ * eslint-disable-next-line @next/next/no-img-element * /}
                    <img src={c.hero.image} alt="" loading="lazy" />
                    <span>Christmas Mini Sessions</span>
                  </div>
                  <div className="mf-feed-cta">
                    Magic Frames Australia <em>→</em>
                  </div>
                  <div className="mf-feed-act">
                    <i />
                    <i />
                    <i />
                  </div>
                  <p className="mf-feed-cap">
                    <b>magicframes</b> {c.motto}
                  </p>
                </div>
              </div>
                */}
                <div className="mf-feed">
                  <div className="mf-status">
                    <span>9:41</span>
                    <span className="sig">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="mf-app">
                    <b>Instagram</b>
                    <span className="ic">
                      <Ico d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
                      <Ico d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l11-10" />
                    </span>
                  </div>
                  <div className="mf-feed-top">
                    <i>MF</i>
                    <div>
                      <b>magicframes</b>
                      <small>Sponsored</small>
                    </div>
                    <span className="more">•••</span>
                  </div>
                  <div className="mf-feed-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.hero.image} alt="" loading="lazy" />
                    <span>Christmas Mini Sessions</span>
                  </div>
                  <div className="mf-feed-cta">
                    Learn more <em>›</em>
                  </div>
                  <div className="mf-feed-act">
                    <span className="like">
                      <Ico d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
                    </span>
                    <Ico d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
                    <Ico d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l11-10" />
                    <span className="save">
                      <Ico d="M6 3h12v18l-6-4.5L6 21V3z" />
                    </span>
                  </div>
                  <p className="mf-feed-cap">
                    <b>magicframes</b> Christmas Mini Sessions are here. {c.motto}
                  </p>
                  <div className="mf-nav" aria-hidden="true">
                    <Ico d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" />
                    <Ico d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm10 17-5-5" />
                    <Ico d="M4 4h16v16H4zM12 8v8M8 12h8" />
                    <Ico d="M4 4h16v16H4zM4 9h16M10 4l-3 5M17 4l-3 5" />
                    <span className="me" />
                  </div>
                </div>
              </div>
              {c.funnel.concat([{ v: c.results.metrics[1].after, k: "leads in the first 2 weeks", w: 0 }]).map((f, i) => (
                <div key={f.k} className={`mf-note n${[1, 2, 4, 3][i]} mf-bob v2-loop${f.v === "250+" ? " hot" : ""}`}>
                  <i aria-hidden="true">{["◎", "◉", "★", "✦"][i]}</i>
                  <div>
                    <b>{f.v}</b>
                    <span>{f.k}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mf-illus">Illustration of the campaign ad. Figures are the campaign's results.</p>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="gm-sec dark" id="results" aria-labelledby="mf-rs-title">
        <div className="gm-wrap">
          <Head id="mf-rs-title" light eyebrow={c.results.eyebrow} title={c.results.title} lead={c.results.lead} />
          <div className="mf-lens">
            {c.funnel.map((f) => (
              <div key={f.k} style={{ ["--w" as string]: `${f.w}%` }}>
                <b className="display">{f.v}</b>
                <span>{f.k}</span>
              </div>
            ))}
          </div>
          <div className="mf-fast">
            <div className="mf-fast-n">
              <b className="display">
                <Count text={c.results.metrics[1].after} />
              </b>
              <span>{c.results.metrics[1].k.toLowerCase()}</span>
            </div>
            <Outcomes items={c.results.outcomes} />
          </div>
        </div>
      </section>

      <QuoteBand c={c} />
      <NextCase next={next} />
    </Shell>
  );
}
