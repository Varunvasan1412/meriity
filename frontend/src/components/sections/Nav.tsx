"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, navCases, navInsights, navAbout, navAboutLabel, navProducts, navCommunity, mmc, menuExplore, menuSignoff, growthScore, CTA, footer, withBase } from "@/content/home";
import { insights, insightLink } from "@/content/insights";
import { gsap, useGSAP } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";

// Menu layout lives here (not in globals.css) so it applies even when the CSS pipeline is stale.
const MENU_CSS = `
.mn-grid > * { min-width: 0; }
/* Hover: the whole line rolls up and a coral twin rolls in (2 layers per link, and it wraps). */
.mn-roll { display: inline-grid; overflow: hidden; vertical-align: top; }
.mn-roll > span { grid-area: 1 / 1; transition: transform .65s cubic-bezier(.16,1,.3,1); }
.mn-roll > span + span { transform: translateY(105%); color: #FB4B51; }
a:hover > .mn-roll > span:first-child, a:focus-visible > .mn-roll > span:first-child { transform: translateY(-105%); }
a:hover > .mn-roll > span + span, a:focus-visible > .mn-roll > span + span { transform: none; }
/* Header bar: desktop links (1180px and wider) and their dropdowns. */
.hd-links { display: none; align-items: center; gap: 2px; }
@media (min-width: 1180px) {
  .hd-links { display: flex; }
  .hd-bar.is-compact { max-width: 1060px !important; }
}
.hd-item { position: relative; }
.hd-link { display: inline-flex; align-items: center; gap: 6px; padding: 9px 13px; border-radius: 999px; font-size: 15px; font-weight: 600;
  color: #fff; transition: background-color .3s, color .3s; white-space: nowrap; }
.hd-link:hover, .hd-link[aria-expanded="true"] { background: rgba(255,255,255,.08); }
.hd-caret { width: 10px; height: 10px; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.hd-link[aria-expanded="true"] .hd-caret { transform: rotate(180deg); }
/* 1 Dec: where you are. The section you're in is coral in the header, and the page you're on is marked in its dropdown
   and in the full-screen menu (set from the address in Nav's "active page" effect, as aria-current / data-active). */
/* .hd-link[data-active] { color: #FB4B51; }
.hd-link[data-active]::after { ...4px coral dot under the label... }   (first version, replaced the same day at the client's request) */
.hd-link[data-active] { background: rgba(251,75,81,.14); box-shadow: inset 0 0 0 1px rgba(251,75,81,.28); color: #FF8A8E; }
.hd-link[data-active]:hover, .hd-link[data-active][aria-expanded="true"] { background: rgba(251,75,81,.2); }
.hd-drop a[aria-current="page"] { background: rgba(251,75,81,.1); box-shadow: inset 2px 0 0 #FB4B51; }
.hd-drop a[aria-current="page"] b { color: #FB4B51; }
.hd-drop .hd-foot a.hd-inline[aria-current="page"] { color: #FB4B51; background: none; box-shadow: none; }
.menu-link[aria-current="page"] .mn-roll > span:first-child { color: #FB4B51; }
.mn-sub a[aria-current="page"] { color: #FB4B51; font-weight: 700; }
.hd-drop { position: absolute; top: calc(100% + 14px); left: -12px; width: 420px; padding: 12px; border-radius: 22px;
  background: #161618; border: 1px solid rgba(255,255,255,.08); box-shadow: 0 30px 70px -20px rgba(0,0,0,.7);
  opacity: 0; visibility: hidden; transform: translateY(8px) scale(.98); transform-origin: 20% 0;
  transition: opacity .35s cubic-bezier(.16,1,.3,1), transform .5s cubic-bezier(.16,1,.3,1), visibility 0s linear .35s; }
.hd-drop.is-open { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.hd-drop a { display: block; padding: 12px 14px; border-radius: 14px; transition: background-color .25s; }
.hd-drop a:hover, .hd-drop a:focus-visible { background: rgba(255,255,255,.05); }
.hd-drop b { display: inline-flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 600; color: #fff; }
.hd-drop small { display: block; margin-top: 3px; font-size: 14px; line-height: 1.45; color: rgba(255,255,255,.6); }
.hd-drop a:hover b { color: #FB4B51; }
.hd-tag { font-size: 10.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #FB4B51;
  border: 1px solid rgba(251,75,81,.6); border-radius: 999px; padding: 2px 8px; }
.hd-rule { height: 1px; margin: 8px 6px; background: rgba(255,255,255,.08); }
/* Wide panels (Case Studies, Insights) sit centred under their button; About Us opens to the left. */
.hd-drop.hd-mega { width: 660px; left: 50%; translate: -50% 0; transform-origin: 50% 0; }
.hd-drop.hd-right { left: auto; right: -12px; transform-origin: 80% 0; }
.hd-mh { margin: 8px 14px 6px; font-size: 11.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.45); }
.hd-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.hd-drop a.hd-card { position: relative; overflow: hidden; background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); transition: background-color .25s, border-color .25s; }
/* Case cards: the client's site fills the right half and fades into the card on its left edge. */
.hd-case-img { position: absolute; top: 0; right: 0; bottom: 0; width: 58%; pointer-events: none;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,.55) 45%, #000 100%);
          mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,.55) 45%, #000 100%); }
.hd-case-img img { width: 100%; height: 100%; object-fit: cover; object-position: 0% 0%; display: block; opacity: .55; filter: brightness(.72);
  transition: opacity .5s, filter .5s, transform .9s cubic-bezier(.16,1,.3,1); }
.hd-card:hover .hd-case-img img, .hd-card:focus-visible .hd-case-img img { opacity: .85; filter: none; transform: scale(1.05); }
.hd-case-txt { position: relative; display: block; }
.hd-drop a.hd-card:hover, .hd-drop a.hd-card:focus-visible { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.16); }
.hd-eyebrow { display: block; margin-bottom: 4px; font-size: 10.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #FB4B51; }
.hd-stat { display: block; margin-top: 8px; font-size: 30px; line-height: 1; font-weight: 800; letter-spacing: -0.03em; color: #FB4B51; }
.hd-drop a.hd-new { display: flex; align-items: center; gap: 12px; margin-top: 6px; border: 1px dashed rgba(255,255,255,.18); }
.hd-badge { flex: none; padding: 3px 9px; border-radius: 999px; background: #FB4B51; color: #fff; font-size: 10.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.hd-drop a.hd-feature { margin-top: 6px; }
.hd-feature-img { display: block; height: 128px; margin-bottom: 10px; overflow: hidden; border-radius: 10px; background: #222; }
.hd-feature-img img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; display: block; transition: transform .8s cubic-bezier(.16,1,.3,1); }
.hd-feature:hover .hd-feature-img img { transform: scale(1.06); }
.hd-drop .hd-feature b { font-size: 15px; line-height: 1.3; }
.hd-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 16px; padding: 0 4px 2px; font-size: 13px; color: rgba(255,255,255,.55); }
.hd-drop .hd-foot a.hd-inline { display: inline; padding: 0; border-radius: 0; color: rgba(255,255,255,.75); background: none; transition: color .25s; }
.hd-drop .hd-foot a.hd-inline:hover, .hd-drop .hd-foot a.hd-inline:focus-visible { color: #FB4B51; background: none; }
/* 14-inch laptops (short screens): smaller dropdown text, and if the list is still taller than the
   space below the bar it scrolls inside the panel with a slim scrollbar. Bigger screens are untouched. */
@media (min-width: 1180px) and (max-height: 860px) {
  .hd-drop { width: 360px; padding: 8px; border-radius: 18px; top: calc(100% + 10px);
    max-height: calc(100vh - 120px); overflow-y: auto; overscroll-behavior: contain;
    scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.25) transparent; }
  .hd-drop::-webkit-scrollbar { width: 6px; }
  .hd-drop::-webkit-scrollbar-thumb { background: rgba(255,255,255,.25); border-radius: 6px; }
  .hd-drop::-webkit-scrollbar-track { background: transparent; }
  .hd-drop a { padding: 8px 12px; border-radius: 12px; }
  .hd-drop b { font-size: 15px; gap: 8px; }
  .hd-drop small { margin-top: 2px; font-size: 13px; line-height: 1.4; }
  .hd-tag { font-size: 9.5px; padding: 1px 7px; }
  .hd-rule { margin: 6px 6px; }
  .hd-drop.hd-mega { width: 600px; }
  .hd-stat { margin-top: 6px; font-size: 24px; }
  .hd-feature-img { height: 96px; margin-bottom: 8px; }
  .hd-mh { margin: 6px 12px 4px; }
}
/* Products and Community (updated HTML): an icon tile beside the title, an external-link arrow, a small note. */
.hd-drop a.hd-prod { display: flex; align-items: flex-start; gap: 14px; }
.hd-prod-ic { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; overflow: hidden;
  background: #FB4B51; color: #fff; font-size: 14px; font-weight: 800; letter-spacing: .02em; }
.hd-prod-ic.is-img { background: #0b0b0b; border: 1px solid rgba(255,255,255,.1); }
.hd-prod-ic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hd-prod-ic.is-light { background: #fff; padding: 7px; }
.hd-prod-ic.is-light img { object-fit: contain; }
/* Full-screen menu: "Products & community" band under the columns, one card per platform with its logo. */
.mn-eco { padding: 32px 0 40px; border-top: 1px solid rgba(255,255,255,.12); }
.mn-eco-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 18px; }
.mn-eco-card { display: flex; align-items: center; gap: 18px; min-width: 0; padding: 16px 18px; border-radius: 18px; background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.12); transition: background-color .35s, border-color .35s; }
.mn-eco-card:hover, .mn-eco-card:focus-visible { background: rgba(255,255,255,.07); border-color: rgba(251,75,81,.6); }
.mn-eco-logo { flex: none; display: grid; place-items: center; width: 132px; height: 64px; border-radius: 12px; overflow: hidden; background: #fff; padding: 10px 14px; }
.mn-eco-logo img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; }
.mn-eco-logo.is-dark { width: 64px; padding: 0; background: #0b0b0b; border: 1px solid rgba(255,255,255,.14); }
.mn-eco-logo.is-dark img { width: 100%; height: 100%; object-fit: cover; }
.mn-eco-txt { flex: 1; min-width: 0; }
.mn-eco-txt small { display: block; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #FF8A8E; }
.mn-eco-txt b { display: block; margin-top: 4px; font-size: clamp(1.1rem, 1.4vw, 1.35rem); letter-spacing: -.02em; color: #fff; }
.mn-eco-txt span { display: block; margin-top: 4px; font-size: 15px; line-height: 1.45; color: rgba(255,255,255,.65); }
.mn-eco-go { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255,255,255,.22);
  font-size: 16px; transition: background-color .35s, border-color .35s, translate .45s cubic-bezier(.16,1,.3,1); }
.mn-eco-card:hover .mn-eco-go { background: #FB4B51; border-color: #FB4B51; translate: 2px -2px; }
@media (max-width: 520px) { .mn-eco-card { flex-wrap: wrap; } .mn-eco-go { display: none; } .mn-eco-logo { width: 116px; height: 56px; } .mn-eco-logo.is-dark { width: 56px; } }
@media (min-width: 900px) { .mn-eco-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } .mn-eco-card { padding: 18px 22px; } }
.hd-ext { width: 13px; height: 13px; flex: none; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; opacity: .6; }
.hd-note { margin: 4px 14px 6px; font-size: 13px; line-height: 1.5; color: rgba(255,255,255,.5); }
/* Seven header links since the menu update: a little tighter until there's room. */
@media (min-width: 1180px) and (max-width: 1439px) {
  .hd-link { padding: 9px 9px; font-size: 14.5px; gap: 5px; }
}
@media (min-width: 1180px) { .hd-bar.is-compact { max-width: 1180px !important; } }
/* The panel still scrolls on short screens, but never flashes a scrollbar while links rise in. */
.menu-panel { scrollbar-width: none; }
.menu-panel::-webkit-scrollbar { display: none; }
.mn-grid { display: grid; grid-template-columns: 1fr; gap: 48px 40px; align-content: start; padding: 56px 0 48px; }
.mn-list { margin-top: 24px; display: grid; gap: 12px; }
.mn-list-big { gap: 6px; }
/* 1 Dec: small links under a main menu link (case studies, Insights topics, About pages) */
.mn-sub { display: flex; flex-wrap: wrap; gap: 4px 16px; margin: 8px 0 6px; padding: 0; list-style: none; }
.mn-sub a { display: inline-flex; align-items: center; gap: 6px; padding: 3px 0; font-size: 15px; font-weight: 500; color: rgba(255,255,255,.62); text-decoration: none; transition: color .3s; }
.mn-sub a:hover, .mn-sub a:focus-visible { color: #FB4B51; }
.mn-sub em { padding: 1px 7px; border-radius: 999px; background: #FB4B51; color: #fff; font-style: normal; font-size: 10.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.mn-eco-more { margin-top: 16px; }
/* 1180px and up the header dropdowns already list these pages, so the full-screen menu keeps its clean six-link
   Explore column there (the small links made that column twice the height of the others). Phones and tablets keep them. */
@media (min-width: 1180px) { .mn-grid .mn-sub { display: none; } }
.mn-big { font-size: clamp(2rem, 3vw, 3.25rem); line-height: 1.02; letter-spacing: -0.035em; }
.mn-mid { font-size: clamp(1.3rem, 1.65vw, 1.85rem); line-height: 1.1; letter-spacing: -0.03em; }
.mn-extra { display: inline-block; margin-top: 28px; font-size: clamp(1.15rem, 1.5vw, 1.6rem); letter-spacing: -0.03em;
  color: rgba(255,255,255,.6); transition: color .3s; }
.mn-extra:hover { color: #FB4B51; }
.mn-cta { margin-top: 24px; }
.mn-contact { margin-top: 24px; display: grid; gap: 12px; font-size: 18px; }
.mn-socials { display: flex; flex-wrap: wrap; gap: 8px 20px; padding-top: 8px; }
.mn-sign { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
  border-top: 1px solid rgba(255,255,255,.1); padding: 28px 0; }
.mn-sign-lead { font-size: clamp(1.4rem, 2vw, 1.75rem); }
@media (min-width: 640px) { .mn-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }
@media (min-width: 1024px) { .mn-grid { grid-template-columns: minmax(0,1.35fr) minmax(0,1.1fr) minmax(0,0.9fr) minmax(0,0.95fr); padding-top: 72px; } }
`;

