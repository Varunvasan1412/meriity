"use client";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { api, ApiError } from "@/lib/api";
import { RULES, useFormCheck } from "@/lib/forms";
import FieldError from "@/components/ui/FieldError";
import { Shell, pad, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { insightTopics, topicShared as S, articleHref, articleImage, type InsightTopic, type TopicArticle } from "@/content/insightTopics";
import { resourceTabs } from "@/content/resources";
import FormThanks, { firstName } from "@/components/ui/FormThanks";

/**
 * Insight topic hub (/insights/<topic>). v2, 28 Nov: follows the client's meriity-insights-*.html section for section,
 * with the same layout, alignment and spacing (sizes taken from the HTML's own CSS):
 *  · Hero: crumbs, eyebrow, headline, lead, meta line, topic tabs along the bottom (s-hero / ins-hero).
 *  · Featured article card: image left, body right (ins-feature).
 *  · Point of view on grey: head row (title left, lead right), three ideas under a 2px rule (pov).
 *  · Latest articles: head row, theme filters, 3-up cards (ins-filter / ins-grid / ins-card).
 *  · Navy band: "Put it into practice" + Growth Notes cards (ins-band).
 *  · Keep exploring: 4 topic cards (ot-grid). Then the shared contact panel (page.tsx).
 * The site's own touches stay: blur-reveal headings, GSAP entrances, the cursor spotlight (no hover lifts or bars).
 * The first design is kept in InsightTopicV1.tsx.
 */
const CSS = `
.it { --ink: #111; --muted: #5A5664; --soft: #9A97A3; --line: #E4E2E8; --grey: #F2F2F3; --red: #EC565D; --red-deep: #C4323A; --red-btn: #D03C44; --navy: #14305E; }
.it .display { font-family: var(--font-display-face), 'Inter Tight', system-ui, sans-serif; }
.it .it-ffoot b, .it .it-cf b, .it .it-ot em, .it .it-all, .it .it-links .sec { letter-spacing: 0; font-weight: 700; }
.it .it-ot em { font-weight: 800; }

/* HERO (s-hero.ins-hero) */
.it-hero { position: relative; color: #fff; padding: 120px 0 0; background: radial-gradient(90% 70% at 85% 10%, #1C2A4A 0%, #0E0E10 60%); }
.it-hero > .gm-wrap { width: 100%; display: flex; flex-direction: column; }
.it-crumbs { display: flex; flex-wrap: wrap; gap: 10px; font-size: 14px; color: #9E9AAA; margin-bottom: 28px; }
.it-crumbs a { color: #C9C6D1; text-decoration: none; transition: color .3s; }
.it-crumbs a:hover { color: #fff; }
.it .it-h1 { margin: 0; max-width: 1000px; font-size: clamp(44px, 5.4vw, 76px); line-height: .98; font-weight: 900; letter-spacing: -.045em; text-wrap: balance; }
.it-h1 .red { color: #EC565D; }
.it-lead { margin: 26px 0 32px; max-width: 720px; font-size: 20px; line-height: 1.6; color: #C9C6D1; }
.it-meta { display: flex; flex-wrap: wrap; gap: 8px 22px; margin: -6px 0 40px; font-size: 15px; color: #9E9AAA; }
.it-meta b { color: #fff; font-weight: 700; }
.it-tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; border-top: 1px solid rgba(255,255,255,.14); padding: 14px 0 16px; }
.it-tabs::-webkit-scrollbar { display: none; }
.it-tabs a { flex: none; padding: 10px 18px; border-radius: 999px; font-size: 15px; font-weight: 700; color: #C9C6D1; text-decoration: none; border: 1px solid transparent;
  transition: color .3s, border-color .3s, background-color .3s; }
.it-tabs a:hover { color: #fff; border-color: rgba(255,255,255,.3); }
.it-tabs a[aria-current="page"] { background: #fff; color: #111; }
.it-tabs a.all { margin-left: auto; color: #FF8A8E; }
/* Desktop: the hero fills the viewport; the copy sits in the HTML's position and the tabs close the screen. */
@media (min-width: 1001px) {
  .it-hero { min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; padding-top: 150px; }
  .it-hero > .gm-wrap { flex: 1; }
  .it-hero-copy { flex: 1; display: flex; flex-direction: column; justify-content: center; }
}
@media (min-width: 1001px) and (max-height: 820px) {
  .it-hero { padding-top: 112px; } .it-crumbs { margin-bottom: 20px; } .it .it-h1 { font-size: clamp(44px, 5vw, 68px); }
  .it-lead { margin: 20px 0 26px; font-size: 18.5px; } .it-meta { margin-bottom: 26px; }
}
@media (min-width: 1001px) and (max-height: 680px) { .it-hero { padding-top: 100px; } .it .it-h1 { font-size: clamp(44px, 4.7vw, 62px); } .it-lead { margin: 16px 0 22px; } .it-meta { margin-bottom: 20px; } }

/* SECTIONS (ins-sec) */
.it-sec { padding: 64px 0; background: #fff; color: #111; }
.it-sec.grey { background: #F2F2F3; }
.it-row { display: grid; grid-template-columns: minmax(0, 1fr); align-items: end; gap: 24px 64px; margin-bottom: 44px; }
.it-row > :last-child { justify-self: start; max-width: 520px; }
.it .it-h2 { margin: 0; font-size: clamp(40px, 4.4vw, 64px); line-height: .97; font-weight: 900; letter-spacing: -.0375em; text-wrap: balance; }
.it-h2 .red { color: #EC565D; }
.it-row .lead { margin: 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.it-all { font-size: 20px; font-weight: 700; color: #111; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; }
@media (min-width: 761px) { .it-sec { padding: 96px 0; } }
@media (min-width: 1101px) { .it-row { grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); } .it-row > :last-child { justify-self: end; } }

.it-pill { display: inline-block; padding: 6px 12px; border-radius: 999px; background: #F2F2F3; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; }
.it-pill.red { background: #D03C44; color: #fff; }

/* FEATURED (ins-feature) */
.it-feature { display: grid; grid-template-columns: minmax(0, 1fr); border-radius: 28px; overflow: hidden; border: 1px solid #E4E2E8; background: #fff; color: #111; text-decoration: none; }
.it-feature .img { position: relative; min-height: 210px; overflow: hidden; background: #F2F2F3; }
.it-feature .img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .it-feature:hover .img img { transform: scale(1.04); } }
.it-fbody { display: flex; flex-direction: column; gap: 16px; padding: 28px 24px; }
.it-fk { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.it-fbody h2 { margin: 0; font-size: clamp(28px, 2.6vw, 40px); line-height: 1.1; font-weight: 900; letter-spacing: -1.2px; text-wrap: balance; }
.it-fbody p { margin: 0; font-size: 18px; line-height: 1.6; color: #5A5664; }
.it-ffoot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 20px; border-top: 1px solid #E4E2E8; font-size: 15px; color: #5A5664; }
.it-ffoot b { font-size: 17px; color: #C4323A; white-space: nowrap; }
.it-ffoot b i, .it-cf b i, .it-ot em i { display: inline-block; font-style: normal; transition: translate .5s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .it-feature:hover .it-ffoot b i, .it-card:hover .it-cf b i, .it-ot:hover em i { translate: 4px 0; } }
@media (min-width: 761px) { .it-feature .img { min-height: 300px; } .it-fbody { padding: 48px 52px; } }
@media (min-width: 1101px) { .it-feature { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } .it-feature .img { min-height: 420px; } }

/* POINT OF VIEW (pov) */
.it-povw { position: relative; }
.it-pov { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; }
.it-pov-rule { position: absolute; z-index: 1; left: 0; right: 0; top: 0; height: 2px; background: #111; transform-origin: left; }
.it-pov li { padding: 22px 0; border-bottom: 1px solid #E4E2E8; }
.it-pov li:first-child { padding-top: 26px; }
.it-pov .n { display: block; font-size: 15px; font-weight: 800; color: #C4323A; margin-bottom: 14px; }
.it-pov h3 { margin: 0 0 10px; font-size: 26px; line-height: 1.15; font-weight: 800; letter-spacing: -.6px; }
.it-pov p { margin: 0; font-size: 17px; line-height: 1.6; color: #5A5664; }
@media (min-width: 761px) { .it-pov { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; } .it-pov li { padding: 26px 0 0; border-bottom: 0; } }

/* ARTICLES (ins-filter / ins-grid / ins-card) */
.it-filter { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 28px; }
.it-filter button { min-height: 42px; padding: 0 18px; border-radius: 999px; border: 1.5px solid #D6D4DC; background: #fff; font: inherit; font-size: 15px; font-weight: 600; color: #111; cursor: pointer;
  transition: background-color .3s, color .3s, border-color .3s; }
.it-filter button:hover { border-color: #111; }
.it-filter button[aria-pressed="true"] { background: #111; border-color: #111; color: #fff; }
.it-filter button:focus-visible { outline: 2px solid #EC565D; outline-offset: 2px; }
.it-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.it-card { position: relative; display: flex; flex-direction: column; border-radius: 22px; overflow: hidden; border: 1px solid #E4E2E8; background: #fff; color: #111; text-decoration: none; }
.it-grid.swap .it-card { animation: it-in .7s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(var(--i, 0) * 70ms); }
@keyframes it-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.it-cb { display: flex; flex-direction: column; gap: 12px; flex: 1; padding: 22px 24px 24px; }
.it-cb .it-pill { align-self: flex-start; }
.it-cb h3 { margin: 0; font-size: 22px; line-height: 1.2; font-weight: 800; letter-spacing: -.4px; text-wrap: balance; }
.it-cb p { margin: 0; font-size: 15px; line-height: 1.55; color: #5A5664; }
.it-cf { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid #E4E2E8; font-size: 14px; color: #5A5664; }
.it-cf b { color: #C4323A; }
.it-empty { margin: 0; padding: 28px; border-radius: 18px; background: #F2F2F3; font-size: 16px; color: #5A5664; }
@media (min-width: 761px) { .it-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .it-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Card image slot (16:9): generated cover art, no stock photos needed. */
.it-th { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #14141A; color: #fff; isolation: isolate; }
.it-th::before { content: ""; position: absolute; inset: -30%; z-index: -1;
  background: radial-gradient(40% 50% at var(--ax) var(--ay), rgba(236,86,93,.85), rgba(236,86,93,0) 70%),
              radial-gradient(45% 55% at var(--bx) var(--by), rgba(46,76,140,.9), rgba(46,76,140,0) 70%);
  filter: blur(6px); transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
.it-th::after { content: ""; position: absolute; inset: 0; z-index: -1; background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.4px); background-size: 16px 16px;
  mask-image: linear-gradient(180deg, #000, transparent 80%); -webkit-mask-image: linear-gradient(180deg, #000, transparent 80%); }
.it-th b { position: absolute; left: 20px; bottom: 14px; right: 20px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(30px, 3vw, 40px); line-height: .9;
  font-weight: 900; letter-spacing: -.045em; }
.it-th span { position: absolute; right: 18px; top: 16px; font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.7); }
.it-th small { position: absolute; left: 20px; top: 16px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; color: rgba(255,255,255,.7); }
@media (hover: hover) { .it-card:hover .it-th::before { transform: translate(6%, -4%) scale(1.08); } }
.it-ph { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #F2F2F3; }
.it-ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .it-card:hover .it-ph img { transform: scale(1.05); } }

/* NAVY BAND (ins-band / ib-*) */
.it-band { background: #14305E; color: #fff; padding: 64px 0; }
.it-ib { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.it-ibc { border-radius: 26px; padding: 28px 24px; display: flex; flex-direction: column; gap: 14px; }
.it-svc { background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); }
.it-news { background: #fff; color: #111; }
.it-ibc .k { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.it-news .k { color: #C4323A; }
.it-ibc h2 { margin: 0; font-size: clamp(28px, 2.6vw, 40px); line-height: 1.08; font-weight: 900; letter-spacing: -1.2px; }
.it-ibc p { margin: 0; font-size: 17px; line-height: 1.6; color: #C7CFE0; }
.it-news p { color: #5A5664; }
.it-links { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; margin-top: auto; padding-top: 10px; }
.it-links .sec { font-weight: 700; color: #fff; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 5px; }
.it-form { display: flex; flex-direction: column; gap: 10px; margin-top: auto; padding-top: 10px; }
.it-form input { flex: 1; min-width: 0; min-height: 56px; padding: 0 18px; border-radius: 10px; border: 1.5px solid #D6D4DC; background: #fff; color: #111; font: inherit; font-size: 16px; }
.it-form input:focus { outline: 3px solid rgba(208,60,68,.25); border-color: #D03C44; }
.it-form .gm-btn { flex: none; width: 100%; min-height: 56px; justify-content: center; border: 0; cursor: pointer; font: inherit; font-weight: 700; font-size: 17px; }
.it-form .gm-btn:disabled { opacity: .6; cursor: default; }
.it-news .note { font-size: 13px; color: #9A97A3; }
.it-news .note a { color: inherit; }
.it-news .ok { font-weight: 700; color: #2F8F4E; }
.it-news .err { font-size: 14px; color: #C4323A; }
@media (min-width: 761px) { .it-band { padding: 88px 0; } .it-ibc { padding: 40px; } .it-form { flex-direction: row; flex-wrap: wrap; } .it-form input { flex: 1 1 180px; } .it-form .gm-btn { width: auto; } }
@media (min-width: 1101px) { .it-ib { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } }

/* KEEP EXPLORING (ot-grid) */
.it-ots { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.it-ot { display: flex; flex-direction: column; gap: 10px; min-height: 190px; padding: 26px; border-radius: 20px; border: 1px solid #E4E2E8; background: #fff; color: #111; text-decoration: none;
  transition: border-color .3s; }
.it-ot:hover { border-color: #111; }
.it-ot b { font-size: 22px; font-weight: 800; letter-spacing: -.4px; }
.it-ot span { font-size: 15px; line-height: 1.5; color: #5A5664; }
.it-ot em { margin-top: auto; font-style: normal; font-weight: 800; color: #C4323A; }
@media (min-width: 761px) { .it-ots { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .it-ots { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (max-width: 760px) { .it-tabs a.all { margin-left: 0; } }
`;

/** Generated cover art for an article's image slot: its theme set large over soft light, positioned per article. */
export function Thumb({ a, n, topic }: { a: TopicArticle; n: number; topic: string }) {
  const h = [...a.slug].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) % 997, 7);
  const st = {
    ["--ax" as string]: `${20 + (h % 60)}%`,
    ["--ay" as string]: `${15 + ((h * 3) % 50)}%`,
    ["--bx" as string]: `${30 + ((h * 7) % 60)}%`,
    ["--by" as string]: `${45 + ((h * 5) % 45)}%`,
  };
  return (
    <div className="it-th" style={st} aria-hidden="true">
      <small>{pad(n)}</small>
      <span>{topic}</span>
      <b>{a.theme}</b>
    </div>
  );
}

