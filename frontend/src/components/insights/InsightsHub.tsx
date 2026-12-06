"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, pad, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { insightTopics, topicArticles, articleHref, articleImage, topicBySlug, topicShared as S, type InsightTopic, type TopicArticle } from "@/content/insightTopics";
import { insights as legacy, insightLink, fmtDate } from "@/content/insights";
import { automationArticle } from "@/content/resources";
import { insightsHub as H } from "@/content/insightsHub";
import { TOPIC_CSS, TopicTabs, HeadRow, Thumb, heroIn } from "./InsightTopic";
import { RES_CSS, ScoreBand, bandIn } from "./Resources";

/**
 * Insights hub (/insights), 28 Nov: the client's meriity-allinsights.html, section for section with its layout,
 * alignment and spacing (values from its CSS), on the same building blocks as the topic pages:
 *  · Hero: crumbs, eyebrow, headline, lead, article search, insights tabs ("All insights" current).
 *  · Latest + editor's picks: the newest article large on the left; three picks and a Growth Notes prompt on the right.
 *  · Browse by topic (grey): five topic cards with their article counts.
 *  · All articles: topic filters, live search (from the hero), count, 9 at a time with "Show more".
 *  · Guides & Playbooks strip (grey), then the Growth Score + Growth Notes band; the contact panel follows (page.tsx).
 * Site touches: blur-reveal headings, GSAP entrances, cursor spotlight; the HTML's hover lifts and red underline bars
 * are replaced by the spotlight and, on the topic cards, the navy fill used on the Growth Score rows.
 * The previous index (Rekolet-style list) is kept in InsightsIndex.tsx.
 */
