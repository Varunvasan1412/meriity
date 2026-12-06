"use client";
import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, pad, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { TOPIC_CSS, HeadRow } from "@/components/insights/InsightTopic";
import { culture as C } from "@/content/culture";

/**
 * Our Culture (/culture), 28 Nov: the client's meriity-culture.html, section for section with its layout, alignment
 * and spacing (values from its CSS): hero + purpose card, six lines we live by, values in practice, the working
 * rhythm (navy), how we grow people, My Marketing Circle, where we're going (dark), join us / work with us.
 * Site touches: blur-reveal headings, GSAP entrances, cursor spotlight in place of the HTML's hover lifts.
 */
export const PAGE_CSS = `
/* shared with Careers: hero + section bands */
.pg-hero .it-hero-copy { justify-content: center; }
.pg-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: end; padding-bottom: 60px; }
.pg-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.pg-sec { padding: 68px 0; background: #fff; color: #111; }
.pg-sec.grey { background: #F2F2F3; }
.pg-sec.navy { background: #14305E; color: #fff; }
.pg-sec.dark { background: #0E0E10; color: #fff; }
.pg-sec .it-row { margin-bottom: 48px; }
.pg-sec.navy .it-row .lead { color: #C7CFE0; }
.pg-sec.dark .it-row .lead { color: #C9C6D1; }
.pg-sec.navy .gm-eyebrow, .pg-sec.dark .gm-eyebrow { color: #FF8A8E; }
@media (min-width: 761px) { .pg-sec { padding: 104px 0; } .pg-hero-grid { padding-bottom: 96px; } }
@media (min-width: 1001px) { .pg-hero.it-hero { padding-bottom: 0; } }
@media (min-width: 1001px) and (max-height: 820px) { .pg-hero-grid { padding-bottom: 56px; } }
@media (min-width: 1101px) { .pg-hero-grid { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; } }

/* CULTURE */
/* .cu .it-h1 { font-size: clamp(52px, 6.4vw, 96px); }  (HTML size; the enhanced hero scales with the screen's height too)
@media (min-width: 1001px) and (max-height: 820px) { .cu .it-h1 { font-size: clamp(52px, 5.6vw, 80px); } } */
.cu .it-h1 { font-size: clamp(52px, min(7.4vw, 12.5vh), 136px); }
.cu .it-h1 .red { background: linear-gradient(100deg, #EC565D 0%, #FF8A8E 45%, #EC565D 70%) 0 0 / 220% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: cu-sheen 7s ease-in-out infinite; }
/* while the headline reveals word by word, each word carries the gradient itself */
.cu .it-h1 .red > * { background: inherit; -webkit-background-clip: text; background-clip: text; color: transparent; }
@keyframes cu-sheen { 0%, 55% { background-position: 100% 0; } 100% { background-position: -120% 0; } }

/* Enhanced hero (28 Nov): drifting light behind, a live border on the purpose card that follows the cursor, the card
   tilting gently towards the pointer, "trust visible." underlined as it lands, and the six lines from "What we believe"
   running along the foot of the hero. */
.cu .pg-hero { isolation: isolate; overflow: hidden; }
.cu-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.cu-bg i { position: absolute; border-radius: 50%; filter: blur(90px); will-change: transform; animation: cu-drift 20s ease-in-out infinite alternate; }
.cu-bg i:nth-child(1) { width: 52vw; height: 52vw; right: -12vw; top: -24vw; background: #1C3D73; opacity: .75; }
.cu-bg i:nth-child(2) { width: 34vw; height: 34vw; left: -14vw; bottom: -18vw; background: #D03C44; opacity: .16; animation-duration: 26s; animation-direction: alternate-reverse; }
.cu-bg i:nth-child(3) { width: 22vw; height: 22vw; right: 22vw; bottom: 6vh; background: #2C4E86; opacity: .22; animation-duration: 17s; }
.cu-bg::after { content: ""; position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.09) 1px, transparent 1.3px); background-size: 22px 22px;
  mask-image: radial-gradient(60% 70% at 75% 40%, #000 0%, transparent 75%); -webkit-mask-image: radial-gradient(60% 70% at 75% 40%, #000 0%, transparent 75%); }
@keyframes cu-drift { to { transform: translate3d(-5vw, 4vw, 0) scale(1.1); } }

.cu-purpose { position: relative; isolation: isolate; padding: 28px; border-radius: 26px; background: linear-gradient(160deg, #1A3A6E 0%, #14305E 55%, #10264B 100%); color: #fff;
  box-shadow: 0 70px 120px -60px rgba(8,20,45,.95), inset 0 1px 0 rgba(255,255,255,.08); transform-style: preserve-3d; --mx: 70%; --my: 20%; }
.cu-purpose::before { content: ""; position: absolute; inset: 0; z-index: 2; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: radial-gradient(260px circle at var(--mx) var(--my), rgba(255,138,142,.95), rgba(255,138,142,.15) 45%, rgba(255,255,255,.08) 70%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.cu-purpose::after { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none;
  background: radial-gradient(420px circle at var(--mx) var(--my), rgba(255,255,255,.08), transparent 60%); }
.cu-mark { position: absolute; right: -18px; bottom: -26px; z-index: -1; width: 210px; height: auto; color: rgba(255,255,255,.05); pointer-events: none; }
.cu-purpose u { text-decoration: none; background: linear-gradient(#EC565D, #EC565D) left 94% / 0% 3px no-repeat; padding-bottom: 2px; }
.cu-purpose.lit u { background-size: 100% 3px; transition: background-size 1.1s cubic-bezier(.16,1,.3,1) .2s; }

.cu-tick { position: relative; z-index: 1; overflow: hidden; border-top: 1px solid rgba(255,255,255,.12); padding: 18px 0 20px;
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
.cu-tick-track { display: flex; width: max-content; animation: cu-tick 60s linear infinite; }
.cu-tick:hover .cu-tick-track { animation-play-state: paused; }
.cu-tick span { display: inline-flex; align-items: center; gap: 14px; padding-right: 40px; white-space: nowrap; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: clamp(17px, 1.5vw, 22px); font-weight: 800; letter-spacing: -.3px; color: #C9C6D1; }
.cu-tick span small { font-size: 12px; font-weight: 800; letter-spacing: 1.2px; color: #FF8A8E; }
.cu-tick span::after { content: ""; width: 7px; height: 7px; margin-left: 26px; border-radius: 50%; background: #EC565D; }
@keyframes cu-tick { to { transform: translate3d(-50%, 0, 0); } }
@media (min-width: 1001px) { .cu .pg-hero-grid { padding-bottom: clamp(40px, 6vh, 72px); } }
@media (prefers-reduced-motion: reduce) { .cu-bg i, .cu-tick-track, .cu .it-h1 .red { animation: none; } .cu .it-h1 .red { color: #EC565D; background: none; } }
.cu-purpose small { font-size: 13px; font-weight: 800; letter-spacing: 1.8px; text-transform: uppercase; color: #FF8A8E; }
.cu-purpose p { margin: 12px 0 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(24px, 2.2vw, 32px); line-height: 1.2; font-weight: 800; letter-spacing: -.6px; }
.cu-purpose p span { color: #FF8A8E; }
.cu-purpose em { display: block; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.18); font-style: normal; font-size: 15px; color: #C7CFE0; }
@media (min-width: 761px) { .cu-purpose { padding: 36px; } }

.cu-mani-w { position: relative; }
.cu-rule { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #111; transform-origin: left; z-index: 1; }
.cu-mani { list-style: none; margin: 0; padding: 0; }
.cu-mani li { display: grid; grid-template-columns: 44px minmax(0, 1fr); align-items: baseline; gap: 16px; padding: 22px 0; border-bottom: 1px solid #E4E2E8; }
/* (HTML hover: the line turned navy and nudged right)
.cu-mani .n { font-size: 15px; font-weight: 800; color: #C4323A; }
.cu-mani p { ... color: #111; transition: color .4s; }
.cu-mani li:hover p { color: #14305E; } */
/* First try (text-only fill), replaced by the row fill below:
( Hover colour fill (28 Nov): the line fills with navy from left to right like ink, a coral edge leading the fill;
   the number slides along with it. Leaving drains it back the same way. )
.cu-mani li { cursor: default; }
.cu-mani .n { display: inline-block; font-size: 15px; font-weight: 800; color: #C4323A; transition: transform .7s cubic-bezier(.16,1,.3,1); }
.cu-mani p { justify-self: start; margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(26px, 3vw, 44px); line-height: 1.1; font-weight: 800; letter-spacing: -1.2px;
  color: #111; background: linear-gradient(90deg, #14305E 0%, #14305E 46%, #EC565D 49.5%, #111 53%, #111 100%) 100% 0 / 220% 100% no-repeat;
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; transition: background-position 1s cubic-bezier(.65,0,.35,1); }
@media (hover: hover) {
  .cu-mani li:hover p { background-position: 0% 0; }
  .cu-mani li:hover .n { transform: translateX(6px); }
}
*/
/* Hover fill (28 Nov), same as the home page's Growth Score rows: a navy panel rises from the bottom of the row,
   the row opens out a little and the text turns white. */
.cu-mani li { position: relative; isolation: isolate; border-radius: 16px; padding-left: 8px; padding-right: 8px; cursor: default;
  transition: padding .5s cubic-bezier(.16,1,.3,1); }
.cu-mani li::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 16px; background: #093160; transform: scaleY(0); transform-origin: bottom;
  transition: transform .5s cubic-bezier(.16,1,.3,1); pointer-events: none; }
.cu-mani .n { font-size: 15px; font-weight: 800; color: #C4323A; transition: color .5s; }
.cu-mani p { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(26px, 3vw, 44px); line-height: 1.1; font-weight: 800; letter-spacing: -1.2px; color: #111;
  transition: color .5s; }
@media (hover: hover) {
  .cu-mani li:hover { padding-left: 24px; padding-right: 24px; }
  .cu-mani li:hover::before { transform: scaleY(1); }
  .cu-mani li:hover .n { color: rgba(255,255,255,.7); }
  .cu-mani li:hover p { color: #fff; }
}
@media (min-width: 761px) { .cu-mani li { grid-template-columns: 72px minmax(0, 1fr); } }

.cu-vip { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.cu-vip > li { display: flex; flex-direction: column; gap: 14px; padding: 30px; border-radius: 22px; background: #fff; border: 1px solid #E4E2E8; transition: border-color .4s; }
.cu-vip > li:hover { border-color: #14305E; }
.cu-vip .top { display: flex; align-items: center; gap: 14px; }
.cu-vip .n { flex: none; display: flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%; background: #14305E; color: #fff; font-size: 14px; font-weight: 800; }
.cu-vip h3 { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -.5px; }
.cu-vip small { font-size: 12px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.cu-vip ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
.cu-vip ul li { position: relative; padding-left: 22px; font-size: 16px; line-height: 1.5; color: #3A3641; }
.cu-vip ul li::before { content: ""; position: absolute; left: 0; top: 7px; width: 10px; height: 10px; border-radius: 50%; border: 2.5px solid #EC565D; }
@media (min-width: 761px) { .cu-vip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cu-vip { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

.cu-rhythm-w { position: relative; }
.cu-rhythm-w .cu-rule { height: 1px; background: rgba(255,255,255,.2); }
.cu-rhythm { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px 24px; }
.cu-rhythm li { position: relative; padding: 28px 28px 8px 0; }
.cu-rhythm li::before { content: ""; position: absolute; left: 0; top: -6px; width: 11px; height: 11px; border-radius: 50%; background: #EC565D; z-index: 2; }
.cu-rhythm small { font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.cu-rhythm h3 { margin: 10px 0 8px; font-size: 24px; font-weight: 800; letter-spacing: -.5px; }
.cu-rhythm p { margin: 0; font-size: 16px; line-height: 1.55; color: #D5DBE8; }
@media (max-width: 760px) { .cu-rhythm li { border-top: 1px solid rgba(255,255,255,.2); } .cu-rhythm li:first-child { border-top: 0; } }
@media (min-width: 761px) { .cu-rhythm { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cu-rhythm { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; } }

.cu-grow { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.cu-grow li { padding: 28px; border-radius: 22px; border: 1px solid #E4E2E8; background: #fff; }
.cu-grow li.hl { background: #0E0E10; color: #fff; border-color: #0E0E10; }
.cu-grow h3 { margin: 0 0 10px; font-size: 22px; font-weight: 800; letter-spacing: -.4px; }
.cu-grow p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
.cu-grow li.hl p { color: #C9C6D1; }
.cu-grow .soon { display: inline-block; margin-bottom: 14px; padding: 5px 10px; border-radius: 999px; background: #D03C44; font-size: 11px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; }
@media (min-width: 761px) { .cu-grow { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cu-grow { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

.cu-give { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; padding: 28px 22px; border-radius: 28px; background: #fff; border: 1px solid #E4E2E8; }
.cu-give h2 { margin: 0 0 14px; font-size: clamp(32px, 3.2vw, 48px); line-height: 1.05; font-weight: 900; letter-spacing: -1.6px; }
.cu-give p { margin: 0 0 14px; font-size: 17px; line-height: 1.6; color: #5A5664; }
.cu-give-links { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; margin-top: 8px; }
.cu-four { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.cu-four div { padding: 22px; border-radius: 18px; background: #F2F2F3; }
.cu-four b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 900; color: #14305E; }
.cu-four span { font-size: 14px; color: #5A5664; }
@media (min-width: 761px) { .cu-give { padding: 48px; } .cu-four { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cu-give { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; } }

.cu-road { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.cu-road li { position: relative; padding: 28px; border-radius: 22px; background: #1A1A1E; border: 1px solid #2A2A30; }
.cu-road li:first-child { background: #14305E; border-color: #14305E; }
.cu-road b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 48px; line-height: 1; font-weight: 900; letter-spacing: -1.6px; color: #EC565D; }
.cu-road li:first-child b { color: #FF8A8E; }
.cu-road h3 { margin: 16px 0 8px; font-size: 22px; font-weight: 800; }
.cu-road p { margin: 0; font-size: 15px; line-height: 1.55; color: #C9C6D1; }
@media (min-width: 761px) { .cu-road { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cu-road { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

.cu-join { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.cu-join a { display: flex; flex-direction: column; gap: 12px; padding: 30px 24px; border-radius: 26px; color: #fff; text-decoration: none; }
.cu-join a.red { background: #D03C44; }
.cu-join a.navy { background: #14305E; }
.cu-join small { font-size: 13px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; opacity: .85; }
.cu-join h2 { margin: 0; font-size: clamp(30px, 3vw, 44px); line-height: 1.05; font-weight: 900; letter-spacing: -1.4px; }
.cu-join p { margin: 0; font-size: 17px; line-height: 1.55; opacity: .9; }
.cu-join em { margin-top: auto; font-style: normal; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 800; }
.cu-join em i { display: inline-block; font-style: normal; transition: translate .5s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .cu-join a:hover em i { translate: 5px 0; } }
@media (min-width: 761px) { .cu-join a { padding: 40px; min-height: 240px; } }
@media (min-width: 1101px) { .cu-join { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
`;

