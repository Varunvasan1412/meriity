"use client";
import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { api } from "@/lib/api";
import { Shell, Head, pad, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { insightTopics, topicShared as S, articleHref, type InsightTopic, type TopicArticle } from "@/content/insightTopics";

/**
 * LEGACY (v1, superseded 28 Nov by InsightTopic.tsx, which now follows the client HTML's layout). Kept for reference; not imported.
 *
 * Insight topic hub (/insights/<topic>), 28 Nov. Built from the client's five meriity-insights-*.html files on the
 * site's design system (gm-* bands, coral accents, display type, blur-reveal headings, cursor spotlight).
 *  · Hero: the topic's headline and a "cover story" card for the featured article; the topic switcher runs along
 *    the bottom like a magazine's section tabs.
 *  · Point of view: three ideas, numbered, with a rule that draws across as they arrive.
 *  · Latest: theme filters and article cards. Each card has generated cover art (no stock photos needed): the
 *    theme set large over soft coral / navy light, unique per article.
 *  · Put it into practice + Growth Notes side by side, more topics, then the shared contact panel.
 */
const CSS = `
/* HERO */
.it-hero { position: relative; overflow: hidden; color: #fff; padding: 112px 0 0; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column;
  background: radial-gradient(80% 70% at 92% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; }
.it-hero-grid { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-content: center; padding-bottom: 36px; }
.it-crumbs { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 22px; font-size: 14px; color: #9E9AAA; }
.it-crumbs a { color: #D6D3E0; text-decoration: none; transition: color .3s; }
.it-crumbs a:hover { color: #fff; }
.it .it-h1 { margin: 0; font-size: clamp(2.5rem, 10vw, 3rem); line-height: .96; font-weight: 900; letter-spacing: -0.045em; }
.it-h1 .red { color: #EC565D; }
.it-lead { margin: 22px 0 0; max-width: 560px; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.it-stats { display: flex; flex-wrap: wrap; gap: 8px; margin: 26px 0 0; padding: 0; list-style: none; }
.it-stats li { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1);
  font-size: 13.5px; font-weight: 600; color: #D6D3E0; }
.it-stats li:first-child { background: #D03C44; border-color: #D03C44; color: #fff; }
.it-stats li::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .7; }
/* cover story */
.it-cover { position: relative; display: grid; border-radius: 26px; overflow: hidden; background: #17171B; border: 1px solid #2A2A30; color: #fff; text-decoration: none;
  box-shadow: 0 60px 100px -50px rgba(0,0,0,.85); }
.it-cover-img { position: relative; aspect-ratio: 16 / 10; overflow: hidden; }
.it-cover-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
.it-cover-img::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,14,16,0) 40%, rgba(23,23,27,1) 100%); }
.it-cover-pills { position: absolute; left: 18px; top: 18px; z-index: 1; display: flex; gap: 6px; }
.it-pill { display: inline-flex; align-items: center; padding: 6px 12px; border-radius: 999px; background: rgba(14,14,16,.72); border: 1px solid rgba(255,255,255,.16); color: #fff;
  font-size: 12px; font-weight: 800; letter-spacing: .04em; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.it-pill.red { background: #D03C44; border-color: #D03C44; }
.it-cover-body { position: relative; margin-top: -54px; padding: 0 24px 24px; z-index: 1; }
.it-cover-body h2 { margin: 0; font-size: clamp(22px, 2.3vw, 30px); line-height: 1.12; font-weight: 900; letter-spacing: -.025em; }
.it-cover-body p { margin: 12px 0 0; font-size: 15.5px; line-height: 1.55; color: #C9C6D1; }
.it-cover-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 18px; padding-top: 16px; border-top: 1px solid #2A2A30; font-size: 14px; color: #9E9AAA; }
.it-cover-foot b { display: inline-flex; align-items: center; gap: 10px; color: #fff; font-size: 15px; }
.it-cover-foot b i { font-style: normal; display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #D03C44; transition: transform .6s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .it-cover:hover .it-cover-img img { transform: scale(1.06); } .it-cover:hover .it-cover-foot b i { transform: rotate(-45deg); } }
/* topic tabs */
.it-tabs { position: relative; z-index: 1; border-top: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.03); }
.it-tabs nav { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.it-tabs nav::-webkit-scrollbar { display: none; }
.it-tabs a { position: relative; flex: none; padding: 20px 18px; font-size: 15px; font-weight: 700; color: #9E9AAA; text-decoration: none; white-space: nowrap; transition: color .3s; }
.it-tabs a::after { content: ""; position: absolute; left: 18px; right: 18px; bottom: -1px; height: 3px; border-radius: 2px; background: #EC565D; transform: scaleX(0); transform-origin: left;
  transition: transform .5s cubic-bezier(.16,1,.3,1); }
.it-tabs a:hover { color: #fff; }
.it-tabs a:hover::after { transform: scaleX(.4); }
.it-tabs a[aria-current="page"] { color: #fff; }
.it-tabs a[aria-current="page"]::after { transform: none; }
.it-tabs a.all { margin-left: auto; color: #FF8A8E; }
@media (min-width: 641px) { .it .it-h1 { font-size: clamp(3rem, 6vw, 5rem); } }
@media (min-width: 1001px) { .it-hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: 64px; } }
@media (min-width: 1001px) and (max-height: 820px) {
  .it-hero { padding-top: 96px; } .it .it-h1 { font-size: clamp(2.6rem, 4.8vw, 4rem); } .it-lead { margin-top: 16px; font-size: 17px; } .it-stats { margin-top: 18px; }
  .it-crumbs { margin-bottom: 14px; } .it-cover-img { aspect-ratio: 16 / 8; } .it-hero-grid { padding-bottom: 24px; } .it-tabs a { padding: 15px 16px; }
}
@media (min-width: 1001px) and (max-height: 680px) { .it-cover-body p { display: none; } .it-cover-img { aspect-ratio: 16 / 7; } }

/* POINT OF VIEW */
.it-pov { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.it-idea { position: relative; display: flex; flex-direction: column; gap: 14px; padding: 30px 28px 32px; border-radius: 24px; background: #fff; border: 1px solid #E6E4EA; overflow: hidden; }
.it-idea .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(64px, 7vw, 96px); line-height: .8; font-weight: 900; letter-spacing: -.06em; color: #F2F2F3;
  -webkit-text-stroke: 1.5px #E6E4EA; }
.it-idea .rule { height: 3px; border-radius: 2px; background: #EC565D; transform-origin: left; width: 48px; }
.it-idea h3 { margin: 6px 0 0; font-size: 24px; line-height: 1.1; font-weight: 900; letter-spacing: -.03em; }
.it-idea p { margin: 0; font-size: 16.5px; line-height: 1.55; color: #5A5664; }
@media (min-width: 900px) { .it-pov { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; } .it-idea { min-height: 330px; } .it-idea h3 { margin-top: auto; } }

/* LATEST */
.it-filter { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
.it-filter button { all: unset; box-sizing: border-box; cursor: pointer; padding: 10px 18px; border-radius: 999px; border: 1.5px solid #DEDCE3; font-size: 14.5px; font-weight: 700; color: #111;
  transition: background-color .3s, color .3s, border-color .3s; }
.it-filter button:hover { border-color: #111; }
.it-filter button[aria-pressed="true"] { background: #0E0E10; border-color: #0E0E10; color: #fff; }
.it-filter button:focus-visible { outline: 2px solid #EC565D; outline-offset: 2px; }
.it-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.it-card { display: flex; flex-direction: column; border-radius: 22px; overflow: hidden; background: #F2F2F3; color: #111; text-decoration: none; animation: it-in .7s cubic-bezier(.16,1,.3,1) both;
  animation-delay: calc(var(--i, 0) * 70ms); }
@keyframes it-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
.it-card-body { display: flex; flex-direction: column; gap: 10px; flex: 1; padding: 22px 22px 24px; }
.it-card-body .k { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 13px; color: #5A5664; }
.it-card-body .k span { padding: 5px 11px; border-radius: 999px; background: #fff; font-size: 12px; font-weight: 800; color: #C4323A; }
.it-card h3 { margin: 4px 0 0; font-size: 21px; line-height: 1.2; font-weight: 800; letter-spacing: -.02em; }
.it-card h3 span { background: linear-gradient(currentColor, currentColor) left bottom / 0% 2px no-repeat; transition: background-size .6s cubic-bezier(.16,1,.3,1); }
.it-card:hover h3 span { background-size: 100% 2px; }
.it-card p { margin: 0; font-size: 15.5px; line-height: 1.5; color: #5A5664; }
.it-card .go { margin-top: auto; padding-top: 12px; display: inline-flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15px; }
.it-card .go i { font-style: normal; transition: translate .5s cubic-bezier(.16,1,.3,1); }
.it-card:hover .go i { translate: 4px 0; }
.it-empty { padding: 32px; border-radius: 22px; background: #F2F2F3; font-size: 17px; color: #5A5664; }
@media (min-width: 641px) { .it-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1001px) { .it-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; } }

/* Generated cover art */
.it-th { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #14141A; color: #fff; isolation: isolate; }
.it-th::before { content: ""; position: absolute; inset: -30%; z-index: -1;
  background: radial-gradient(40% 50% at var(--ax) var(--ay), rgba(236,86,93,.85), rgba(236,86,93,0) 70%),
              radial-gradient(45% 55% at var(--bx) var(--by), rgba(46,76,140,.9), rgba(46,76,140,0) 70%);
  filter: blur(6px); transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
.it-th::after { content: ""; position: absolute; inset: 0; z-index: -1; background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1.4px); background-size: 16px 16px;
  mask-image: linear-gradient(180deg, #000, transparent 80%); -webkit-mask-image: linear-gradient(180deg, #000, transparent 80%); }
.it-th b { position: absolute; left: 18px; bottom: 12px; right: 18px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(30px, 3vw, 40px); line-height: .9;
  font-weight: 900; letter-spacing: -.045em; }
.it-th span { position: absolute; right: 16px; top: 14px; font-size: 11.5px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.7); }
.it-th small { position: absolute; left: 18px; top: 14px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; font-weight: 800; color: rgba(255,255,255,.7); }
@media (hover: hover) { .it-card:hover .it-th::before, .it-more a:hover .it-th::before { transform: translate(6%, -4%) scale(1.08); } }

/* PRACTICE + NEWSLETTER */
.it-duo { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.it-prac, .it-news { display: flex; flex-direction: column; gap: 14px; padding: 34px 30px; border-radius: 28px; }
.it-prac { background: #0E0E10; color: #fff; }
.it-news { background: #D03C44; color: #fff; }
.it-duo .k { font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #FF8A8E; }
.it-news .k { color: #FFE3E4; }
.it-duo h2 { margin: 0; font-size: clamp(32px, 3.6vw, 52px); line-height: .98; font-weight: 900; letter-spacing: -.045em; }
.it-duo p { margin: 0; font-size: 17px; line-height: 1.55; color: #C9C6D1; max-width: 46ch; }
.it-news p { color: #FFE3E4; }
.it-acts { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; margin-top: auto; padding-top: 10px; }
.it-sec { color: #fff; font-weight: 700; text-decoration: underline; text-decoration-color: rgba(255,138,142,.8); text-underline-offset: 5px; }
.it-form { display: flex; gap: 8px; margin-top: auto; padding-top: 10px; }
.it-form input { flex: 1; min-width: 0; height: 56px; padding: 0 18px; border: 0; border-radius: 12px; background: #fff; color: #111; font: inherit; font-size: 16px; }
.it-form input:focus { outline: 3px solid #0E0E10; outline-offset: 2px; }
.it-form button { flex: none; height: 56px; padding: 0 22px; border: 0; border-radius: 12px; background: #0E0E10; color: #fff; font: inherit; font-weight: 800; font-size: 16px; cursor: pointer;
  transition: background-color .3s; }
.it-form button:hover { background: #26262C; }
.it-form button:disabled { opacity: .6; cursor: default; }
.it-ok { margin: 0; padding: 16px 18px; border-radius: 12px; background: rgba(14,14,16,.25); font-weight: 700; }
.it-note { font-size: 14.5px; color: #FFE3E4; }
.it-note a { color: #fff; font-weight: 700; }
@media (max-width: 480px) { .it-form { flex-direction: column; } }
@media (min-width: 1001px) { .it-duo { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; } .it-prac, .it-news { padding: 44px 40px; min-height: 380px; } }

/* MORE TOPICS */
.it-more-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 16px; margin-bottom: 32px; }
.it-more-head .gm-head { margin: 0; }
.it-more { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.it-more a { display: flex; flex-direction: column; border-radius: 22px; overflow: hidden; background: #fff; border: 1px solid #E6E4EA; color: #111; text-decoration: none; }
.it-more a > div { display: flex; flex-direction: column; gap: 8px; flex: 1; padding: 20px 22px 22px; }
.it-more h3 { margin: 0; font-size: 22px; font-weight: 900; letter-spacing: -.02em; }
.it-more p { margin: 0; font-size: 15px; line-height: 1.5; color: #5A5664; }
.it-more em { margin-top: auto; padding-top: 8px; font-style: normal; font-weight: 700; color: #C4323A; }
@media (min-width: 641px) { .it-more { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .it-more { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
`;

/** Generated cover art for an article: its theme set large over soft light, positioned per article. */
function Thumb({ a, n, topic }: { a: TopicArticle; n: number; topic: string }) {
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

/** Growth Notes signup (posts to the site's newsletter API). */
function Newsletter({ id = "newsletter" }: { id?: string }) {
  const N = S.newsletter;
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "").trim();
    if (!email) return;
    setBusy(true);
    setErr("");
    try {
      await api.subscribe(email);
      setDone(true);
    } catch {
      setErr("That didn't go through. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="it-news" id={id}>
      <span className="k">{N.k}</span>
      <h2 className="display">{N.title}</h2>
      <p>{N.body}</p>
      {done ? (
        <p className="it-ok" role="status">
          {N.ok}
        </p>
      ) : (
        <form className="it-form" onSubmit={submit}>
          <label className="sr-only" htmlFor={`${id}-email`}>
            {N.label}
          </label>
          <input id={`${id}-email`} name="email" type="email" required placeholder={N.placeholder} autoComplete="email" />
          <button type="submit" disabled={busy}>
            {busy ? "…" : `${N.submit} →`}
          </button>
        </form>
      )}
      {err ? (
        <p className="it-note" role="alert">
          {err}
        </p>
      ) : null}
      <span className="it-note">
        {N.note} <a href={N.score.href}>{N.score.label}</a>
      </span>
    </div>
  );
}

/** Topic switcher (all five topics + All insights). */
function TopicTabs({ current }: { current?: string }) {
  return (
    <div className="it-tabs">
      <nav className="gm-wrap" aria-label="Insight topics">
        {insightTopics.map((t) => (
          <Link key={t.slug} href={`/insights/${t.slug}`} aria-current={t.slug === current ? "page" : undefined}>
            {t.name}
          </Link>
        ))}
        <Link href={S.allInsights.href} className="all">
          {S.allInsights.label}
        </Link>
      </nav>
    </div>
  );
}

export const TOPIC_CSS_V1 = CSS;
void Thumb; void Newsletter; void TopicTabs;

export default function InsightTopicPage({ t }: { t: InsightTopic }) {
  const scope = useScope();
  const [theme, setTheme] = useState("All");
  const shown = useMemo(() => (theme === "All" ? t.latest.items : t.latest.items.filter((a) => a.theme === theme)), [theme, t]);
  const others = insightTopics.filter((x) => x.slug !== t.slug);
  const F = t.featured;

  useV2Motion(scope, (once) => {
    gsap.from(".it-crumbs, .it-hero .gm-eyebrow, .it-lead, .it-stats li", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, delay: 0.2 });
    gsap.fromTo(".it-cover", { clipPath: "inset(14% 0% 0% 0% round 26px)", y: 50, opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 26px)", y: 0, opacity: 1, duration: 1.4, ease: EASE, delay: 0.35, clearProps: "clipPath,transform,opacity" });
    gsap.from(".it-cover-img img", { scale: 1.15, duration: 1.8, ease: EASE, delay: 0.35 });
    gsap.from(".it-tabs a", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.05, delay: 0.7, clearProps: "transform,opacity" });
    // Point of view: each card rises, its number settles and its rule draws.
    const pov = gsap.timeline({ scrollTrigger: once(".it-pov", "top 80%") });
    pov.from(".it-idea", { y: 50, opacity: 0, duration: 1, ease: EASE, stagger: 0.14, clearProps: "transform,opacity" })
      .from(".it-idea .n", { yPercent: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.14 }, 0.15)
      .from(".it-idea .rule", { scaleX: 0, duration: 0.8, ease: "power3.inOut", stagger: 0.14 }, 0.45);
    gsap.from(".it-prac, .it-news", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".it-duo") });
    gsap.from(".it-more a", { y: 40, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".it-more") });
  });

  return (
    <Shell scope={scope} css={CSS} cls="it">
      {/* HERO */}
      <header className="it-hero" id="top" aria-labelledby="it-title">
        <div className="gm-wrap it-hero-grid">
          <div>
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
            <ul className="it-stats">
              {t.stats.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <Link href={articleHref(t, F)} className="it-cover">
            <div className="it-cover-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.image} alt={t.imageAlt} fetchPriority="high" />
              <span className="it-cover-pills">
                <span className="it-pill red">{S.featuredPill}</span>
                <span className="it-pill">{F.theme}</span>
              </span>
            </div>
            <div className="it-cover-body">
              <h2 className="display">{F.title}</h2>
              <p>{F.desc}</p>
              <div className="it-cover-foot">
                <span>{F.read} · Meriity Insights</span>
                <b>
                  Read <i aria-hidden="true">→</i>
                </b>
              </div>
            </div>
          </Link>
        </div>
        <TopicTabs current={t.slug} />
      </header>

      {/* POINT OF VIEW */}
      <section className="gm-sec grey" aria-labelledby="it-pov-title">
        <div className="gm-wrap">
          <Head id="it-pov-title" eyebrow={t.pov.eyebrow} title={t.pov.title} lead={t.pov.lead} />
          <div className="it-pov">
            {t.pov.items.map((p) => (
              <article key={p.n} className="it-idea sl">
                <span className="n" aria-hidden="true">
                  {p.n}
                </span>
                <span className="rule" aria-hidden="true" />
                <h3 className="display">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST */}
      <section className="gm-sec" id="articles" aria-labelledby="it-latest-title">
        <div className="gm-wrap">
          <Head id="it-latest-title" eyebrow={t.latest.eyebrow} title={t.latest.title} lead={t.latest.lead} />
          <div className="it-filter" role="group" aria-label="Filter articles by theme">
            {t.latest.filters.map((f) => (
              <button key={f} type="button" aria-pressed={theme === f} onClick={() => setTheme(f)}>
                {f}
              </button>
            ))}
          </div>
          {shown.length ? (
            <div className="it-grid">
              {shown.map((a, i) => (
                <Link key={`${theme}-${a.slug}`} href={articleHref(t, a)} className="it-card sl" style={{ ["--i" as string]: i }}>
                  <Thumb a={a} n={t.latest.items.indexOf(a) + 1} topic={t.name} />
                  <div className="it-card-body">
                    <div className="k">
                      <span>{a.theme}</span>
                      {a.read}
                    </div>
                    <h3 className="display">
                      <span>{a.title}</span>
                    </h3>
                    <p>{a.desc}</p>
                    <span className="go">
                      Read <i aria-hidden="true">→</i>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="it-empty">{t.latest.empty}</p>
          )}
        </div>
      </section>

      {/* PUT IT INTO PRACTICE + GROWTH NOTES */}
      <section className="gm-sec grey" aria-label="Put it into practice and Growth Notes">
        <div className="gm-wrap it-duo">
          <div className="it-prac">
            <span className="k">{t.practice.k}</span>
            <h2 className="display">{t.practice.title}</h2>
            <p>{t.practice.body}</p>
            <div className="it-acts">
              <a className="gm-btn red" href={t.practice.primary.href}>
                {t.practice.primary.label}
                <span className="gm-arr" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                className="it-sec"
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

      {/* MORE TOPICS */}
      <section className="gm-sec" aria-labelledby="it-more-title">
        <div className="gm-wrap">
          <div className="it-more-head">
            <Head id="it-more-title" eyebrow={S.more.eyebrow} title={S.more.title} />
            <Link className="v2-link" href={S.allInsights.href}>
              {S.allInsights.label}
            </Link>
          </div>
          <div className="it-more">
            {others.map((o, i) => (
              <Link key={o.slug} href={`/insights/${o.slug}`} className="sl">
                <Thumb a={{ ...o.featured, theme: o.name }} n={i} topic="Topic" />
                <div>
                  <h3 className="display">{o.name}</h3>
                  <p>{o.blurb}</p>
                  <em>{S.more.cta}</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