/** One article card (ins-card): image slot, theme pill, title, summary, read time + "Read →". */
export function ArticleCard({ t, a, n, i = 0 }: { t: InsightTopic; a: TopicArticle; n: number; i?: number }) {
  return (
    <Link href={articleHref(t, a)} className="it-card sl" style={{ ["--i" as string]: i }}>
      {/* 30 Nov: the article's photo; the generated cover art is the fallback for any article without one. */}
      {articleImage(a) ? (
        <div className="it-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={articleImage(a)!.src} alt={articleImage(a)!.alt} loading="lazy" />
        </div>
      ) : (
        <Thumb a={a} n={n} topic={t.name} />
      )}
      <div className="it-cb">
        <span className="it-pill">{a.theme}</span>
        <h3 className="display">{a.title}</h3>
        <p>{a.desc}</p>
        <div className="it-cf">
          <span>{a.read}</span>
          <b className="display">
            Read <i aria-hidden="true">→</i>
          </b>
        </div>
      </div>
    </Link>
  );
}

/** Section head row (head-row): eyebrow + title on the left, lead or link on the right. */
export function HeadRow({ id, eyebrow, title, aside, mono }: { id: string; eyebrow: string; title: string[]; aside?: ReactNode; mono?: boolean }) {
  // mono: the whole title in ink, as the HTML sets "Latest in …" and "More insight topics."
  const [plain, red] = mono ? [title.join(" ")] : title;
  return (
    <div className="it-row">
      <div>
        <p className="gm-eyebrow">{eyebrow}</p>
        <BlurReveal as="h2" className="it-h2 display">
          <span id={id}>
            {plain}
            {red ? (
              <>
                {" "}
                <span className="red">{red}</span>
              </>
            ) : null}
          </span>
        </BlurReveal>
      </div>
      {aside ?? null}
    </div>
  );
}