/** Page hero used by Culture and Careers: crumbs (Home / About / page), eyebrow, headline, lead, two buttons. */
export function PageHeroCopy({ crumbs, here, eyebrow, title, lead, primary, secondary, children }: {
  crumbs: { label: string; href: string }[];
  here: string;
  eyebrow: string;
  title: string[];
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  children?: ReactNode;
}) {
  return (
    <div>
      <nav className="it-crumbs" aria-label="Breadcrumb">
        {crumbs.map((c) => (
          <span key={c.href} style={{ display: "contents" }}>
            <Link href={c.href}>{c.label}</Link>
            <span aria-hidden="true">/</span>
          </span>
        ))}
        <span aria-current="page">{here}</span>
      </nav>
      <p className="gm-eyebrow light">{eyebrow}</p>
      <BlurReveal as="h1" className="it-h1 display" immediate>
        <span id="pg-title">
          {title[0]} <span className="red">{title[1]}</span>
        </span>
      </BlurReveal>
      <p className="it-lead">{lead}</p>
      <div className="pg-ctas">
        <a className="gm-btn red" href={primary.href}>
          {primary.label}
          <span className="gm-arr" aria-hidden="true">
            →
          </span>
        </a>
        <a className="gm-btn ghost" href={secondary.href}>
          {secondary.label}
        </a>
      </div>
      {children}
    </div>
  );
}

