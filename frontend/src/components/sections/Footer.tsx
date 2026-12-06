"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { footer, footerHtml, withBase } from "@/content/home";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { ArrowRight } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";

// Footer with the content and design from meriity-homepage.html: a grey rounded card with the logo and
// tagline, Services, Industries, Explore and Visit & talk columns, social pills, and the legal bar.
// Our motion on top: columns rise in, links draw a coral underline with a sliding arrow, social pills
// fill on hover, and "Back to top" scrolls smoothly. The previous footer is kept in FooterOld.tsx.
// Styles live here so they apply even if the global CSS pipeline is stale.
const CSS = `
.ft { background: #fff; padding: 24px 12px; }
.ft-card { max-width: 1400px; margin: 0 auto; background: #F2F2F3; color: #101010; border-radius: 32px; padding: 44px 24px 24px; }
.ft-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; }
.ft-brand img { height: 40px !important; width: auto; display: block; }
.ft-tag { margin: 22px 0 0; font-size: 18px; line-height: 1.55; color: #5A5664; }
.ft-tag b { color: #101010; }
.ft-grid h4 { margin: 0 0 20px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 700; color: #101010; }
.ft-grid ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 14px; }
.ft-grid li { font-size: 17px; line-height: 1.45; color: #5A5664; }
.ft-link { display: inline-flex; align-items: center; gap: 8px; color: #5A5664; text-decoration: none; transition: color .3s; }
.ft-link > span { background: linear-gradient(#FB4B51, #FB4B51) left bottom / 0% 1px no-repeat; padding-bottom: 2px; transition: background-size .5s cubic-bezier(.16,1,.3,1); }
.ft-link svg { width: 14px; height: 14px; color: #FB4B51; opacity: 0; transform: translateX(-8px); transition: opacity .5s, transform .5s cubic-bezier(.16,1,.3,1); }
.ft-link:hover { color: #EC565D; }
.ft-link:hover > span { background-size: 100% 1px; }
.ft-link:hover svg { opacity: 1; transform: none; }
.ft-socials { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
.ft-socials a { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 700; font-size: 16px; color: #101010; text-decoration: none;
  border: 1.5px solid #CFCCD6; border-radius: 999px; padding: 10px 18px; transition: background-color .3s, color .3s, border-color .3s; }
.ft-socials a:hover { background: #101010; border-color: #101010; color: #fff; }
.ft-socials a span { display: inline-block; transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ft-socials a:hover span { transform: translate(2px, -2px); }
.ft-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; margin-top: 56px; padding-top: 24px;
  border-top: 1px solid #DCDAE0; font-size: 15px; color: #5A5664; }
.ft-abn { color: inherit; text-decoration: none; transition: color .3s; }
.ft-abn:hover { color: #EC565D; }
.ft-legal { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; }
/* Before 1 Dec, "Back to top" was grey text like the legal links:
.ft-legal a, .ft-top { color: #5A5664; text-decoration: none; transition: color .3s; }
.ft-legal a:hover, .ft-top:hover { color: #EC565D; }
.ft-top { background: none; border: 0; padding: 0; font: inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; } */
.ft-legal a { color: #5A5664; text-decoration: none; transition: color .3s; }
.ft-legal a:hover { color: #EC565D; }
/* Now (testers): a coral pill, with the site's navy rising-fill hover. */
.ft-top { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; gap: 8px; min-height: 42px; padding: 0 18px;
  border: 0; border-radius: 999px; background: #D03C44; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.ft-top::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #14305E; transform: translateY(101%); transition: transform .55s cubic-bezier(.16,1,.3,1); }
.ft-top:hover::before, .ft-top:focus-visible::before { transform: none; }
.ft-top:focus-visible { outline: 3px solid rgba(208,60,68,.35); outline-offset: 2px; }
.ft-top span { display: inline-block; transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ft-top:hover span { transform: translateY(-3px); }
@media (min-width: 761px) {
  .ft { padding: 24px; }
  .ft-card { padding: 64px 64px 28px; }
  .ft-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1101px) { .ft-grid { grid-template-columns: 1.15fr 1fr 1.1fr 1fr 1.1fr; } }
`;

function FootLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a href={href} className="ft-link" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {/* A non-breaking space keeps an external-link arrow ("My Marketing Circle ↗") on the same line as its last word. */}
      <span>{typeof children === "string" ? children.replace(/\s+(↗)$/, " $1") : children}</span>
      <ArrowRight />
    </a>
  );
}

export default function Footer({ base = "" }: { base?: string }) {
  const link = (h: string) => withBase(base, h);
  const scope = useRef<HTMLElement>(null);
  // Read the year after mount: Next.js may not call `new Date()` during prerender.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        gsap.from(".ft-grid > div", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: EASE,
          stagger: 0.06,
          scrollTrigger: { trigger: ".ft-card", start: "top 85%", toggleActions: "play none none none" },
        });
      });
    },
    { scope },
  );

  /* Before 1 Dec: one 1.8s glide from the very bottom (~16,000px on the home page). Every section's scroll animation
     fired on the way up and the hero's 3D city restarted at the end, so it stuttered, and touching the wheel mid-way
     stopped it part way.
  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 1.8 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }; */
  // Now: from far down it jumps to just over a screen from the top, then glides the rest (about a second), locked so
  // the wheel can't fight it. force: it still works if smooth scrolling was paused by a menu or dialog.
  const toTop = () => {
    const lenis = getLenis();
    const vh = window.innerHeight;
    if (lenis) {
      if (window.scrollY > vh * 2) lenis.scrollTo(vh * 1.2, { immediate: true, force: true });
      lenis.scrollTo(0, { duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4), lock: true, force: true });
    } else {
      if (window.scrollY > vh * 2) window.scrollTo(0, vh * 1.2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const col = (title: string, items: { label: string; href: string; external?: boolean }[]) => (
    <div>
      <h4>{title}</h4>
      <ul>
        {items.map((l) => (
          <li key={l.label}>
            <FootLink href={l.external ? l.href : link(l.href)} external={l.external}>
              {l.label}
            </FootLink>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer ref={scope} className="ft">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ft-card">
        <div className="ft-grid">
          <div className="ft-brand">
            <Logo />
            <p className="ft-tag">
              <b>{footerHtml.tag.bold}</b>
              <br />
              {footerHtml.tag.line}
            </p>
          </div>
          {col("Services", footerHtml.services)}
          {col("Industries", footerHtml.industries)}
          {col("Explore", footerHtml.explore)}
          <div>
            <h4>Visit &amp; talk</h4>
            <ul>
              <li>
                {footer.address[0]}
                <br />
                {footer.address[1]}
              </li>
              <li>
                <FootLink href={footer.phone.href}>{footer.phone.label}</FootLink>
              </li>
              <li>
                <FootLink href={footer.email.href}>{footer.email.label}</FootLink>
              </li>
            </ul>
            <div className="ft-socials">
              {/* My Marketing Circle's YouTube channel sits with the socials (added with the updated HTML). */}
              {/* {[...footer.socials, footerHtml.youtube].map((s) => (  My Marketing Circle's channel before 1 Dec */}
              {footer.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <span>
            {/* © {year} {footerHtml.company} · {footerHtml.abn} · All rights reserved. */}
            © {year} {footerHtml.company} ·{" "}
            <a className="ft-abn" href={footerHtml.abnHref} target="_blank" rel="noopener noreferrer">
              {footerHtml.abn}
            </a>{" "}
            · All rights reserved.
          </span>
          <span className="ft-legal">
            {footerHtml.legal.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
            <button type="button" className="ft-top" onClick={toTop}>
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