/** Growth Notes card (ib-news), posting to the site's newsletter API. */
// const NEWS_RULES = { email: RULES.email }; (email only before 1 Dec)
const NEWS_RULES = { firstName: RULES.firstName, email: RULES.email }; // the client wants a name with every sign-up

export function Newsletter({ id = "newsletter", foot }: { id?: string; foot?: { label: string; href: string } }) {
  const N = S.newsletter;
  const [busy, setBusy] = useState(false);
  // const [done, setDone] = useState(false);
  const [done, setDone] = useState<null | { first: string }>(null);
  const [err, setErr] = useState("");
  const v = useFormCheck(NEWS_RULES);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!v.check(e.currentTarget)) return;
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    setBusy(true);
    setErr("");
    try {
      // await api.subscribe(email);
      await api.subscribe(email, { firstName: String(fd.get("firstName") || "").trim(), source: "Growth Notes", _hp: String(fd.get("_hp") || "") || undefined });
      setDone({ first: firstName(String(fd.get("firstName") || "")) });
    } catch (x) {
      if (!v.fromServer(x)) setErr(x instanceof ApiError && x.status === 429 ? x.message : "That didn't go through. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="it-ibc it-news" id={id}>
      <p className="k">{N.k}</p>
      <h2 className="display">{N.title}</h2>
      <p>{N.body}</p>
      {done ? (
        /* <p className="ok" role="status">{N.ok}</p>  (before 1 Dec) */
        <FormThanks
          title={done.first ? `You're on the list, ${done.first}!` : "You're on the list!"}
          body="Thanks for subscribing to Growth Notes. One useful idea a month will land in your inbox, starting with the next issue."
        />
      ) : (
        <form className="it-form" onSubmit={submit} noValidate>
          <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
          <label className="sr-only" htmlFor={`${id}-first`}>
            First name
          </label>
          <input id={`${id}-first`} type="text" required maxLength={60} placeholder="First name" autoComplete="given-name" {...v.field("firstName")} />
          <label className="sr-only" htmlFor={`${id}-email`}>
            {N.label}
          </label>
          <input id={`${id}-email`} type="email" required maxLength={190} inputMode="email" placeholder={N.placeholder} autoComplete="email" {...v.field("email")} />
          <button className="gm-btn red" type="submit" disabled={busy}>
            {busy ? "…" : N.submit}
            <span className="gm-arr" aria-hidden="true">
              →
            </span>
          </button>
        </form>
      )}
      <FieldError v={v} name="firstName" />
      <FieldError v={v} name="email" />
      {err ? (
        <p className="err" role="alert">
          {err}
        </p>
      ) : null}
      {foot ? (
        <p className="note">
          <Link href={foot.href}>{foot.label}</Link>
        </p>
      ) : (
        <p className="note">
          {N.note} <a href={N.score.href}>{N.score.label}</a>
        </p>
      )}
    </div>
  );
}