const CSS = `
.hb .it-h1 { max-width: 1100px; font-size: clamp(48px, 6vw, 88px); }
@media (min-width: 1001px) and (max-height: 820px) { .hb .it-h1 { font-size: clamp(44px, 5vw, 70px); } }
@media (min-width: 1001px) and (max-height: 680px) { .hb .it-h1 { font-size: clamp(44px, 4.6vw, 62px); } }
.hb-search { position: relative; display: block; max-width: 640px; margin: 0 0 40px; }
.hb-search input { width: 100%; box-sizing: border-box; min-height: 60px; padding: 0 20px 0 54px; border-radius: 14px; border: 1.5px solid rgba(255,255,255,.22); background: rgba(255,255,255,.07);
  color: #fff; font: inherit; font-size: 17px; transition: border-color .3s, background-color .3s; }
.hb-search input::placeholder { color: #9E9AAA; }
.hb-search input:focus { outline: 3px solid rgba(236,86,93,.35); border-color: #EC565D; background: rgba(255,255,255,.1); }
.hb-search svg { position: absolute; left: 20px; top: 50%; width: 20px; height: 20px; transform: translateY(-50%); color: #9E9AAA; pointer-events: none; }
.hb .it-hero .it-lead { margin-bottom: 26px; }
@media (min-width: 1001px) and (max-height: 820px) { .hb-search { margin-bottom: 26px; } .hb-search input { min-height: 54px; } .hb .it-hero .it-lead { margin-bottom: 20px; } }

/* LATEST + PICKS */
.hb-lead { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.hb-main { display: flex; flex-direction: column; border-radius: 28px; overflow: hidden; background: #0E0E10; color: #fff; text-decoration: none; }
.hb-main .ph { position: relative; aspect-ratio: 16 / 8; overflow: hidden; background: #17171B; }
.hb-main .ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .hb-main:hover .ph img { transform: scale(1.04); } }
.hb-mb { display: flex; flex-direction: column; gap: 14px; padding: 26px 22px; }
.hb-mb .k { display: flex; flex-wrap: wrap; gap: 10px; }
.hb-mb .k .it-pill:not(.red) { background: rgba(255,255,255,.1); color: #FF8A8E; }
.hb-mb h2 { margin: 0; font-size: clamp(28px, 2.8vw, 42px); line-height: 1.08; font-weight: 900; letter-spacing: -1.2px; text-wrap: balance; }
.hb-mb p { margin: 0; font-size: 18px; line-height: 1.6; color: #C9C6D1; }
.hb-meta { display: flex; flex-wrap: wrap; gap: 8px 18px; align-items: center; margin-top: 8px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.14); font-size: 15px; color: #B9B6C2; }
.hb-meta b { color: #FF8A8E; }
.hb-meta b i { display: inline-block; font-style: normal; transition: translate .5s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .hb-main:hover .hb-meta b i, .hb-pick:hover h3 + span i { translate: 4px 0; } }
.hb-picks { display: flex; flex-direction: column; gap: 16px; }
.hb-picks > p { margin: 0; font-size: 13px; font-weight: 800; letter-spacing: 1.8px; text-transform: uppercase; color: #C4323A; }
.hb-pick { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 18px; align-items: center; padding: 16px; border-radius: 20px; border: 1px solid #E4E2E8; background: #fff; text-decoration: none;
  color: #111; transition: border-color .3s; }
.hb-pick:hover { border-color: #14305E; }
.hb-pick .ph { aspect-ratio: 1; border-radius: 14px; overflow: hidden; background: #F2F2F3; }
.hb-pick .ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .hb-pick:hover .ph img { transform: scale(1.08); } }
.hb-pick small { font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; }
.hb-pick h3 { margin: 6px 0; font-size: 19px; line-height: 1.22; font-weight: 800; letter-spacing: -.3px; }
.hb-pick span { font-size: 14px; color: #5A5664; }
.hb-pcta { margin-top: auto; padding: 24px; border-radius: 20px; background: #14305E; color: #fff; }
.hb-pcta b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; }
.hb-pcta p { margin: 6px 0 14px; font-size: 15px; color: #C7CFE0; }
.hb-pcta a { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 800; color: #fff; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 4px; }
@media (min-width: 761px) { .hb-mb { padding: 36px 40px 40px; } .hb-pick { grid-template-columns: 130px minmax(0, 1fr); } .hb-meta b { margin-left: auto; } }
@media (min-width: 1101px) { .hb-lead { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); } }

/* TOPICS: navy fill rises on hover (as on the Growth Score rows) */
.hb-tps { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.hb-tp { position: relative; isolation: isolate; display: flex; flex-direction: column; gap: 10px; padding: 26px 22px; border-radius: 22px; background: #fff; border: 1px solid #E4E2E8;
  text-decoration: none; color: #111; overflow: hidden; transition: border-color .4s; }
.hb-tp::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #093160; transform: scaleY(0); transform-origin: bottom; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.hb-tp .n { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; color: #C4323A; transition: color .5s; }
.hb-tp b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; line-height: 1.15; font-weight: 800; letter-spacing: -.4px; transition: color .5s; }
.hb-tp > span { font-size: 15px; line-height: 1.5; color: #5A5664; transition: color .5s; }
.hb-tp em { margin-top: auto; display: flex; justify-content: space-between; padding-top: 10px; font-style: normal; font-size: 14px; color: #5A5664; transition: color .5s; }
.hb-tp em strong { font-family: var(--font-display-face), 'Inter Tight', sans-serif; color: #14305E; transition: color .5s; }
@media (hover: hover) {
  .hb-tp:hover { border-color: #093160; }
  .hb-tp:hover::before { transform: scaleY(1); }
  .hb-tp:hover b { color: #fff; }
  .hb-tp:hover .n { color: #FF8A8E; }
  .hb-tp:hover > span, .hb-tp:hover em { color: rgba(255,255,255,.75); }
  .hb-tp:hover em strong { color: #fff; }
}
@media (min-width: 761px) { .hb-tps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .hb-tps { grid-template-columns: repeat(5, minmax(0, 1fr)); } .hb-tp { min-height: 240px; } }

/* ALL ARTICLES */
.hb-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 24px; }
.hb-bar .it-filter { margin: 0; }
.hb-count { font-size: 15px; color: #5A5664; }
.hb-count b { color: #111; }
.hb .it-card .ph { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #F2F2F3; }
.hb .it-card .ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .hb .it-card:hover .ph img { transform: scale(1.05); } }
.hb-more { display: flex; justify-content: center; margin-top: 36px; }
.hb-more button { min-height: 54px; padding: 0 28px; border-radius: 999px; border: 1.5px solid #111; background: #fff; font: inherit; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 16px; font-weight: 800; color: #111; cursor: pointer; transition: background-color .3s, color .3s; }
.hb-more button:hover { background: #111; color: #fff; }

/* GUIDES STRIP */
.hb-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: stretch; }
.hb-cover { display: flex; align-items: center; justify-content: center; padding: 40px; border-radius: 26px; background: radial-gradient(80% 80% at 30% 20%, #1C3D73 0%, #14305E 45%, #0E0E10 100%); }
.hb-cover .rs-book { min-height: 260px; }
.hb-rb { display: flex; flex-direction: column; gap: 14px; padding: 26px 22px; border-radius: 26px; background: #fff; border: 1px solid #E4E2E8; }
.hb-rb .gm-eyebrow { margin: 0; }
.hb-rb h2 { margin: 0; font-size: clamp(28px, 2.8vw, 42px); line-height: 1.06; font-weight: 900; letter-spacing: -1.2px; }
.hb-rb > p { margin: 0; font-size: 17px; line-height: 1.6; color: #5A5664; }
.hb-rb ul { list-style: none; margin: 6px 0 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px 20px; }
.hb-rb li { position: relative; padding-left: 22px; font-size: 15px; color: #3A3641; }
.hb-rb li::before { content: ""; position: absolute; left: 0; top: 5px; width: 10px; height: 10px; border-radius: 50%; border: 2.5px solid #EC565D; }
.hb-rl { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; margin-top: auto; padding-top: 12px; }
.hb-rl .sec { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 700; color: #111; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 5px; }
@media (min-width: 761px) { .hb-rb { padding: 40px; } .hb-rb ul { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1101px) { .hb-res { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); } }
`;