export default function Culture() {
  const scope = useScope();
  const H = C.hero;

  // Pointer: the purpose card leans towards the cursor and its border light follows it; the background light drifts
  // a little the other way. Desktop pointers only, and never with reduced motion.
  useEffect(() => {
    const root = scope.current;
    const hero = root?.querySelector<HTMLElement>(".pg-hero");
    const card = root?.querySelector<HTMLElement>(".cu-purpose");
    const bg = root?.querySelector<HTMLElement>(".cu-bg");
    if (!hero || !card || !bg) return;
    if (!matchMedia("(hover: hover) and (min-width: 1101px)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.set(card, { transformPerspective: 1100 });
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.9, ease: "power3" });
    const bx = gsap.quickTo(bg, "x", { duration: 1.6, ease: "power3" });
    const by = gsap.quickTo(bg, "y", { duration: 1.6, ease: "power3" });
    const move = (e: PointerEvent) => {
      const h = hero.getBoundingClientRect();
      const nx = (e.clientX - h.left) / h.width - 0.5;
      const ny = (e.clientY - h.top) / h.height - 0.5;
      ry(nx * 9);
      rx(-ny * 7);
      bx(-nx * 40);
      by(-ny * 30);
      const c = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - c.left}px`);
      card.style.setProperty("--my", `${e.clientY - c.top}px`);
    };
    const leave = () => {
      rx(0);
      ry(0);
      bx(0);
      by(0);
      card.style.setProperty("--mx", "70%");
      card.style.setProperty("--my", "20%");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, [scope]);

  useV2Motion(scope, (once) => {
    gsap.from(".it-crumbs, .pg-hero .gm-eyebrow, .it-lead, .pg-ctas", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2, clearProps: "transform,opacity" });
    // Purpose card: rises, then its line and note follow.
    const p = gsap.timeline({ delay: 0.45, onComplete: () => document.querySelector(".cu-purpose")?.classList.add("lit") });
    p.from(".cu-purpose", { y: 60, opacity: 0, duration: 1.3, ease: EASE, clearProps: "opacity" })
      .from(".cu-purpose > :not(.cu-mark)", { y: 16, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.3)
      .from(".cu-mark", { y: 40, opacity: 0, duration: 1.4, ease: EASE }, 0.4);
    gsap.from(".cu-tick", { opacity: 0, y: 16, duration: 1, ease: EASE, delay: 0.9, clearProps: "transform,opacity" });
    // Six lines: the rule draws, then each line slides in from its number.
    const m = gsap.timeline({ scrollTrigger: once(".cu-mani", "top 82%") });
    m.from(".cu-mani-w .cu-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" })
      .from(".cu-mani li .n", { opacity: 0, duration: 0.6, ease: EASE, stagger: 0.1 }, 0.3)
      .from(".cu-mani li p", { x: -40, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.3);
    gsap.from(".cu-vip > li", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(".cu-vip", "top 85%") });
    // Rhythm: the line draws across, the dots pop on it in turn, then each beat rises.
    const r = gsap.timeline({ scrollTrigger: once(".cu-rhythm", "top 82%") });
    r.from(".cu-rhythm-w .cu-rule", { scaleX: 0, duration: 1.4, ease: "power3.inOut" })
      .from(".cu-rhythm li", { y: 30, opacity: 0, duration: 1, ease: EASE, stagger: 0.18, clearProps: "transform,opacity" }, 0.25);
    gsap.from(".cu-grow li", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".cu-grow", "top 85%") });
    const g = gsap.timeline({ scrollTrigger: once(".cu-give", "top 82%") });
    g.from(".cu-give", { y: 50, opacity: 0, duration: 1.2, ease: EASE, clearProps: "transform,opacity" }).from(".cu-four div", { scale: 0.92, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: "transform,opacity" }, 0.35);
    // Roadmap: the four milestones rise in order.
    gsap.from(".cu-road li", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.14, clearProps: "transform,opacity", scrollTrigger: once(".cu-road", "top 85%") });
    gsap.from(".cu-join a", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".cu-join", "top 88%") });
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + PAGE_CSS} cls="it cu">
      {/* HERO */}
      <header className="it-hero pg-hero" id="top" aria-labelledby="pg-title">
        <div className="cu-bg v2-loop" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <div className="pg-hero-grid">
              <PageHeroCopy crumbs={H.crumbs} here={H.here} eyebrow={H.eyebrow} title={H.title} lead={H.lead} primary={H.primary} secondary={H.secondary} />
              <aside className="cu-purpose" aria-label={H.purpose.k}>
                <svg className="cu-mark" viewBox="0 0 120 110" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 52 60 14l50 38" />
                  <path d="M10 92 60 54l50 38" />
                </svg>
                <small>{H.purpose.k}</small>
                <p>
                  {H.purpose.text[0]}{" "}
                  <span>
                    <u>{H.purpose.text[1]}</u>
                  </span>
                </p>
                <em>{H.purpose.note}</em>
              </aside>
            </div>
          </div>
        </div>
        {/* The six lines from "What we believe", running along the foot of the hero (decorative; the list below is the readable copy). */}
        <div className="cu-tick v2-loop" aria-hidden="true">
          <div className="cu-tick-track">
            {[0, 1].map((k) => (
              <div key={k} style={{ display: "flex" }}>
                {C.manifesto.items.map((t, i) => (
                  <span key={t}>
                    <small>{pad(i)}</small>
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* WHAT WE BELIEVE */}
      <section className="pg-sec" aria-labelledby="cu-mani-title">
        <div className="gm-wrap">
          <HeadRow id="cu-mani-title" eyebrow={C.manifesto.eyebrow} title={C.manifesto.title} aside={<p className="lead">{C.manifesto.lead}</p>} />
          <div className="cu-mani-w">
            <span className="cu-rule" aria-hidden="true" />
            <ol className="cu-mani">
              {C.manifesto.items.map((t, i) => (
                <li key={t}>
                  <span className="n">{pad(i)}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* VALUES IN PRACTICE */}
      <section className="pg-sec grey" aria-labelledby="cu-vip-title">
        <div className="gm-wrap">
          <HeadRow id="cu-vip-title" eyebrow={C.values.eyebrow} title={C.values.title} aside={<p className="lead">{C.values.lead}</p>} />
          <ul className="cu-vip">
            {C.values.items.map((v, i) => (
              <li key={v.title} className="sl">
                <div className="top">
                  <span className="n">{pad(i)}</span>
                  <h3 className="display">{v.title}</h3>
                </div>
                <small>{C.values.k}</small>
                <ul>
                  {v.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW WE WORK TOGETHER */}
      <section className="pg-sec navy" aria-labelledby="cu-rhy-title">
        <div className="gm-wrap">
          <HeadRow id="cu-rhy-title" eyebrow={C.rhythm.eyebrow} title={C.rhythm.title} aside={<p className="lead">{C.rhythm.lead}</p>} />
          <div className="cu-rhythm-w">
            <span className="cu-rule" aria-hidden="true" />
            <ol className="cu-rhythm">
              {C.rhythm.items.map((r) => (
                <li key={r.title}>
                  <small>{r.when}</small>
                  <h3 className="display">{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* HOW WE GROW PEOPLE */}
      <section className="pg-sec" aria-labelledby="cu-grow-title">
        <div className="gm-wrap">
          <HeadRow id="cu-grow-title" eyebrow={C.grow.eyebrow} title={C.grow.title} aside={<p className="lead">{C.grow.lead}</p>} />
          <ul className="cu-grow">
            {C.grow.items.map((g) => (
              <li key={g.title} className={g.soon ? "hl sl sl-dark" : "sl"}>
                {g.soon ? <span className="soon">{g.soon}</span> : null}
                <h3 className="display">{g.title}</h3>
                <p>{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GIVING BACK */}
      <section className="pg-sec grey" aria-labelledby="cu-give-title">
        <div className="gm-wrap">
          <div className="cu-give">
            <div>
              <p className="gm-eyebrow">{C.give.eyebrow}</p>
              <BlurReveal as="h2" className="display">
                <span id="cu-give-title">{C.give.title}</span>
              </BlurReveal>
              {C.give.body.map((b) => (
                <p key={b.slice(0, 20)}>{b}</p>
              ))}
              <div className="cu-give-links">
                <a className="gm-btn red" href={C.give.cta.href} target="_blank" rel="noopener noreferrer">
                  {C.give.cta.label}
                  <span className="gm-arr" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </div>
            <div className="cu-four" aria-label="Connect, Learn, Collaborate, Grow">
              {C.give.four.map((f) => (
                <div key={f.k}>
                  <b>{f.k}</b>
                  <span>{f.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHERE WE'RE GOING */}
      <section className="pg-sec dark" aria-labelledby="cu-road-title">
        <div className="gm-wrap">
          <HeadRow id="cu-road-title" eyebrow={C.road.eyebrow} title={C.road.title} aside={<p className="lead">{C.road.lead}</p>} />
          <ol className="cu-road">
            {C.road.items.map((r) => (
              <li key={r.year} className="sl sl-dark">
                <b>{r.year}</b>
                <h3 className="display">{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* JOIN US / WORK WITH US */}
      <section className="pg-sec" aria-label="Join us or work with us">
        <div className="gm-wrap cu-join">
          {C.join.map((j) => (
            <a key={j.k} className={`${j.tone} sl sl-dark`} href={j.href}>
              <small>{j.k}</small>
              <h2 className="display">{j.title}</h2>
              <p>{j.body}</p>
              <em>
                {j.cta.replace(/\s*→$/, "")} <i aria-hidden="true">→</i>
              </em>
            </a>
          ))}
        </div>
      </section>
    </Shell>
  );
}
