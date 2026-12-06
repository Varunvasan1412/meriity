"use client";
import { useRef, useState } from "react";
import { faq, footer } from "@/content/home";
import Button from "@/components/ui/Button";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

// "FAQ / Questions we get asked." with the design from meriity-homepage.html: heading on the
// left, white question cards on grey on the right, a coral +/– on each, the first one open.
// Our motion on top: heading blurs in, cards rise in, answers open and close smoothly
// (grid-rows transition) instead of the HTML's instant <details> jump.
const CSS = `
.fq { background: #F2F2F3; padding: 96px 0; }
.fq-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: start; }
.fq-eyebrow { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #C4323A; }
/* Same as the HTML's .h2: 84px / .97 / -3.6px (52px under 760px). */
.fq .fq-title { margin: 0; font-size: 84px; line-height: .97; letter-spacing: -3.6px; font-weight: 900; color: #101010; }
.fq-list { margin: 0; padding: 0; list-style: none; }
.fq-item { background: #fff; border-radius: 18px; margin-bottom: 12px; }
.fq-q { width: 100%; cursor: pointer; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; text-align: left;
  padding: 24px 28px; background: none; border: 0; font-family: var(--font-display-face), 'Inter Tight', system-ui, sans-serif;
  font-size: 22px; line-height: 1.3; font-weight: 800; letter-spacing: -.4px; color: #101010; }
.fq-q:focus-visible { outline: 2px solid #FB4B51; outline-offset: 2px; border-radius: 18px; }
.fq-sign { flex: none; position: relative; width: 18px; height: 18px; margin-top: 5px; }
.fq-sign::before, .fq-sign::after { content: ""; position: absolute; left: 0; top: 50%; width: 18px; height: 2.5px; margin-top: -1.25px; background: #FB4B51;
  border-radius: 2px; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.fq-sign::after { transform: rotate(90deg); }
.fq-item.is-open .fq-sign::after { transform: rotate(0deg); }
.fq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s cubic-bezier(.16,1,.3,1); }
.fq-item.is-open .fq-a { grid-template-rows: 1fr; }
.fq-a > div { overflow: hidden; }
.fq-a p { margin: 0; padding: 0 28px 24px; font-size: 17px; line-height: 1.65; color: #5A5664; opacity: 0; transform: translateY(-6px);
  transition: opacity .35s, transform .5s cubic-bezier(.16,1,.3,1); }
.fq-item.is-open .fq-a p { opacity: 1; transform: none; transition-delay: .08s; }
.fq-intro { margin: 20px 0 0; max-width: 420px; font-size: 17px; line-height: 1.6; color: #5A5664; }
.fq-cta { margin-top: 32px; max-width: 420px; padding: 28px; border-radius: 22px; background: #fff; border: 1px solid #E4E2E8; }
.fq-cta-k { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: .15em; text-transform: uppercase; color: #C4323A; }
.fq-cta-t { margin: 10px 0 20px; font-size: 20px; line-height: 1.35; font-weight: 700; color: #101010; }
.fq-cta-alt { margin: 12px 0 0; font-size: 14px; color: #5A5664; }
.fq-cta-alt a { color: #101010; font-weight: 700; transition: color .3s; }
.fq-cta-alt a:hover { color: #FB4B51; }
@media (min-width: 761px) { .fq { padding: 120px 0; } }
/* Wide screens: the heading column stays in view while the questions scroll. */
@media (min-width: 1101px) { .fq-side { position: sticky; top: 110px; } }
@media (min-width: 1101px) { .fq-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 64px; } }
@media (max-width: 760px) {
  .fq .fq-title { font-size: 52px; letter-spacing: -2px; }
  .fq-q { font-size: 19px; padding: 20px 22px; }
  .fq-a p { padding: 0 22px 20px; }
}
@media (prefers-reduced-motion: reduce) { .fq-a, .fq-a p, .fq-sign::after { transition: none; } }
`;

type FaqData = {
  kicker: string;
  title: string;
  items: { q: string; a: string }[];
  // Home page only (updated HTML): a short intro and a "Still have a question?" card under the heading.
  intro?: string;
  cta?: { kicker: string; text: string; button: { label: string; href: string }; callLead: string };
};

/** Home page FAQ by default; other pages (About) pass their own questions. */
export default function Faq({ data = faq }: { data?: FaqData }) {
  const scope = useRef<HTMLElement>(null);
  // Previously several could be open at once:
  // const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  // const toggle = (i: number) => setOpen((prev) => { const next = new Set(prev); if (next.has(i)) next.delete(i); else next.add(i); return next; });
  // Now one at a time: opening a question closes the others; clicking the open one closes it. The first starts open.
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const open = { has: (i: number) => openIdx === i };
  const toggle = (i: number) => setOpenIdx((prev) => (prev === i ? null : i));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".fq-item", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: EASE,
          stagger: 0.08,
          scrollTrigger: { trigger: ".fq-list", start: "top 85%", toggleActions: "play none none none" },
        });
      });
    },
    { scope },
  );

  return (
    <section id="faq" ref={scope} aria-labelledby="faq-title" className="fq">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mx-auto max-w-[1340px] px-4 fq-grid">
        <div className="fq-side">
          <p className="fq-eyebrow">{data.kicker}</p>
          <BlurReveal as="h2" className="fq-title display">
            <span id="faq-title">{data.title}</span>
          </BlurReveal>
          {data.intro ? <p className="fq-intro">{data.intro}</p> : null}
          {data.cta ? (
            <div className="fq-cta">
              <p className="fq-cta-k">{data.cta.kicker}</p>
              <p className="fq-cta-t">{data.cta.text}</p>
              <Button href={data.cta.button.href} className="py-3!">
                {data.cta.button.label}
              </Button>
              <p className="fq-cta-alt">
                {data.cta.callLead} <a href={footer.phone.href}>{footer.phone.label}</a>
              </p>
            </div>
          ) : null}
        </div>
        <ul className="fq-list">
          {data.items.map((it, i) => {
            const isOpen = open.has(i);
            return (
              <li key={it.q} className={`fq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="fq-q"
                  aria-expanded={isOpen}
                  aria-controls={`fq-a-${i}`}
                  id={`fq-q-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span>{it.q}</span>
                  <span className="fq-sign" aria-hidden="true" />
                </button>
                <div className="fq-a" id={`fq-a-${i}`} role="region" aria-labelledby={`fq-q-${i}`}>
                  <div>
                    <p>{it.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