type Item = {
  key: string;
  topic: string;
  topicName: string;
  title: string;
  desc: string;
  read: string;
  theme: string;
  href: string;
  ext: boolean;
  img?: { src: string; alt: string };
  art?: { t: InsightTopic; a: TopicArticle; n: number };
};

/** Newest first: the latest article, then each topic's seven, then the posts from the old meriity.com blog. */
function buildItems(): Item[] {
  const latestT = topicBySlug(automationArticle.topic)!;
  const latestA = topicArticles(latestT).find((a) => a.slug === automationArticle.slug)!;
  const fromTopic = (t: InsightTopic, a: TopicArticle): Item => ({
    key: `${t.slug}/${a.slug}`,
    topic: t.slug,
    topicName: t.name,
    title: a.title,
    desc: a.desc,
    read: a.read,
    theme: a.theme,
    href: articleHref(t, a),
    ext: false,
    img: articleImage(a),
    art: { t, a, n: topicArticles(t).indexOf(a) },
  });
  const out: Item[] = [fromTopic(latestT, latestA)];
  insightTopics.forEach((t) => topicArticles(t).forEach((a) => a !== latestA && out.push(fromTopic(t, a))));
  legacy.forEach((p) => {
    const slug = H.legacyTopic[p.category] ?? "growth-strategy";
    out.push({
      key: p.slug ?? p.href,
      topic: slug,
      topicName: topicBySlug(slug)!.name,
      title: p.title,
      desc: p.excerpt,
      read: p.readTime ?? fmtDate(p.date),
      theme: p.kind === "E-book" ? "E-book" : p.category,
      href: insightLink(p),
      ext: !p.slug,
      img: { src: p.image, alt: p.imageAlt },
    });
  });
  return out;
}