/** Topic tabs (ins-tabs): the five topics, then (from the 28 Nov resources HTML) Guides & Playbooks and Growth Notes,
 *  then All insights. `current` is a topic slug or a resource path. The active tab is scrolled into view on phones. */
export function TopicTabs({ current, hub }: { current?: string; hub?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const t = ref.current;
    const a = t?.querySelector<HTMLElement>("[aria-current]");
    if (t && a && t.scrollWidth > t.clientWidth) t.scrollLeft = Math.max(0, a.offsetLeft - t.offsetLeft - 24);
  }, []);
  return (
    <nav className="it-tabs" aria-label="Insight topics" ref={ref}>
      {/* On the hub (/insights) "All insights" leads the row and is the current tab, as in the client's hub HTML. */}
      {hub ? (
        <Link href={S.allInsights.href} aria-current="page">
          {S.allInsights.label.replace(/\s*→$/, "")}
        </Link>
      ) : null}
      {insightTopics.map((t) => (
        <Link key={t.slug} href={`/insights/${t.slug}`} aria-current={t.slug === current ? "page" : undefined}>
          {t.name}
        </Link>
      ))}
      {resourceTabs.map((r) => (
        <Link key={r.href} href={r.href} aria-current={r.href === current ? "page" : undefined}>
          {r.label}
        </Link>
      ))}
      {hub ? null : (
        <Link href={S.allInsights.href} className="all">
          {S.allInsights.label}
        </Link>
      )}
    </nav>
  );
}