/** Menu link hover: the line rolls up out of view while a coral copy rolls in beneath it. */
function LineRoll({ text }: { text: string }) {
  return (
    <span className="mn-roll" aria-label={text} role="text">
      <span aria-hidden>{text}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}

/** Small "opens in a new tab" arrow, as in the HTML's Products and Community menus. */
function ExtIcon() {
  return (
    <svg className="hd-ext" viewBox="0 0 24 24" aria-hidden>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

type DropKey = "services" | "industries" | "cases" | "insights" | "products" | "community" | "about";

/** A header link that opens its dropdown (same look and caret as Services and Industries). */
function DropButton({ id, label, drop, setDrop }: { id: DropKey; label: string; drop: DropKey | null; setDrop: (d: DropKey | null) => void }) {
  return (
    <button type="button" className="hd-link" aria-expanded={drop === id} aria-controls={`hd-${id}`} onClick={() => setDrop(drop === id ? null : id)}>
      {label}
      <svg className="hd-caret" viewBox="0 0 10 10" aria-hidden>
        <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/**
 * Minimal header (logo, call-to-action, round menu button) and a full-screen
 * menu, timed to the reference:
 *   0–720ms   panel slides in from the left (ease in-out)
 *   740ms+    links rise 40px and fade in, 90ms apart, long soft settle
 *   ~1.5s     contact details rise 20px and fade in
 * Closing replays it in reverse at double speed.
 */
/**
 * `solid`: pages whose hero is light (Healthcare, Accounting, Professional Services) start with the compact dark
 * glass pill, so the white header text stays readable over a pale hero.
 */
export default function Nav({ base = "", solid = false }: { base?: string; solid?: boolean }) {
  const link = (h: string) => withBase(base, h);
  const [open, setOpen] = useState(false);
  // Past the hero, the header draws in to a compact centred glass pill.
  const [compact, setCompact] = useState(solid);
  // Desktop dropdowns: open on click, close on outside click, Escape, or when the menu opens.
  const [drop, setDrop] = useState<DropKey | null>(null);
  const linksRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!drop) return;
    const onDown = (e: PointerEvent) => {
      if (!linksRef.current?.contains(e.target as Node)) setDrop(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrop(null);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [drop]);
  useEffect(() => {
    if (open) setDrop(null);
  }, [open]);
  useEffect(() => {
    const onScroll = () => setCompact(solid || window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);
  const scope = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  // Active page (1 Dec): mark the link to the page you're on (aria-current="page"), and the header section that
  // holds it (data-active). A link counts if it is the page itself, or, for deeper links like a topic or a case,
  // the page sits under it (/insights/crm-automation/… marks "CRM & AI Automation"). Links with a #hash are skipped.
  const pathname = usePathname();
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const norm = (p: string) => p.replace(/\/+$/, "") || "/";
    const here = norm(window.location.pathname);
    root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      a.removeAttribute("aria-current");
      if (!href.startsWith("/") || href.includes("#")) return;
      const p = norm(new URL(href, window.location.origin).pathname);
      if (p === "/") return;
      const deep = p.split("/").filter(Boolean).length >= 2 || a.classList.contains("menu-link");
      if (p === here || (deep && here.startsWith(p + "/"))) a.setAttribute("aria-current", "page");
    });
    const keys: DropKey[] = ["services", "industries", "cases", "insights", "products", "community", "about"];
    const prefix: Partial<Record<DropKey, string>> = { industries: "/industries", cases: "/case-studies", insights: "/insights" };
    let found = false;
    keys.forEach((k) => root.querySelector(`button[aria-controls="hd-${k}"]`)?.removeAttribute("data-active"));
    for (const k of keys) {
      if (root.querySelector(`#hd-${k} a[aria-current="page"]`)) {
        root.querySelector(`button[aria-controls="hd-${k}"]`)?.setAttribute("data-active", "");
        found = true;
        break; // a page listed twice (Growth Framework is in Services and About) marks the first section only
      }
    }
    if (!found)
      for (const k of keys) {
        const pre = prefix[k];
        if (pre && (here === pre || here.startsWith(pre + "/"))) {
          root.querySelector(`button[aria-controls="hd-${k}"]`)?.setAttribute("data-active", "");
          break;
        }
      }
  }, [pathname]);

  useGSAP(
    () => {
      gsap.set(".menu-panel", { xPercent: -100 });
      tl.current = gsap
        .timeline({ paused: true })
        .set(".menu-panel", { visibility: "visible" })
        .fromTo(".menu-panel", { xPercent: -100 }, { xPercent: 0, duration: 0.72, ease: "power3.inOut" })
        .fromTo(".menu-link", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: "power4.out", stagger: { amount: 0.75 } }, 0.74)
        .fromTo(".menu-meta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: "power4.out", stagger: 0.06 }, 1.1);
    },
    { scope },
  );

  const closing = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      closing.current?.kill();
      t.timeScale(1).play(0);
    } else if (t.progress() > 0) {
      // Dedicated close: content fades fast while the panel glides out to the left at the
      // same time (no waiting for the opening sequence to rewind). Then everything resets.
      t.pause();
      closing.current = gsap
        .timeline({
          onComplete: () => {
            t.pause(0);
            gsap.set(".menu-panel", { visibility: "hidden", xPercent: -100 });
          },
        })
        .to([".menu-link", ".menu-meta"], { opacity: 0, y: -12, duration: 0.25, ease: "power2.in", stagger: 0.015 }, 0)
        .to(".menu-panel", { xPercent: -100, duration: 0.65, ease: "power3.inOut" }, 0.08);
    }

    window.dispatchEvent(new CustomEvent("meriity:menu", { detail: { open } }));

    const lenis = getLenis();
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    } else {
      document.documentElement.style.overflow = open ? "hidden" : "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Menu content: the four main services, Growth Foundations as the "start here" line, the
  // sectors, and "All industries" as the closing line of its column.
  const tab = open ? 0 : -1;
  const close = () => setOpen(false);
  const foundations = nav.services.find((s) => "badge" in s && s.badge);
  // const mainServices = nav.services.filter((s) => s !== foundations && s.href.startsWith("/"));
  // The Growth Framework now has its own page (/growth-framework), so "starts with /" no longer marks the
  // four main services: the framework is picked out by its address instead.
  const isExtra = (s: (typeof nav.services)[number]) => ("badge" in s && !!s.badge) || !s.href.startsWith("/") || s.href === "/growth-framework";
  const mainServices = nav.services.filter((s) => s !== foundations && !isExtra(s));
  const allIndustries = nav.industries.find((s) => s.href === "/industries");
  const sectors = nav.industries.filter((s) => s !== allIndustries);
  const big = "mn-big";
  const mid = "mn-mid";
  const extra = "mn-extra";

  // Dropdown contents, straight from nav: a rule separates the extras from the main list.
  type DropItem = (typeof nav.services)[number] | (typeof nav.industries)[number];
  const dropServices: (DropItem | "rule")[] = [
    // ...nav.services.filter((s) => s.href.startsWith("/") && !("badge" in s && s.badge)),
    ...nav.services.filter((s) => !isExtra(s)),
    "rule",
    // ...nav.services.filter((s) => !s.href.startsWith("/") || ("badge" in s && s.badge)).sort((a) => ("badge" in a && a.badge ? -1 : 1)),
    ...nav.services.filter((s) => isExtra(s)).sort((a) => ("badge" in a && a.badge ? -1 : 1)),
  ];
  const dropIndustries: (DropItem | "rule")[] = [
    ...nav.industries.filter((s) => s.href !== "/industries"),
    "rule",
    ...nav.industries.filter((s) => s.href === "/industries"),
  ];

  // Full-screen menu (1 Dec): the smaller links under Explore's main ones, so phones reach every page the
  // desktop dropdowns offer. Keyed by the main link's address in menuExplore.
  type SubLink = { label: string; href: string; badge?: string };
  const exploreSub: Record<string, SubLink[]> = {
    "/case-studies": [
      ...navCases.featured.map((c) => ({ label: c.name, href: c.href })),
      { label: navCases.latest.name, href: navCases.latest.href, badge: navCases.latest.badge },
    ],
    "/insights": [
      ...navInsights.topics.map((t) => ({ label: t.title, href: t.href })),
      ...navInsights.resources.filter((r) => r.href.startsWith("/")).map((r) => ({ label: r.title, href: r.href })),
    ],
    "/about": navAbout
      .filter((a) => a.href !== "/about" && a.href !== "/growth-framework" && a.href !== "/careers" && !a.href.startsWith("#"))
      .map((a) => ({ label: a.title, href: a.href })),
  };

  // Latest article for the Insights panel's feature card (newest post that has its own page).
  const latestInsight = insights.find((p) => p.slug) ?? insights[0];
  const ext = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

  const roundBtn =
    "grid size-11 place-items-center rounded-full bg-night-raised text-on-dark ring-1 ring-white/10 transition-[background-color,transform] duration-500 ease-out-expo hover:scale-105 hover:bg-[#2c2c2c]";

  return (
    <header ref={scope}>
      {/* Page header */}
      <div className="fixed inset-x-0 top-0 z-[45] px-4 pt-4">
        <div
          className={`hd-bar ${compact ? "is-compact" : ""} mx-auto flex items-center justify-between rounded-full transition-[max-width,padding,background-color,box-shadow,backdrop-filter] duration-700 ease-out-expo ${
            compact
              ? "max-w-[460px] bg-[rgba(18,18,18,0.62)] py-1.5 pr-1.5 pl-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.1)] backdrop-blur-xl backdrop-saturate-150"
              : "max-w-[1340px] bg-transparent py-0 pr-0 pl-0 backdrop-blur-0"
          }`}
        >
          <Logo href={base ? "/" : "#top"} />

          {/* Desktop links (1180px+): Services and Industries open dropdowns. */}
          <nav ref={linksRef} aria-label="Primary" className="hd-links">
            {(
              [
                ["services", "Services", dropServices],
                ["industries", "Industries", dropIndustries],
              ] as const
            ).map(([key, label, items]) => (
              <div key={key} className="hd-item">
                <button
                  type="button"
                  className="hd-link"
                  aria-expanded={drop === key}
                  aria-controls={`hd-${key}`}
                  onClick={() => setDrop(drop === key ? null : key)}
                >
                  {label}
                  <svg className="hd-caret" viewBox="0 0 10 10" aria-hidden>
                    <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div id={`hd-${key}`} data-lenis-prevent className={`hd-drop ${drop === key ? "is-open" : ""}`}>
                  {items.map((it) =>
                    it === "rule" ? (
                      <div key={`rule-${key}`} className="hd-rule" />
                    ) : (
                      <a key={it.title} href={link(it.href)} tabIndex={drop === key ? 0 : -1} onClick={() => setDrop(null)}>
                        <b>
                          {it.title}
                          {"badge" in it && it.badge ? <span className="hd-tag">{it.badge}</span> : null}
                        </b>
                        <small>{it.desc}</small>
                      </a>
                    ),
                  )}
                </div>
              </div>
            ))}
            {/* Before the client's menu update these three were plain links:
            {nav.links.map((l) => (
              <a key={l.label} href={link(l.href)} className="hd-link">
                {l.label}
              </a>
            ))} */}

            {/* Case Studies: four featured results, the newest case, then all / by industry. */}
            <div className="hd-item">
              <DropButton id="cases" label="Case Studies" drop={drop} setDrop={setDrop} />
              <div id="hd-cases" data-lenis-prevent className={`hd-drop hd-mega ${drop === "cases" ? "is-open" : ""}`}>
                <p className="hd-mh">{navCases.heading}</p>
                <div className="hd-grid2">
                  {navCases.featured.map((c) => (
                    <a key={c.name} className="hd-card" href={link(c.href)} {...ext(c.href)} tabIndex={drop === "cases" ? 0 : -1} onClick={() => setDrop(null)}>
                      <span className="hd-case-img" aria-hidden>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.image} alt="" loading="lazy" />
                      </span>
                      <span className="hd-case-txt">
                        <span className="hd-eyebrow">{c.sector}</span>
                        <b>{c.name}</b>
                        <span className="hd-stat">{c.stat}</span>
                        <small>{c.label}</small>
                      </span>
                    </a>
                  ))}
                </div>
                <a className="hd-new" href={link(navCases.latest.href)} tabIndex={drop === "cases" ? 0 : -1} onClick={() => setDrop(null)}>
                  <span className="hd-badge">{navCases.latest.badge}</span>
                  <span>
                    <b>{navCases.latest.name}</b>
                    <small>{navCases.latest.desc}</small>
                  </span>
                </a>
                <div className="hd-rule" />
                <div className="hd-foot">
                  <a href={link(navCases.all.href)} tabIndex={drop === "cases" ? 0 : -1} onClick={() => setDrop(null)}>
                    <b>{navCases.all.label}</b>
                  </a>
                  <span>
                    By industry:{" "}
                    {navCases.byIndustry.map((l, i) => (
                      <span key={l.label}>
                        {i ? " · " : ""}
                        <a className="hd-inline" href={link(l.href)} tabIndex={drop === "cases" ? 0 : -1} onClick={() => setDrop(null)}>
                          {l.label}
                        </a>
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>

            {/* Insights: topics on the left; resources and the latest article on the right. */}
            <div className="hd-item">
              <DropButton id="insights" label="Insights" drop={drop} setDrop={setDrop} />
              <div id="hd-insights" data-lenis-prevent className={`hd-drop hd-mega ${drop === "insights" ? "is-open" : ""}`}>
                <div className="hd-grid2">
                  {(
                    [
                      ["Topics", navInsights.topics],
                      ["Resources", navInsights.resources],
                    ] as const
                  ).map(([head, list], col) => (
                    <div key={head}>
                      <p className="hd-mh">{head}</p>
                      {list.map((it) => (
                        <a key={it.title} href={link(it.href)} tabIndex={drop === "insights" ? 0 : -1} onClick={() => setDrop(null)}>
                          <b>{it.title}</b>
                          <small>{it.desc}</small>
                        </a>
                      ))}
                      {col === 1 && latestInsight ? (
                        <a className="hd-card hd-feature" href={insightLink(latestInsight)} tabIndex={drop === "insights" ? 0 : -1} onClick={() => setDrop(null)}>
                          <span className="hd-feature-img" aria-hidden>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={latestInsight.image} alt="" loading="lazy" />
                          </span>
                          <span className="hd-eyebrow">{navInsights.featuredLabel}</span>
                          <b>{latestInsight.title}</b>
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
                <div className="hd-rule" />
                <div className="hd-foot">
                  <a href={link(navInsights.all.href)} tabIndex={drop === "insights" ? 0 : -1} onClick={() => setDrop(null)}>
                    <b>{navInsights.all.label}</b>
                  </a>
                  <span>{navInsights.note}</span>
                </div>
              </div>
            </div>

            {/* Products (updated HTML): partner platforms, starting with OpsNav. */}
            <div className="hd-item">
              <DropButton id="products" label="Products" drop={drop} setDrop={setDrop} />
              <div id="hd-products" data-lenis-prevent className={`hd-drop ${drop === "products" ? "is-open" : ""}`}>
                <p className="hd-mh">{navProducts.heading}</p>
                {navProducts.items.map((it) => (
                  <a key={it.title} className="hd-prod" href={it.href} {...ext(it.href)} tabIndex={drop === "products" ? 0 : -1} onClick={() => setDrop(null)}>
                    {/* <span className="hd-prod-ic" aria-hidden>{it.mark}</span>  (letters, before the logo arrived) */}
                    <span className="hd-prod-ic is-light" aria-hidden>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.logo} alt="" loading="lazy" />
                    </span>
                    <span>
                      <b>
                        {it.title} <ExtIcon />
                      </b>
                      <small>{it.desc}</small>
                    </span>
                  </a>
                ))}
                <div className="hd-rule" />
                <p className="hd-note">{navProducts.note}</p>
              </div>
            </div>

            {/* Community (updated HTML): My Marketing Circle, its podcast and events. */}
            <div className="hd-item">
              <DropButton id="community" label="Community" drop={drop} setDrop={setDrop} />
              <div id="hd-community" data-lenis-prevent className={`hd-drop hd-right ${drop === "community" ? "is-open" : ""}`}>
                {navCommunity.items.map((it) => {
                  const external = it.href.startsWith("http");
                  return (
                    <a
                      key={it.title}
                      className={"logo" in it && it.logo ? "hd-prod" : undefined}
                      href={external ? it.href : link(it.href)}
                      {...ext(it.href)}
                      tabIndex={drop === "community" ? 0 : -1}
                      onClick={() => setDrop(null)}
                    >
                      {"logo" in it && it.logo ? (
                        <span className="hd-prod-ic is-img" aria-hidden>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={mmc.logo} alt="" loading="lazy" />
                        </span>
                      ) : null}
                      <span>
                        <b>
                          {it.title} {external ? <ExtIcon /> : null}
                        </b>
                        <small>{it.desc}</small>
                      </span>
                    </a>
                  );
                })}
                <div className="hd-rule" />
                <p className="hd-note">{navCommunity.note}</p>
              </div>
            </div>

            {/* About: opens towards the left so it stays on screen. (Label was "About Us" before the updated HTML.) */}
            <div className="hd-item">
              <DropButton id="about" label={navAboutLabel} drop={drop} setDrop={setDrop} />
              <div id="hd-about" data-lenis-prevent className={`hd-drop hd-right ${drop === "about" ? "is-open" : ""}`}>
                {navAbout.map((it) => (
                  <div key={it.title}>
                    {"rule" in it && it.rule ? <div className="hd-rule" /> : null}
                    <a href={link(it.href)} tabIndex={drop === "about" ? 0 : -1} onClick={() => setDrop(null)}>
                      <b>{it.title}</b>
                      <small>{it.desc}</small>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href={link(CTA.growthCall.href)} className="py-3!">
                {CTA.growthCall.label}
              </Button>
            </span>
            <button type="button" aria-expanded={open} aria-controls="site-menu" aria-label="Open menu" onClick={() => setOpen(true)} className={`group ${roundBtn}`}>
              <span className="relative block h-3 w-[18px]">
                <span className="absolute top-0 left-0 h-[1.5px] w-full rounded bg-current" />
                <span className="absolute top-[5.5px] left-0 h-[1.5px] w-full rounded bg-current transition-[width] duration-500 ease-out-expo group-hover:w-2/3" />
                <span className="absolute top-[11px] left-0 h-[1.5px] w-full rounded bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: MENU_CSS }} />
      {/* Full-screen menu: brings its own logo and close button with it */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        data-lenis-prevent
        className="menu-panel invisible fixed inset-0 z-50 will-change-transform overflow-y-auto overscroll-contain bg-night text-on-dark"
      >
        <div className="mx-auto flex min-h-full max-w-[1340px] flex-col px-4 lg:px-0">
          <div className="flex items-center justify-between pt-4">
            <Logo href={base ? "/" : "#top"} />
            <button type="button" aria-label="Close menu" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className={roundBtn}>
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden>
                <path d="M3 3l10 10M13 3 3 13" />
              </svg>
            </button>
          </div>

          {/* Four columns: Services, Industries, Explore, Get in touch */}
          <div className="mn-grid flex-1">
            <nav aria-label="Services">
              <p className="menu-meta label text-coral">Services</p>
              <ul className="mn-list mn-list-big">
                {mainServices.map((s) => (
                  <li key={s.title}>
                    <a href={link(s.href)} tabIndex={tab} onClick={close} className={`menu-link display block ${big}`}>
                      <LineRoll text={s.title} />
                    </a>
                  </li>
                ))}
              </ul>
              {foundations && (
                <a href={link(foundations.href)} tabIndex={tab} onClick={close} className={`menu-link display ${extra}`}>
                  {foundations.title}: start here &rarr;
                </a>
              )}
            </nav>

            <nav aria-label="Industries">
              <p className="menu-meta label text-coral">Industries</p>
              <ul className="mn-list">
                {sectors.map((s) => (
                  <li key={s.title}>
                    <a href={link(s.href)} tabIndex={tab} onClick={close} className={`menu-link display block ${mid}`}>
                      <LineRoll text={s.title} />
                    </a>
                  </li>
                ))}
              </ul>
              {allIndustries && (
                <a href={link(allIndustries.href)} tabIndex={tab} onClick={close} className={`menu-link display ${extra}`}>
                  All industries &rarr;
                </a>
              )}
            </nav>

            {/* 1 Dec: phones and tablets only get this menu (the dropdowns are 1180px+), so Explore now carries what the
                dropdowns hold: each case study, the Insights topics and resources, and the About pages, as small links
                under their main link. Before:
            <nav aria-label="Explore">
              <p className="menu-meta label text-coral">Explore</p>
              <ul className="mn-list">
                {menuExplore.map((l) => (
                  <li key={l.label}>
                    <a href={link(l.href)} {...ext(l.href)} tabIndex={tab} onClick={close} className={`menu-link display block ${mid}`}>
                      <LineRoll text={l.label} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav> */}
            <nav aria-label="Explore">
              <p className="menu-meta label text-coral">Explore</p>
              <ul className="mn-list">
                {menuExplore.map((l) => {
                  const sub = exploreSub[l.href] ?? [];
                  return (
                    <li key={l.label}>
                      <a href={link(l.href)} {...ext(l.href)} tabIndex={tab} onClick={close} className={`menu-link display block ${mid}`}>
                        <LineRoll text={l.label} />
                      </a>
                      {sub.length ? (
                        <ul className="menu-meta mn-sub" aria-label={l.label}>
                          {sub.map((it) => (
                            <li key={it.label}>
                              <a href={link(it.href)} tabIndex={tab} onClick={close}>
                                {it.label}
                                {it.badge ? <em>{it.badge}</em> : null}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div>
              <p className="menu-meta label text-coral">Get in touch</p>
              <div className="menu-meta mn-cta" onClick={close}>
                <Button href={link(CTA.growthCall.href)} className="py-3!">
                  {CTA.growthCall.label}
                </Button>
              </div>
              <ul className="mn-contact">
                <li className="menu-meta">
                  <a href={link(growthScore.href)} tabIndex={tab} onClick={close} className="font-semibold transition-colors hover:text-coral">
                    {growthScore.label} &rarr;
                  </a>
                </li>
                <li className="menu-meta">
                  <a href={footer.phone.href} tabIndex={tab} className="transition-colors hover:text-coral">{footer.phone.label}</a>
                </li>
                <li className="menu-meta">
                  <a href={footer.email.href} tabIndex={tab} className="transition-colors hover:text-coral">{footer.email.label}</a>
                </li>
                <li className="menu-meta text-on-dark-soft">
                  {footer.address[0]}
                  <br />
                  {footer.address[1]}, Australia
                </li>
                <li className="menu-meta mn-socials">
                  {footer.socials.map((s) => (
                    <a key={s.label} href={s.href} tabIndex={tab} target="_blank" rel="noreferrer" className="transition-colors hover:text-coral">
                      {s.label} &#8599;
                    </a>
                  ))}
                </li>
              </ul>
            </div>
          </div>

          {/* Products & community (OpsNav and My Marketing Circle), with their logos. */}
          <div className="mn-eco">
            <p className="menu-meta label text-coral">Products &amp; community</p>
            <div className="mn-eco-grid">
              {navProducts.items.map((it) => (
                <a key={it.title} href={it.href} target="_blank" rel="noopener noreferrer" tabIndex={tab} className="menu-meta mn-eco-card">
                  <span className="mn-eco-logo" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.wordmark} alt="" loading="lazy" />
                  </span>
                  <span className="mn-eco-txt">
                    <small>{it.kind}</small>
                    <b>{it.title}</b>
                    <span>{it.short}</span>
                  </span>
                  <span className="mn-eco-go" aria-hidden>&#8599;</span>
                </a>
              ))}
              <a href={mmc.href} target="_blank" rel="noopener noreferrer" tabIndex={tab} className="menu-meta mn-eco-card">
                <span className="mn-eco-logo is-dark" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mmc.logo} alt="" loading="lazy" />
                </span>
                <span className="mn-eco-txt">
                  <small>Community · {navCommunity.note.replace(/\.$/, "")}</small>
                  <b>{mmc.name}</b>
                  <span>{navCommunity.items[0].desc}</span>
                </span>
                <span className="mn-eco-go" aria-hidden>&#8599;</span>
              </a>
            </div>
            {/* 1 Dec: the rest of the Community dropdown (podcast, events), which the menu didn't have. */}
            <ul className="menu-meta mn-sub mn-eco-more" aria-label="More from the community">
              {navCommunity.items.slice(1).map((it) => {
                const external = it.href.startsWith("http");
                return (
                  <li key={it.title}>
                    <a href={external ? it.href : link(it.href)} {...ext(it.href)} tabIndex={tab} onClick={close}>
                      {it.title}
                      {external ? " \u2197" : ""}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sign-off */}
          <div className="menu-meta mn-sign">
            <p className="display mn-sign-lead">
              {menuSignoff.lead} <span className="text-coral">{menuSignoff.accent}</span>
            </p>
            <p className="text-on-dark-soft">{menuSignoff.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
