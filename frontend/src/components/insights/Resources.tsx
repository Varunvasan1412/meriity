"use client";
import { useCallback, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import Dialog, { DIALOG_CSS } from "@/components/ui/Dialog";
import { gsap, EASE, type ScrollTrigger } from "@/lib/gsap";
import { api, ApiError } from "@/lib/api";
import { RULES, useFormCheck } from "@/lib/forms";
import FieldError, { Req } from "@/components/ui/FieldError";
import FormThanks, { firstName } from "@/components/ui/FormThanks";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { topicShared as S } from "@/content/insightTopics";
import { guides as G, growthNotes as N, scoreCard, notesLink, type ResourceIcon, type NotesIssue } from "@/content/resources";
import { TOPIC_CSS, TopicTabs, HeadRow, Newsletter, heroIn } from "./InsightTopic";

/**
 * Insights resources (28 Nov), following the client's HTML section for section (layout, alignment and spacing from its
 * CSS), on the topic pages' building blocks (hero, tabs, head rows, navy band, Growth Notes card):
 *  · GuidesPage       (/insights/guides): hero + "library at a glance", featured playbook, filterable library,
 *                      "Download it. Use it this week.", Growth Score + Growth Notes band, gated download dialog.
 *  · GrowthNotesPage  (/insights/growth-notes): hero + subscribe card, what's inside, recent issues + latest-issue
 *                      preview, questions.
 *  · NotesIssuePage   (/insights/growth-notes/<issue>): the issue's month, title and summary; November's issue in full.
 * Site touches: blur-reveal headings, GSAP entrances, cursor spotlight (no hover lifts or bars).
 */
const CSS = `
/* HERO: copy + side card (rh-grid / rh-card) */
.rs-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; align-items: end; padding-bottom: 40px; }
.rs .it-h1 { max-width: 1050px; }
.rs .rs-grid .it-lead { margin-bottom: 0; }
.rs-card { border-radius: 24px; padding: 24px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); }
.rs-card h2 { margin: 0 0 6px; font-size: 22px; font-weight: 800; color: #fff; }
.rs-card p { margin: 0; font-size: 15px; line-height: 1.55; color: #C9C6D1; }
.rs-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 20px; }
.rs-stats div { padding-top: 12px; border-top: 1px solid rgba(255,255,255,.16); }
.rs-stats b { display: block; font-size: 24px; font-weight: 900; color: #fff; line-height: 1; }
.rs-stats span { display: block; margin-top: 6px; font-size: 13px; color: #B9B6C2; }
.rs-hform { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
.rs-hform .rs-fv { flex: 1 1 180px; min-width: 0; display: grid; gap: 4px; }
.rs-hform input { width: 100%; box-sizing: border-box; flex: 1 1 180px; min-width: 0; min-height: 56px; padding: 0 16px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,.24); background: rgba(255,255,255,.08); color: #fff;
  font: inherit; font-size: 16px; }
.rs-hform input::placeholder { color: #9E9AAA; }
.rs-hform input:focus { outline: 3px solid rgba(236,86,93,.35); border-color: #EC565D; }
.rs-hform .gm-btn { flex: 1 1 100%; width: 100%; border: 0; cursor: pointer; font-size: 17px; }
.rs-hform .gm-btn:disabled { opacity: .6; cursor: default; }
.rs-ok { margin: 14px 0 0 !important; font-weight: 700; color: #7FD49A !important; }
.rs-fine { margin: 12px 0 0 !important; font-size: 13px !important; color: #9E9AAA !important; }
.rs-fine a { color: #C9C6D1; }
@media (min-width: 761px) { .rs-card { padding: 30px; } .rs-stats b { font-size: 30px; } }
@media (min-width: 1101px) { .rs-grid { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 56px; padding-bottom: 64px; } }
@media (min-width: 1001px) and (max-height: 820px) { .rs-grid { padding-bottom: 32px; } .rs-card { padding: 24px; } .rs-stats { margin-top: 14px; } .rs-hform { margin-top: 14px; } .rs-hform input, .rs-hform .gm-btn { min-height: 50px; } }

/* FEATURED PLAYBOOK (g-feature) */
.rs-gf { display: grid; grid-template-columns: minmax(0, 1fr); border-radius: 28px; overflow: hidden; background: #0E0E10; color: #fff; }
.rs-gcover { position: relative; display: flex; align-items: center; justify-content: center; padding: 36px; background: radial-gradient(80% 80% at 30% 20%, #1C3D73 0%, #14305E 45%, #0E0E10 100%); }
.rs-book { width: min(300px, 80%); aspect-ratio: 3 / 4; border-radius: 10px; background: #fff; color: #111; padding: 26px 24px; display: flex; flex-direction: column;
  box-shadow: 0 40px 60px -30px rgba(0,0,0,.7); transform: rotate(-3deg); transition: transform .9s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .rs-gf:hover .rs-book { transform: rotate(0deg); } }
.rs-book small { font-size: 11px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #C4323A; }
.rs-book b { margin-top: 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 28px; line-height: 1.02; font-weight: 900; letter-spacing: -.8px; }
.rs-book i { margin-top: auto; display: block; height: 6px; width: 60px; border-radius: 3px; background: #EC565D; transform-origin: left; }
.rs-book em { margin-top: 12px; font-style: normal; font-size: 12px; font-weight: 700; color: #5A5664; }
.rs-gbody { display: flex; flex-direction: column; gap: 16px; padding: 30px 24px; }
.rs-gk { display: flex; flex-wrap: wrap; gap: 10px; }
.rs-gbody h2 { margin: 0; font-size: clamp(30px, 3vw, 44px); line-height: 1.05; font-weight: 900; letter-spacing: -1.4px; }
.rs-gbody > p { margin: 0; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.rs-glist { list-style: none; margin: 4px 0 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px 24px; }
.rs-glist li, .rs-vip-pts li { position: relative; padding-left: 26px; font-size: 16px; color: #E4E1EA; }
.rs-glist li::before { content: ""; position: absolute; left: 0; top: 5px; width: 12px; height: 12px; border-radius: 50%; border: 3px solid #EC565D; }
.rs-gmeta { display: flex; flex-wrap: wrap; gap: 8px 20px; align-items: center; margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.14); font-size: 15px; color: #B9B6C2; }
.rs-gmeta .gm-btn { width: 100%; border: 0; cursor: pointer; }
@media (min-width: 761px) { .rs-gcover { padding: 48px; } .rs-gbody { padding: 52px; } .rs-glist { grid-template-columns: repeat(2, minmax(0, 1fr)); } .rs-gmeta .gm-btn { width: auto; margin-left: auto; } }
@media (min-width: 1101px) { .rs-gf { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }

/* LIBRARY (res-grid / res) */
.rs-lib { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.rs-res { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 26px; border-radius: 22px; background: #fff; border: 1px solid #E4E2E8; }
.it-grid.swap .rs-res, .rs-lib.swap .rs-res { animation: it-in .7s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(var(--i, 0) * 60ms); }
.rs-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.rs-ic { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 14px; background: #F2F2F3; color: #C4323A; }
.rs-ic svg { width: 24px; height: 24px; }
.rs-res h3 { margin: 4px 0 0; font-size: 22px; line-height: 1.2; font-weight: 800; letter-spacing: -.4px; }
.rs-res p { margin: 0; font-size: 15px; line-height: 1.55; color: #5A5664; }
.rs-topic { font-size: 13px; font-weight: 600; color: #9A97A3; }
.rs-foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 14px; border-top: 1px solid #E4E2E8; font-size: 14px; color: #5A5664; }
.rs-dl { border: 0; background: none; padding: 0; font: inherit; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 15px; font-weight: 800; color: #C4323A; cursor: pointer;
  white-space: nowrap; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 4px; transition: text-decoration-color .3s; }
.rs-dl:hover { text-decoration-color: currentColor; }
@media (min-width: 761px) { .rs-lib { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .rs-lib { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* THREE STEPS (steps3) / WHAT'S INSIDE (gn-inside) */
.rs-steps { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
.rs-steps li { padding: 24px 0 22px; border-bottom: 1px solid #E4E2E8; }
.rs-steps .n { display: block; font-size: 15px; font-weight: 800; color: #C4323A; margin-bottom: 12px; }
.rs-steps h3 { margin: 0 0 8px; font-size: 24px; font-weight: 800; letter-spacing: -.5px; }
.rs-steps p { margin: 0; font-size: 17px; line-height: 1.6; color: #5A5664; }
@media (min-width: 761px) { .rs-steps { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; } .rs-steps li { padding: 24px 0 0; border-bottom: 0; } }
.rs-inside { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
.rs-inside li { padding: 30px; border-radius: 22px; background: #fff; border: 1px solid #E4E2E8; }
.rs-inside .k { display: inline-block; margin-bottom: 14px; padding: 6px 12px; border-radius: 999px; background: #F2F2F3; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; }
.rs-inside h3 { margin: 0 0 8px; font-size: 24px; font-weight: 800; letter-spacing: -.5px; }
.rs-inside p { margin: 0; font-size: 16px; line-height: 1.6; color: #5A5664; }
@media (min-width: 761px) { .rs-inside { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* RECENT ISSUES + MAIL PREVIEW (gn-split / issues / mail) */
.rs-split { display: grid; grid-template-columns: minmax(0, 1fr); gap: 56px; align-items: start; }
.rs-split .it-h2 { margin-bottom: 32px; }
.rs-issues { position: relative; list-style: none; margin: 0; padding: 0; }
.rs-issues li { border-bottom: 1px solid #E4E2E8; }
.rs-issues a { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px 20px; align-items: baseline; padding: 20px 4px; text-decoration: none; color: #111; border-radius: 6px; transition: background-color .3s; }
.rs-issues a:hover { background: #fff; }
.rs-issues small { font-size: 13px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #C4323A; }
.rs-issues b { font-size: 20px; font-weight: 800; letter-spacing: -.3px; }
.rs-issues span { font-size: 15px; color: #5A5664; }
.rs-issues em { font-style: normal; font-weight: 700; color: #C4323A; }
.rs-issues em i { display: inline-block; font-style: normal; transition: translate .5s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .rs-issues a:hover em i { translate: 4px 0; } }
@media (min-width: 761px) { .rs-issues a { grid-template-columns: 150px minmax(0, 1fr) auto; } .rs-issues span { grid-column: 2; } .rs-issues em { grid-column: 3; grid-row: 1; } }
.rs-mail { margin: 0; border-radius: 22px; overflow: hidden; background: #fff; border: 1px solid #E4E2E8; box-shadow: 0 40px 70px -50px rgba(20,48,94,.55); }
.rs-mail-top { display: flex; gap: 6px; padding: 14px 18px; background: #ECEBEF; }
.rs-mail-top i { width: 11px; height: 11px; border-radius: 50%; background: #D0CED6; }
.rs-mail-head { padding: 28px 32px; background: #14305E; color: #fff; }
.rs-mail-head small { font-size: 12px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #FF8A8E; }
.rs-mail-head h3 { margin: 8px 0 0; font-size: 28px; line-height: 1.1; font-weight: 900; letter-spacing: -.6px; }
.rs-mail-body { padding: 26px 32px 32px; }
.rs-mail-body h4 { margin: 18px 0 6px; font-size: 13px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.rs-mail-body h4:first-child { margin-top: 0; }
.rs-mail-body p { margin: 0; font-size: 16px; line-height: 1.6; color: #3A3641; }
.rs-mail-body .sig { margin-top: 22px; padding-top: 16px; border-top: 1px solid #E4E2E8; color: #5A5664; font-size: 14px; }
@media (max-width: 760px) { .rs-mail-head, .rs-mail-body { padding-left: 24px; padding-right: 24px; } }
@media (min-width: 1101px) { .rs-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .rs-mail { position: sticky; top: 110px; } }

/* QUESTIONS (qa) */
.rs-qa { position: relative; }
.rs-qa details { border-bottom: 1px solid #E4E2E8; }
.rs-qa summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 20px 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 20px; font-weight: 800; }
.rs-qa summary::-webkit-details-marker { display: none; }
.rs-qa summary::after { content: "+"; flex: none; font-size: 26px; line-height: 1; color: #C4323A; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.rs-qa details[open] summary::after { transform: rotate(45deg); }
.rs-qa p { margin: -6px 0 20px; font-size: 17px; line-height: 1.6; color: #5A5664; animation: it-in .6s cubic-bezier(.16,1,.3,1) both; }
.rs-rule { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #111; transform-origin: left; z-index: 1; }
.rs-issues + .rs-rule, .rs-ruled { position: relative; }

/* ISSUE PAGE */
.rs-soon { display: inline-flex; align-items: center; gap: 8px; color: #FF8A8E; font-weight: 700; }
.rs-soon::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; animation: rs-blink 1.6s ease-in-out infinite; }
@keyframes rs-blink { 50% { opacity: .25; } }
.rs-issue-wrap { max-width: 760px; margin: 0 auto; }
.rs-issue-wrap .rs-mail { box-shadow: 0 40px 70px -50px rgba(20,48,94,.55); }
`;

export const RES_CSS = CSS;

const ICONS: Record<ResourceIcon, ReactNode> = {
  template: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  checklist: (
    <>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </>
  ),
  guide: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </>
  ),
  playbook: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </>
  ),
};