/** "7 articles" → <b>7</b> articles, as in the HTML's meta line. */
export function Meta({ items }: { items: string[] }) {
  return (
    <p className="it-meta">
      {items.map((s) => {
        const m = s.match(/^(\d+)\s(.*)$/);
        return (
          <span key={s}>
            {m ? (
              <>
                <b>{m[1]}</b> {m[2]}
              </>
            ) : (
              s
            )}
          </span>
        );
      })}
    </p>
  );
}

/** Shared entrance motion for the hero copy and tabs. */
export const heroIn = () => {
  gsap.from(".it-crumbs, .it-hero .gm-eyebrow, .it-lead, .it-meta", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, delay: 0.2 });
  gsap.from(".it-tabs", { opacity: 0, duration: 0.8, ease: EASE, delay: 0.55 });
  gsap.from(".it-tabs a", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.05, delay: 0.6, clearProps: "transform,opacity" });
};

export const TOPIC_CSS = CSS;

export default function InsightTopicPage({ t }: { t: InsightTopic }) {
  const scope = useScope();
  const [theme, setTheme] = useState("All");
  const [swapped, setSwapped] = useState(false);
  const shown = useMemo(() => (theme === "All" ? t.latest.items : t.latest.items.filter((a) => a.theme === theme)), [theme, t]);
  const others = insightTopics.filter((x) => x.slug !== t.slug);
  const F = t.featured;

  useV2Motion(scope, (once) => {
    heroIn();
    // Featured: the card opens from the top, the photo settles, the copy follows.
    const f = gsap.timeline({ scrollTrigger: once(".it-feature", "top 85%") });
    f.fromTo(".it-feature", { clipPath: "inset(10% 0% 0% 0% round 28px)", y: 40, opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", y: 0, opacity: 1, duration: 1.3, ease: EASE, clearProps: "clipPath,transform,opacity" })
      .from(".it-feature .img img", { scale: 1.14, duration: 1.8, ease: EASE }, 0)
      .from(".it-fbody > *", { y: 22, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity" }, 0.3);
    // Point of view: the 2px rule draws across, then the three ideas rise in turn.
    const p = gsap.timeline({ scrollTrigger: once(".it-pov", "top 82%") });
    p.from(".it-pov-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" })
      .from(".it-pov li", { y: 36, opacity: 0, duration: 1, ease: EASE, stagger: 0.14, clearProps: "transform,opacity" }, 0.35);
    gsap.from(".it-filter button", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.05, clearProps: "transform,opacity", scrollTrigger: once(".it-filter") });
    gsap.from(".it-grid .it-card", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(".it-grid", "top 85%") });
    gsap.from(".it-ibc", { y: 44, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".it-ib") });
    gsap.from(".it-ot", { y: 36, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(".it-ots") });
  });

  return (
    <Shell scope={scope} css={CSS} cls="it">
      {/* HERO */}
      <header className="it-hero" id="top" aria-labelledby="it-title">
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <nav className="it-crumbs" aria-label="Breadcrumb">
              <Link href="/">{S.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights">{S.crumbsInsights}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t.name}</span>
            </nav>
            <p className="gm-eyebrow light">{t.eyebrow}</p>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="it-title">
                {t.title[0]} <span className="red">{t.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="it-lead">{t.lead}</p>
            <Meta items={t.stats} />
          </div>
          <TopicTabs current={t.slug} />
        </div>
      </header>

      {/* FEATURED ARTICLE */}
      <section className="it-sec" aria-label="Featured article">
        <div className="gm-wrap">
          <Link href={articleHref(t, F)} className="it-feature sl">
            <div className="img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* <img src={t.image} alt={t.imageAlt} />  (topic photo, before the per-article photos of 30 Nov) */}
              <img src={articleImage(F)?.src ?? t.image} alt={articleImage(F)?.alt ?? t.imageAlt} />
            </div>
            <div className="it-fbody">
              <div className="it-fk">
                <span className="it-pill red">{S.featuredPill}</span>
                <span className="it-pill">{F.theme}</span>
              </div>
              <h2 className="display">{F.title}</h2>
              <p>{F.desc}</p>
              <div className="it-ffoot">
                <span>{F.read} · Meriity Insights</span>
                <b className="display">
                  Read the article <i aria-hidden="true">→</i>
                </b>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* OUR POINT OF VIEW */}
      <section className="it-sec grey" aria-labelledby="it-pov-title">
        <div className="gm-wrap">
          <HeadRow id="it-pov-title" eyebrow={t.pov.eyebrow} title={t.pov.title} aside={<p className="lead">{t.pov.lead}</p>} />
          <div className="it-povw">
          <span className="it-pov-rule" aria-hidden="true" />
          <ol className="it-pov">
            {t.pov.items.map((p) => (
              <li key={p.n}>
                <span className="n">{p.n}</span>
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="it-sec" id="articles" aria-labelledby="it-latest-title">
        <div className="gm-wrap">
          <HeadRow mono id="it-latest-title" eyebrow={t.latest.eyebrow} title={t.latest.title} aside={<p className="lead">{t.latest.lead}</p>} />
          <div className="it-filter" role="group" aria-label="Filter articles by theme">
            {t.latest.filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={theme === f}
                onClick={() => {
                  setTheme(f);
                  setSwapped(true);
                }}
              >
                {f}
              </button>
            ))}
          </div>
          {shown.length ? (
            <div className={`it-grid${swapped ? " swap" : ""}`}>
              {shown.map((a, i) => (
                <ArticleCard key={`${theme}-${a.slug}`} t={t} a={a} n={t.latest.items.indexOf(a) + 1} i={i} />
              ))}
            </div>
          ) : (
            <p className="it-empty">{t.latest.empty}</p>
          )}
        </div>
      </section>

      {/* PUT IT INTO PRACTICE + GROWTH NOTES */}
      <section className="it-band" id="newsletter-band" aria-label="Put it into practice">
        <div className="gm-wrap it-ib">
          <div className="it-ibc it-svc sl sl-dark">
            <p className="k">{t.practice.k}</p>
            <h2 className="display">{t.practice.title}</h2>
            <p>{t.practice.body}</p>
            <div className="it-links">
              <a className="gm-btn red" href={t.practice.primary.href}>
                {t.practice.primary.label}
                <span className="gm-arr" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                className="sec display"
                href={t.practice.secondary.href}
                {...(t.practice.secondary.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {t.practice.secondary.label}
              </a>
            </div>
          </div>
          <Newsletter />
        </div>
      </section>

      {/* KEEP EXPLORING */}
      <section className="it-sec" aria-labelledby="it-more-title">
        <div className="gm-wrap">
          <HeadRow
            mono
            id="it-more-title"
            eyebrow={S.more.eyebrow}
            title={S.more.title}
            aside={
              <Link className="it-all display" href={S.allInsights.href}>
                {S.allInsights.label}
              </Link>
            }
          />
          <div className="it-ots">
            {others.map((o) => (
              <Link key={o.slug} href={`/insights/${o.slug}`} className="it-ot sl">
                <b className="display">{o.name}</b>
                <span>{o.blurb}</span>
                <em className="display">
                  {S.more.cta.replace(/\s*→$/, "")} <i aria-hidden="true">→</i>
                </em>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