export default function InsightsHub() {
  const scope = useScope();
  const items = useMemo(buildItems, []);
  const latest = items[0];
  const latestT = topicBySlug(automationArticle.topic)!;
  const picks = H.lead.picks
    .map(([ts, as]) => {
      const t = topicBySlug(ts);
      const a = t && topicArticles(t).find((x) => x.slug === as);
      return t && a ? { t, a } : null;
    })
    .filter((x): x is { t: InsightTopic; a: TopicArticle } => !!x);

  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(H.all.page);
  const [swap, setSwap] = useState(0);
  const allRef = useRef<HTMLElement>(null);
  const tm = useRef(0);
  const [input, setInput] = useState("");

  useEffect(() => () => window.clearTimeout(tm.current ?? undefined), []);

  const match = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((it) => (f === "all" || it.topic === f) && (!s || `${it.title} ${it.desc} ${it.theme} ${it.topicName}`.toLowerCase().includes(s)));
  }, [items, f, q]);
  const visible = match.slice(0, shown);

  useV2Motion(scope, (once) => {
    heroIn();
    gsap.from(".hb-search", { y: 22, opacity: 0, duration: 1, ease: EASE, delay: 0.45, clearProps: "transform,opacity" });
    // Latest: the card opens from the top while its photo settles; the picks slide in from the right one by one.
    const l = gsap.timeline({ scrollTrigger: once(".hb-lead", "top 85%") });
    l.fromTo(".hb-main", { clipPath: "inset(10% 0% 0% 0% round 28px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1, duration: 1.3, ease: EASE, clearProps: "clipPath,opacity" })
      .from(".hb-main .ph img", { scale: 1.14, duration: 1.8, ease: EASE }, 0)
      .from(".hb-mb > *", { y: 20, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" }, 0.3)
      .from(".hb-picks > *", { x: 40, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.2);
    gsap.from(".hb-tp", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(".hb-tps", "top 85%") });
    gsap.from(".hb-bar > *", { y: 16, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(".hb-bar") });
    gsap.from("#all .it-card", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.07, clearProps: "transform,opacity", scrollTrigger: once("#all .it-grid", "top 85%") });
    // Guides strip: the panel opens, the playbook drops in and settles at its tilt, the copy follows.
    const g = gsap.timeline({ scrollTrigger: once(".hb-res", "top 82%") });
    g.from(".hb-cover", { y: 40, opacity: 0, duration: 1.1, ease: EASE, clearProps: "transform,opacity" })
      .from(".hb-cover .rs-book", { y: 90, rotate: -14, opacity: 0, duration: 1.4, ease: EASE, clearProps: "transform,opacity" }, 0.15)
      .from(".hb-cover .rs-book i", { scaleX: 0, duration: 0.8, ease: "power3.inOut" }, 0.9)
      .from(".hb-rb > *", { y: 20, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.06, clearProps: "transform,opacity" }, 0.25);
    bandIn(once);
  });

  const card = (it: Item, i: number) => (
    <Link key={it.key} href={it.href} className="it-card sl" style={{ ["--i" as string]: i % H.all.page }} {...(it.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {it.art && !it.img ? (
        <Thumb a={it.art.a} n={it.art.n} topic={it.topicName} />
      ) : (
        <div className="ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.img!.src} alt={it.img!.alt} loading="lazy" />
        </div>
      )}
      <div className="it-cb">
        <span className="it-pill">{it.topicName}</span>
        <h3 className="display">{it.title}</h3>
        <p>{it.desc}</p>
        <div className="it-cf">
          <span>
            {it.read} · {it.theme}
          </span>
          <b className="display">
            {it.ext ? "Open ↗" : H.all.read.replace(/\s*→$/, "")} {it.ext ? null : <i aria-hidden="true">→</i>}
          </b>
        </div>
      </div>
    </Link>
  );

  return (
    <Shell scope={scope} css={TOPIC_CSS + RES_CSS + CSS} cls="it rs hb">
      {/* HERO */}
      <header className="it-hero" id="top" aria-labelledby="hb-title">
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <nav className="it-crumbs" aria-label="Breadcrumb">
              <Link href="/">{S.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{S.crumbsInsights}</span>
            </nav>
            <p className="gm-eyebrow light">{H.hero.eyebrow}</p>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="hb-title">
                {H.hero.title[0]} <span className="red">{H.hero.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="it-lead">{H.hero.lead}</p>
            <label className="hb-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span className="sr-only">{H.hero.search.label}</span>
              <input
                type="search"
                value={input}
                placeholder={H.hero.search.placeholder}
                autoComplete="off"
                onChange={(e) => {
                  const v = e.target.value;
                  setInput(v);
                  window.clearTimeout(tm.current ?? undefined);
                  tm.current = window.setTimeout(() => {
                    setQ(v);
                    setShown(v.trim() ? 999 : H.all.page);
                    setSwap((s) => s + 1);
                  }, 150);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    allRef.current?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              />
            </label>
          </div>
          <TopicTabs hub />
        </div>
      </header>

      {/* LATEST + EDITOR'S PICKS */}
      <section className="it-sec" aria-labelledby="hb-lead-title">
        <div className="gm-wrap">
          <h2 className="sr-only" id="hb-lead-title">
            Latest and featured
          </h2>
          <div className="hb-lead">
            <Link className="hb-main sl sl-dark" href={latest.href}>
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={automationArticle.image} alt={automationArticle.imageAlt} />
              </div>
              <div className="hb-mb">
                <div className="k">
                  <span className="it-pill red">{H.lead.pill}</span>
                  <span className="it-pill">{latestT.name}</span>
                </div>
                <h2 className="display">{latest.title}</h2>
                <p>{latest.desc}</p>
                <div className="hb-meta">
                  <span>{automationArticle.date.label}</span>
                  <span>{latest.read}</span>
                  <b className="display">
                    {H.lead.cta.replace(/\s*→$/, "")} <i aria-hidden="true">→</i>
                  </b>
                </div>
              </div>
            </Link>
            <div className="hb-picks">
              <p className="display">{H.lead.picksK}</p>
              {picks.map(({ t, a }) => (
                <Link key={a.slug} className="hb-pick" href={articleHref(t, a)}>
                  <div className="ph">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={articleImage(a)?.src ?? t.image} alt="" loading="lazy" />
                  </div>
                  <div>
                    <small className="display">{t.name}</small>
                    <h3 className="display">{a.title}</h3>
                    <span>{a.read}</span>
                  </div>
                </Link>
              ))}
              <div className="hb-pcta">
                <b>{H.lead.notes.title}</b>
                <p>{H.lead.notes.body}</p>
                <Link href={H.lead.notes.href}>{H.lead.notes.label}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE BY TOPIC */}
      <section className="it-sec grey" aria-labelledby="hb-tp-title">
        <div className="gm-wrap">
          <HeadRow id="hb-tp-title" eyebrow={H.topics.eyebrow} title={H.topics.title} aside={<p className="lead">{H.topics.lead}</p>} />
          <div className="hb-tps">
            {insightTopics.map((t, i) => (
              <Link key={t.slug} className="hb-tp" href={`/insights/${t.slug}`}>
                <span className="n">{pad(i)}</span>
                <b>{t.name}</b>
                <span>{t.blurb}</span>
                <em>
                  <strong>{H.topics.explore}</strong>
                  {topicArticles(t).length} {H.topics.count}
                </em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ALL ARTICLES */}
      <section className="it-sec" id="all" ref={allRef} aria-labelledby="hb-all-title">
        <div className="gm-wrap">
          <HeadRow id="hb-all-title" eyebrow={H.all.eyebrow} title={H.all.title} aside={<p className="lead">{H.all.lead}</p>} />
          <div className="hb-bar">
            <div className="it-filter" role="group" aria-label="Filter by topic">
              {[{ slug: "all", name: H.all.allFilter }, ...insightTopics].map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={f === t.slug}
                  onClick={() => {
                    setF(t.slug);
                    setShown(q.trim() ? 999 : H.all.page);
                    setSwap((s) => s + 1);
                  }}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <span className="hb-count" aria-live="polite">
              <b>{match.length}</b> {H.all.count}
            </span>
          </div>
          {match.length ? (
            <div className={`it-grid${swap ? " swap" : ""}`} key={swap}>
              {visible.map(card)}
            </div>
          ) : (
            <p className="it-empty">{H.all.empty}</p>
          )}
          {match.length > shown ? (
            <div className="hb-more">
              <button type="button" onClick={() => setShown((s) => s + H.all.page)}>
                {H.all.more}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      {/* GUIDES & PLAYBOOKS */}
      <section className="it-sec grey" aria-labelledby="hb-rs-title">
        <div className="gm-wrap hb-res">
          <div className="hb-cover" aria-hidden="true">
            <div className="rs-book">
              <small>{H.resources.coverK}</small>
              <b>{H.resources.coverTitle}</b>
              <i />
              <em>{H.resources.coverSite}</em>
            </div>
          </div>
          <div className="hb-rb">
            <p className="gm-eyebrow">{H.resources.eyebrow}</p>
            <h2 id="hb-rs-title" className="display">
              {H.resources.title}
            </h2>
            <p>{H.resources.body}</p>
            <ul>
              {H.resources.list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <div className="hb-rl">
              <Link className="gm-btn red" href={H.resources.primary.href}>
                {H.resources.primary.label}
                <span className="gm-arr" aria-hidden="true">
                  →
                </span>
              </Link>
              <a className="sec" href={H.resources.secondary.href}>
                {H.resources.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ScoreBand />
    </Shell>
  );
}