function Crumbs({ here, mid }: { here: string; mid?: { label: string; href: string } }) {
  return (
    <nav className="it-crumbs" aria-label="Breadcrumb">
      <Link href="/">{S.crumbsHome}</Link>
      <span aria-hidden="true">/</span>
      <Link href="/insights">{S.crumbsInsights}</Link>
      <span aria-hidden="true">/</span>
      {mid ? (
        <>
          <Link href={mid.href}>{mid.label}</Link>
          <span aria-hidden="true">/</span>
        </>
      ) : null}
      <span aria-current="page">{here}</span>
    </nav>
  );
}

/** Hero shared by the resource pages: crumbs, eyebrow, headline, lead, a card on the right, then the insights tabs. */
function ResHero({ here, eyebrow, title, lead, aside, current }: { here: string; eyebrow: string; title: string[]; lead: string; aside: ReactNode; current: string }) {
  return (
    <header className="it-hero" id="top" aria-labelledby="rs-title">
      <div className="gm-wrap">
        <div className="it-hero-copy">
          <div className="rs-grid">
            <div>
              <Crumbs here={here} />
              <p className="gm-eyebrow light">{eyebrow}</p>
              <BlurReveal as="h1" className="it-h1 display" immediate>
                <span id="rs-title">
                  {title[0]} <span className="red">{title[1]}</span>
                </span>
              </BlurReveal>
              <p className="it-lead">{lead}</p>
            </div>
            {aside}
          </div>
        </div>
        <TopicTabs current={current} />
      </div>
    </header>
  );
}

/** "Where do you stand?" (Growth Score) card + Growth Notes, on the navy band. */
export function ScoreBand({ label = "Growth Notes" }: { label?: string }) {
  return (
    <section className="it-band" aria-label={label}>
      <div className="gm-wrap it-ib">
        <div className="it-ibc it-svc sl sl-dark">
          <p className="k">{scoreCard.k}</p>
          <h2 className="display">{scoreCard.title}</h2>
          <p>{scoreCard.body}</p>
          <div className="it-links">
            <a className="gm-btn red" href={scoreCard.primary.href}>
              {scoreCard.primary.label}
              <span className="gm-arr" aria-hidden="true">
                →
              </span>
            </a>
            <a className="sec display" href={scoreCard.secondary.href}>
              {scoreCard.secondary.label}
            </a>
          </div>
        </div>
        <Newsletter foot={notesLink} />
      </div>
    </section>
  );
}

export const bandIn = (once: (t: string | Element, start?: string) => ScrollTrigger.Vars) =>
  gsap.from(".it-ibc", { y: 44, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".it-ib") });

/* ───────────────────────── GUIDES & PLAYBOOKS ───────────────────────── */

export function GuidesPage() {
  const scope = useScope();
  const [f, setF] = useState("all");
  const [swapped, setSwapped] = useState(false);
  const [res, setRes] = useState<string | null>(null);
  const shown = useMemo(() => (f === "all" ? G.library.items : G.library.items.filter((r) => r.f === f)), [f]);
  const close = useCallback(() => setRes(null), []);

  useV2Motion(scope, (once) => {
    heroIn();
    gsap.from(".rs-card", { y: 40, opacity: 0, duration: 1.2, ease: EASE, delay: 0.4, clearProps: "transform,opacity" });
    gsap.from(".rs-stats b", { y: 18, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, delay: 0.75 });
    // Featured playbook: the panel opens, the book drops in and settles at its tilt, the copy follows.
    const g = gsap.timeline({ scrollTrigger: once(".rs-gf", "top 82%") });
    g.fromTo(".rs-gf", { clipPath: "inset(8% 0% 0% 0% round 28px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1, duration: 1.2, ease: EASE, clearProps: "clipPath,opacity" })
      .from(".rs-book", { y: 90, rotate: -14, opacity: 0, duration: 1.4, ease: EASE, clearProps: "transform,opacity" }, 0.15)
      .from(".rs-book i", { scaleX: 0, duration: 0.8, ease: "power3.inOut" }, 0.9)
      .from(".rs-gbody > *", { y: 22, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" }, 0.3);
    gsap.from(".it-filter button", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.05, clearProps: "transform,opacity", scrollTrigger: once(".it-filter") });
    gsap.from(".rs-lib .rs-res", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, clearProps: "transform,opacity", scrollTrigger: once(".rs-lib", "top 85%") });
    const s = gsap.timeline({ scrollTrigger: once(".rs-steps", "top 82%") });
    s.from(".rs-steps-w .rs-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(".rs-steps li", { y: 36, opacity: 0, duration: 1, ease: EASE, stagger: 0.14, clearProps: "transform,opacity" }, 0.35);
    bandIn(once);
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + CSS + DIALOG_CSS} cls="it rs">
      <ResHero
        here={G.hero.here}
        eyebrow={G.hero.eyebrow}
        title={G.hero.title}
        lead={G.hero.lead}
        current="/insights/guides"
        aside={
          <aside className="rs-card" aria-label="Library at a glance">
            <h2 className="display">{G.hero.card.title}</h2>
            <p>{G.hero.card.body}</p>
            <div className="rs-stats">
              {G.hero.card.stats.map((s) => (
                <div key={s.l}>
                  <b className="display">{s.n}</b>
                  <span>{s.l}</span>
                </div>
              ))}
            </div>
          </aside>
        }
      />

      {/* FEATURED PLAYBOOK */}
      <section className="it-sec" aria-labelledby="rs-gf-title">
        <div className="gm-wrap">
          <div className="rs-gf sl sl-dark">
            <div className="rs-gcover" aria-hidden="true">
              <div className="rs-book">
                <small>{G.featured.coverK}</small>
                <b>{G.featured.title}</b>
                <i />
                <em>{G.featured.coverSite}</em>
              </div>
            </div>
            <div className="rs-gbody">
              <div className="rs-gk">
                <span className="it-pill red">{G.featured.pills[0]}</span>
                <span className="it-pill">{G.featured.pills[1]}</span>
              </div>
              <h2 id="rs-gf-title" className="display">
                {G.featured.title}
              </h2>
              <p>{G.featured.body}</p>
              <ul className="rs-glist">
                {G.featured.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="rs-gmeta">
                {G.featured.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
                <button className="gm-btn red" type="button" onClick={() => setRes(G.featured.title)}>
                  {G.featured.cta}
                  <span className="gm-arr" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE LIBRARY */}
      <section className="it-sec grey" id="library" aria-labelledby="rs-lib-title">
        <div className="gm-wrap">
          <HeadRow mono id="rs-lib-title" eyebrow={G.library.eyebrow} title={G.library.title} aside={<p className="lead">{G.library.lead}</p>} />
          <div className="it-filter" role="group" aria-label="Filter resources by format">
            {G.library.filters.map((b) => (
              <button
                key={b.f}
                type="button"
                aria-pressed={f === b.f}
                onClick={() => {
                  setF(b.f);
                  setSwapped(true);
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
          {shown.length ? (
            <div className={`rs-lib${swapped ? " swap" : ""}`}>
              {shown.map((r, i) => (
                <article key={`${f}-${r.title}`} className="rs-res sl" style={{ ["--i" as string]: i }}>
                  <div className="rs-top">
                    <span className="rs-ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {ICONS[r.f]}
                      </svg>
                    </span>
                    <span className="it-pill">{r.kind}</span>
                  </div>
                  <h3 className="display">{r.title}</h3>
                  <p>{r.body}</p>
                  <span className="rs-topic">{r.topic}</span>
                  <div className="rs-foot">
                    <span>{r.format}</span>
                    <button className="rs-dl" type="button" onClick={() => setRes(r.title)}>
                      {G.library.cta}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="it-empty">{G.library.empty}</p>
          )}
        </div>
      </section>

      {/* GETTING THE MOST FROM THEM */}
      <section className="it-sec" aria-labelledby="rs-use-title">
        <div className="gm-wrap">
          <HeadRow id="rs-use-title" eyebrow={G.use.eyebrow} title={G.use.title} aside={<p className="lead">{G.use.lead}</p>} />
          <div className="rs-steps-w rs-ruled">
            <span className="rs-rule" aria-hidden="true" />
            <ol className="rs-steps">
              {G.use.items.map((s) => (
                <li key={s.n}>
                  <span className="n">{s.n}</span>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ScoreBand />

      <Dialog open={!!res} onClose={close} label={res ?? G.modal.k}>
        {res ? <DownloadForm resource={res} /> : null}
      </Dialog>
    </Shell>
  );
}

/** Gated download: the request reaches the team through the contact API; the Growth Notes box also subscribes. */
const DOWNLOAD_RULES = { name: RULES.firstName, email: RULES.email, company: RULES.company };

function DownloadForm({ resource }: { resource: string }) {
  const M = G.modal;
  const [busy, setBusy] = useState(false);
  // const [done, setDone] = useState(false);  (1 Dec: keeps the name and email for the thank-you panel)
  const [done, setDone] = useState<null | { first: string; email: string }>(null);
  const [err, setErr] = useState("");
  // 30 Nov: checked before sending (lib/forms.ts). Fields are named as the API names them (name, email, company).
  const v = useFormCheck(DOWNLOAD_RULES);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!v.check(e.currentTarget)) return;
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) || "").trim();
    setBusy(true);
    setErr("");
    try {
      /* Before 30 Nov (sent as a contact message, then a separate subscribe):
      await api.submitContact({ name: v("first"), email: v("email"), company: v("business") || undefined, message: `[Guides & Playbooks] Download request: ${resource}` });
      if (fd.get("notes")) await api.subscribe(v("email")).catch(() => undefined); */
      // One request: stored as a download request (and a Growth Notes sign-up when the box is ticked).
      // await api.requestDownload({ name: v("first"), email: v("email"), company: v("business") || undefined, resource, subscribe: !!fd.get("notes") });
      await api.requestDownload({ name: val("name"), email: val("email"), company: val("company") || undefined, resource, subscribe: !!fd.get("notes"), _hp: val("_hp") || undefined });
      setDone({ first: firstName(val("name")), email: val("email") });
    } catch (x) {
      if (!v.fromServer(x)) setErr(x instanceof ApiError && x.status === 429 ? x.message : "That didn't go through. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <p className="gm-eyebrow">{M.k}</p>
      <h2>{resource}</h2>
      <p>{M.sub}</p>
      {done ? (
        /* <p className="dg-ok" role="status">{M.ok}</p>  (before 1 Dec) */
        <FormThanks
          title={done.first ? `Thanks, ${done.first}! Your guide is on its way.` : "Thanks! Your guide is on its way."}
          body={`Thanks for your interest in "${resource}". One of our team will email it to ${done.email} shortly. Keep an eye on your inbox, and check your spam folder just in case.`}
        />
      ) : (
        <form className="dg-form" onSubmit={submit} noValidate>
          <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
          <label>
            <span className="fv-lbl">{M.first} <Req /></span>
            <input type="text" autoComplete="given-name" required maxLength={60} {...v.field("name")} />
            <FieldError v={v} name="name" />
          </label>
          <label>
            <span className="fv-lbl">{M.email} <Req /></span>
            <input type="email" autoComplete="email" inputMode="email" required maxLength={190} {...v.field("email")} />
            <FieldError v={v} name="email" />
          </label>
          <label>
            {M.business}
            <input type="text" autoComplete="organization" maxLength={120} {...v.field("company")} />
            <FieldError v={v} name="company" />
          </label>
          <label className="chk">
            <input type="checkbox" name="notes" defaultChecked /> {M.notes}
          </label>
          <button className="gm-btn red" type="submit" disabled={busy}>
            {busy ? "…" : M.submit}
            <span className="gm-arr" aria-hidden="true">
              →
            </span>
          </button>
          {err ? (
            <p className="dg-err" role="alert">
              {err}
            </p>
          ) : null}
        </form>
      )}
    </>
  );
}

/* ───────────────────────── GROWTH NOTES ───────────────────────── */

// const SUBSCRIBE_RULES = { firstName: RULES.optionalFirstName, email: RULES.email }; (name optional before 1 Dec)
const SUBSCRIBE_RULES = { firstName: RULES.firstName, email: RULES.email };

function HeroSubscribe() {
  const C = N.hero.card;
  const [busy, setBusy] = useState(false);
  // const [done, setDone] = useState(false);
  const [done, setDone] = useState<null | { first: string }>(null);
  const [err, setErr] = useState("");
  const v = useFormCheck(SUBSCRIBE_RULES);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!v.check(e.currentTarget)) return;
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) || "").trim();
    setBusy(true);
    setErr("");
    try {
      // await api.subscribe(email);  (the first name wasn't sent before 30 Nov)
      await api.subscribe(val("email"), { firstName: val("firstName"), source: "Growth Notes page", _hp: val("_hp") || undefined });
      setDone({ first: firstName(val("firstName")) });
    } catch (x) {
      if (!v.fromServer(x)) setErr(x instanceof ApiError && x.status === 429 ? x.message : "That didn't go through. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <aside className="rs-card" id="subscribe" aria-label="Subscribe">
      <h2 className="display">{C.title}</h2>
      <p>{C.body}</p>
      {done ? (
        /* <p className="rs-ok" role="status">{C.ok}</p>  (before 1 Dec) */
        <FormThanks
          tone="dark"
          title={done.first ? `You're on the list, ${done.first}!` : "You're on the list!"}
          body="Thanks for subscribing to Growth Notes. One useful idea a month will land in your inbox, starting with the next issue."
        />
      ) : (
        <form className="rs-hform" onSubmit={submit} noValidate>
          <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
          <label className="sr-only" htmlFor="gn-first">
            {C.first}
          </label>
          <span className="rs-fv">
            <input id="gn-first" type="text" required autoComplete="given-name" maxLength={60} placeholder={C.first} {...v.field("firstName")} />
            <FieldError v={v} name="firstName" />
          </span>
          <label className="sr-only" htmlFor="gn-email">
            Work email
          </label>
          <span className="rs-fv">
            <input id="gn-email" type="email" required autoComplete="email" inputMode="email" maxLength={190} placeholder={C.email} {...v.field("email")} />
            <FieldError v={v} name="email" />
          </span>
          <button className="gm-btn red" type="submit" disabled={busy}>
            {busy ? "…" : C.submit}
            <span className="gm-arr" aria-hidden="true">
              →
            </span>
          </button>
        </form>
      )}
      {err ? (
        <p className="rs-fine" role="alert">
          {err}
        </p>
      ) : null}
      <p className="rs-fine">
        {C.fine[0]} <Link href={C.fine[2]}>{C.fine[1]}</Link>.
      </p>
    </aside>
  );
}

function Mail({ issue }: { issue: NotesIssue }) {
  if (!issue.body) return null;
  const [h1, h2, h3] = N.issues.mail.heads;
  return (
    <figure className="rs-mail" aria-label="Preview of the latest issue">
      <div className="rs-mail-top" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="rs-mail-head">
        <small>
          {N.issuePage.k} · {issue.month}
        </small>
        <h3 className="display">{issue.title}</h3>
      </div>
      <div className="rs-mail-body">
        <h4>{h1}</h4>
        <p>{issue.body.idea}</p>
        <h4>{h2}</h4>
        <p>{issue.body.playbook}</p>
        <h4>{h3}</h4>
        <p>{issue.body.signal}</p>
        <p className="sig">
          {N.issues.mail.sig[0]}
          <br />
          {N.issues.mail.sig[1]}
        </p>
      </div>
    </figure>
  );
}

export function GrowthNotesPage() {
  const scope = useScope();
  const latest = N.issues.items[0];

  useV2Motion(scope, (once) => {
    heroIn();
    gsap.from(".rs-card", { y: 40, opacity: 0, duration: 1.2, ease: EASE, delay: 0.4, clearProps: "transform,opacity" });
    gsap.from(".rs-inside li", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.12, clearProps: "transform,opacity", scrollTrigger: once(".rs-inside") });
    const r = gsap.timeline({ scrollTrigger: once(".rs-issues", "top 82%") });
    r.from(".rs-issues-w .rs-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(".rs-issues li", { x: -24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" }, 0.3);
    // The latest issue arrives like an email opening: the window rises, then its sections fill in.
    const m = gsap.timeline({ scrollTrigger: once(".rs-split .rs-mail", "top 85%") });
    m.from(".rs-split .rs-mail", { y: 60, opacity: 0, duration: 1.2, ease: EASE, clearProps: "transform,opacity" })
      .from(".rs-split .rs-mail-head > *", { y: 16, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08 }, 0.35)
      .from(".rs-split .rs-mail-body > *", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.05 }, 0.5);
    const q = gsap.timeline({ scrollTrigger: once(".rs-qa", "top 85%") });
    q.from(".rs-qa .rs-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(".rs-qa details", { y: 24, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: "transform,opacity" }, 0.3);
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + CSS} cls="it rs">
      <ResHero here={N.hero.here} eyebrow={N.hero.eyebrow} title={N.hero.title} lead={N.hero.lead} current="/insights/growth-notes" aside={<HeroSubscribe />} />

      {/* WHAT'S INSIDE */}
      <section className="it-sec" aria-labelledby="rs-in-title">
        <div className="gm-wrap">
          <HeadRow id="rs-in-title" eyebrow={N.inside.eyebrow} title={N.inside.title} aside={<p className="lead">{N.inside.lead}</p>} />
          <ul className="rs-inside">
            {N.inside.items.map((it) => (
              <li key={it.k} className="sl">
                <span className="k">{it.k}</span>
                <h3 className="display">{it.title}</h3>
                <p>{it.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RECENT ISSUES */}
      <section className="it-sec grey" aria-labelledby="rs-is-title">
        <div className="gm-wrap rs-split">
          <div>
            <p className="gm-eyebrow">{N.issues.eyebrow}</p>
            <BlurReveal as="h2" className="it-h2 display">
              <span id="rs-is-title">
                {N.issues.title[0]} <span className="red">{N.issues.title[1]}</span>
              </span>
            </BlurReveal>
            <div className="rs-issues-w rs-ruled">
              <span className="rs-rule" aria-hidden="true" />
              <ol className="rs-issues">
                {N.issues.items.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/insights/growth-notes/${i.slug}`}>
                      <small>{i.month}</small>
                      <b className="display">{i.title}</b>
                      <span>{i.desc}</span>
                      <em className="display">
                        {N.issues.read.replace(/\s*→$/, "")} <i aria-hidden="true">→</i>
                      </em>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <Mail issue={latest} />
        </div>
      </section>

      {/* QUESTIONS */}
      <section className="it-sec" aria-labelledby="rs-qa-title">
        <div className="gm-wrap">
          <HeadRow
            mono
            id="rs-qa-title"
            eyebrow={N.qa.eyebrow}
            title={N.qa.title}
            aside={
              <a className="gm-btn red" href={N.qa.cta.href}>
                {N.qa.cta.label}
                <span className="gm-arr" aria-hidden="true">
                  →
                </span>
              </a>
            }
          />
          <div className="rs-qa">
            <span className="rs-rule" aria-hidden="true" />
            {N.qa.items.map((q) => (
              <details key={q.q}>
                <summary>{q.q}</summary>
                <p>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}

/* ───────────────────────── GROWTH NOTES ISSUE ───────────────────────── */

export function NotesIssuePage({ issue }: { issue: NotesIssue }) {
  const scope = useScope();
  const others = N.issues.items.filter((i) => i.slug !== issue.slug).slice(0, 3);
  const P = N.issuePage;

  useV2Motion(scope, (once) => {
    heroIn();
    if (issue.body) gsap.from(".rs-issue-wrap .rs-mail", { y: 60, opacity: 0, duration: 1.2, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".rs-issue-wrap") });
    gsap.from(".rs-issues li", { x: -24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, clearProps: "transform,opacity", scrollTrigger: once(".rs-issues") });
    bandIn(once);
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + CSS + DIALOG_CSS} cls="it rs">
      <header className="it-hero" id="top" aria-labelledby="rs-title">
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <Crumbs here={issue.title} mid={{ label: N.hero.here, href: "/insights/growth-notes" }} />
            <p className="gm-eyebrow light">
              {P.k} · {issue.month}
            </p>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="rs-title">{issue.title}</span>
            </BlurReveal>
            <p className="it-lead">{issue.desc}</p>
            {issue.body ? null : (
              <p className="it-meta">
                <span className="rs-soon">{P.soonBadge}</span>
                <span>{P.soonBody}</span>
              </p>
            )}
          </div>
          <TopicTabs current="/insights/growth-notes" />
        </div>
      </header>

      {issue.body ? (
        <section className="it-sec grey" aria-label={issue.title}>
          <div className="gm-wrap rs-issue-wrap">
            <Mail issue={issue} />
          </div>
        </section>
      ) : null}

      <section className="it-sec" aria-labelledby="rs-more-title">
        <div className="gm-wrap">
          <HeadRow
            id="rs-more-title"
            eyebrow={N.issues.eyebrow}
            title={N.issues.title}
            aside={
              <Link className="it-all display" href="/insights/growth-notes">
                {P.back}
              </Link>
            }
          />
          <div className="rs-ruled">
            <span className="rs-rule" aria-hidden="true" />
            <ol className="rs-issues">
              {others.map((i) => (
                <li key={i.slug}>
                  <Link href={`/insights/growth-notes/${i.slug}`}>
                    <small>{i.month}</small>
                    <b className="display">{i.title}</b>
                    <span>{i.desc}</span>
                    <em className="display">
                      {N.issues.read.replace(/\s*→$/, "")} <i aria-hidden="true">→</i>
                    </em>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ScoreBand />
    </Shell>
  );
}
