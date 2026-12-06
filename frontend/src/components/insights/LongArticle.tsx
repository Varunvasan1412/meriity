"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { topicShared as S, topicBySlug, topicArticles } from "@/content/insightTopics";
import { automationArticle } from "@/content/resources";
import { TOPIC_CSS, HeadRow, ArticleCard, heroIn } from "./InsightTopic";
import { ScoreBand, bandIn } from "./Resources";

type A = typeof automationArticle;

/**
 * Long-form article (28 Nov), from the client's meriity-insights-article-marketing-automation.html, same layout,
 * alignment and spacing: dark hero (crumbs, pills, headline, dek, byline + share), wide feature image, sticky
 * "In this article" contents beside the text (highlights the section you're in), "Try this" boxes, a pull quote, key
 * takeaways, Growth Score prompt and author note; then "Keep reading" cards and the Growth Score + Growth Notes band.
 * A thin coral bar along the top shows reading progress.
 */
const CSS = `
.la-hero.it-hero { padding-bottom: 48px; }
.la .it-h1 { max-width: 1080px; font-size: clamp(36px, 4.8vw, 68px); line-height: 1.02; }
.la-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.la-pills .it-pill:not(.red) { background: rgba(255,255,255,.1); color: #FF8A8E; }
.la-dek { margin: 24px 0 0; max-width: 820px; font-size: 19px; line-height: 1.5; color: #C9C6D1; }
.la-by { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 32px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,.14); font-size: 15px; color: #B9B6C2; }
.la-av { flex: none; display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; background: #D03C44; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; color: #fff; }
.la-who { display: flex; align-items: center; gap: 12px; }
.la-who b { display: block; color: #fff; }
.la-share { display: flex; flex-wrap: wrap; gap: 8px; }
.la-share a, .la-share button { display: inline-flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.24); background: none; color: #fff;
  font: inherit; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; transition: border-color .3s; }
.la-share a:hover, .la-share button:hover { border-color: #fff; }
@media (min-width: 761px) { .la-dek { font-size: 22px; } .la-share { margin-left: auto; } }
/* @media (min-width: 1001px) { .la-hero.it-hero { padding-bottom: 56px; } .la-hero .it-hero-copy { justify-content: flex-end; } }
   Before 1 Dec the article hero filled the screen with the headline pinned to its foot, leaving a tall empty band at the top.
   Testers asked for less space above: article heroes now size to their content, starting just under the header. */
.la-hero.it-hero { padding-top: 104px; }
/* 1 Dec, second pass (testers: "the hero text has gone to the bottom of the screen"): on laptops and desktops the hero
   is now two columns, the headline, dek and byline on the left and the article's photo on the right, both centred in
   the screen. The hero still fills the first view, but the text sits in the middle of it, not at its foot.
   Phones keep the photo under the hero, as before. */
.la-hero-img { display: none; }
@media (min-width: 1001px) {
  .la-hero.it-hero { padding-top: 112px; padding-bottom: 56px; }
  .la-hero > .la-hero-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); gap: 56px; align-items: center; }
  .la-hero .it-hero-copy { justify-content: center; }
  .la .la-hero .it-h1 { font-size: clamp(36px, 3.7vw, 60px); }
  .la-hero .la-dek { font-size: 19px; }
  .la-hero-img { display: block; position: relative; margin: 0; aspect-ratio: 4 / 5; max-height: calc(100vh - 220px); max-height: calc(100svh - 220px); width: 100%;
    border-radius: 28px; overflow: hidden; background: #17171B; box-shadow: 0 60px 100px -50px rgba(0,0,0,.85); animation: la-img-in 1.4s cubic-bezier(.16,1,.3,1) .3s both; }
  .la-hero-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .la-img { display: none; }
}
@keyframes la-img-in { from { opacity: 0; transform: translateY(30px) scale(.97); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .la-hero-img { animation: none; } }
@media (min-width: 1001px) and (max-height: 820px) { .la .it-h1 { font-size: clamp(36px, 4.2vw, 56px); } .la-dek { margin-top: 16px; font-size: 19px; } .la-by { margin-top: 22px; padding-top: 18px; } .la-hero.it-hero { padding-top: 120px; padding-bottom: 36px; } }

/* feature image: overlaps the hero's foot, as in the HTML */
.la-img { position: relative; margin-top: 0; }
.la-img::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 50%; background: #0E0E10; }
.la-img .frame { position: relative; aspect-ratio: 16 / 10; border-radius: 20px; overflow: hidden; background: #17171B; }
.la-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
@media (min-width: 761px) { .la-img .frame { aspect-ratio: 21 / 9; border-radius: 28px; } }

/* body + contents */
.la-wrap { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; justify-content: center; padding-top: 48px; padding-bottom: 72px; }
.la-toc { display: none; }
@media (min-width: 761px) { .la-wrap { padding-top: 72px; padding-bottom: 96px; } }
@media (min-width: 1101px) {
  .la-wrap { grid-template-columns: 260px minmax(0, 760px); gap: 72px; }
  .la-toc { display: block; position: sticky; top: 110px; align-self: start; }
}
.la-toc p { margin: 0 0 12px; font-size: 13px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #C4323A; }
.la-toc ol { list-style: none; margin: 0; padding: 0; border-left: 2px solid #E4E2E8; }
.la-toc ol a { display: block; padding: 8px 0 8px 16px; margin-left: -2px; border-left: 2px solid transparent; font-size: 15px; line-height: 1.4; color: #5A5664; text-decoration: none;
  transition: color .3s, border-color .3s; }
.la-toc ol a:hover { color: #111; }
.la-toc ol a.on { color: #111; font-weight: 700; border-left-color: #EC565D; }
.la-tcta { margin-top: 28px; padding: 20px; border-radius: 18px; background: #F2F2F3; }
.la-tcta b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 17px; }
.la-tcta span { display: block; margin: 6px 0 12px; font-size: 14px; color: #5A5664; }
.la-tcta a { font-weight: 800; color: #C4323A; text-decoration: none; }

.la-prose { font-size: 17px; line-height: 1.75; color: #2B2833; }
.la-prose > p:first-child { font-size: 19px; line-height: 1.6; color: #111; }
.la-prose h2 { margin: 56px 0 14px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 27px; line-height: 1.12; font-weight: 900; letter-spacing: -1px; color: #111; scroll-margin-top: 110px; }
.la-prose h2 .no { display: block; margin-bottom: 6px; font-size: 14px; letter-spacing: 1.6px; text-transform: uppercase; color: #C4323A; }
.la-prose p { margin: 0 0 20px; }
.la-try { margin: 26px 0 8px; padding: 22px 24px; border-radius: 16px; background: #F2F2F3; border-left: 4px solid #EC565D; }
.la-try b { display: block; margin-bottom: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 13px; letter-spacing: 1.4px; text-transform: uppercase; color: #C4323A; }
.la-try p { margin: 0; font-size: 17px; line-height: 1.6; }
.la-pull { margin: 44px 0; padding: 0 0 0 28px; border-left: 4px solid #EC565D; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 23px; line-height: 1.3; font-weight: 800;
  letter-spacing: -.6px; color: #111; }
.la-take { margin: 52px 0 0; padding: 32px; border-radius: 22px; background: #14305E; color: #fff; }
.la-prose .la-take h2 { margin: 0 0 14px; color: #fff; font-size: 26px; }
.la-take ul { margin: 0; padding-left: 20px; }
.la-take li { margin-bottom: 8px; font-size: 17px; line-height: 1.6; color: #E4E8F2; }
.la-cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; margin: 44px 0 0; padding: 26px 28px; border-radius: 20px; border: 1px solid #E4E2E8; }
.la-cta p { margin: 0; font-size: 17px; color: #5A5664; }
.la-cta b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; color: #111; }
.la-author { display: flex; gap: 18px; align-items: flex-start; margin-top: 44px; padding-top: 28px; border-top: 1px solid #E4E2E8; }
.la-author .la-av { width: 56px; height: 56px; background: #111; }
.la-author b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; }
.la-author p { margin: 4px 0 0; font-size: 15px; line-height: 1.55; color: #5A5664; }
@media (min-width: 761px) { .la-prose { font-size: 19px; } .la-prose > p:first-child { font-size: 22px; } .la-prose h2 { font-size: 34px; } .la-pull { font-size: 30px; } }
.la-progress { position: fixed; left: 0; top: 0; z-index: 150; height: 3px; width: 100%; background: #EC565D; transform: scaleX(0); transform-origin: left; pointer-events: none; }
`;

export const LA_CSS = CSS;

export default function LongArticle({ a = automationArticle }: { a?: A }) {
  const scope = useScope();
  const topic = topicBySlug(a.topic)!;
  const all = topicArticles(topic);
  const related = a.related.slugs.map((s) => all.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  const toc = [...a.ways.map((w, i) => ({ id: w.id, label: `${i + 1}. ${w.title}` })), { id: a.start.id, label: a.start.title }];
  const [on, setOn] = useState(-1);
  const [copied, setCopied] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const prose = useRef<HTMLElement>(null);

  // Reading progress + the contents highlight (same rules as the HTML's script).
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const art = prose.current;
      if (!art) return;
      const r = art.getBoundingClientRect();
      const h = window.innerHeight;
      const p = Math.min(1, Math.max(0, (h * 0.2 - r.top) / (r.height - h * 0.6)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      let cur = 0;
      toc.forEach((t, i) => {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < 160) cur = i;
      });
      setOn(r.top < 160 ? cur : -1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copy = () => {
    const done = () => setCopied(true);
    if (navigator.clipboard) navigator.clipboard.writeText(a.url).then(done, () => undefined);
  };

  useV2Motion(scope, (once) => {
    heroIn();
    gsap.from(".la-pills .it-pill", { y: 14, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, delay: 0.2, clearProps: "transform,opacity" });
    gsap.from(".la-dek, .la-by", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, delay: 0.45, clearProps: "transform,opacity" });
    // Feature image: opens from the middle, the photo settles.
    gsap.fromTo(".la-img .frame", { clipPath: "inset(6% 4% 6% 4% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.5, ease: EASE, delay: 0.3, clearProps: "clipPath" });
    gsap.from(".la-img img", { scale: 1.12, duration: 1.9, ease: EASE, delay: 0.3 });
    gsap.from(".la-toc", { y: 24, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".la-wrap", "top 80%") });
    gsap.utils.toArray<HTMLElement>(".la-try, .la-take, .la-cta, .la-author").forEach((el) =>
      gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(el, "top 88%") }),
    );
    gsap.utils.toArray<HTMLElement>(".la-pull").forEach((el) =>
      gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: once(el, "top 85%") }),
    );
    gsap.from(".it-grid .it-card", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(".it-grid", "top 85%") });
    bandIn(once);
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + CSS} cls="it la">
      <div className="la-progress" ref={bar} aria-hidden="true" />
      <header className="it-hero la-hero" id="top" aria-labelledby="la-title">
        {/* <div className="gm-wrap">  (single column before 1 Dec) */}
        <div className="gm-wrap la-hero-grid">
          <div className="it-hero-copy">
            <nav className="it-crumbs" aria-label="Breadcrumb">
              <Link href="/">{S.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights">{S.crumbsInsights}</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/insights/${topic.slug}`}>{topic.name}</Link>
            </nav>
            <div className="la-pills">
              <span className="it-pill red">{a.pills[0]}</span>
              <span className="it-pill">{a.pills[1]}</span>
            </div>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="la-title">{a.title}</span>
            </BlurReveal>
            <p className="la-dek">{a.dek}</p>
            <div className="la-by">
              <span className="la-who">
                <span className="la-av" aria-hidden="true">
                  {a.author.initial}
                </span>
                <span>
                  <b>{a.author.name}</b>
                  {a.author.role}
                </span>
              </span>
              <span>
                <time dateTime={a.date.iso}>{a.date.label}</time>
              </span>
              <span>{a.read}</span>
              <span className="la-share">
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${a.url}`} target="_blank" rel="noopener noreferrer">
                  {a.share.linkedin}
                </a>
                <button type="button" onClick={copy}>
                  {copied ? a.share.copied : a.share.copy}
                </button>
              </span>
            </div>
          </div>
          {/* Laptops and up: the article photo beside the headline (the wide one under the hero shows on phones). */}
          <figure className="la-hero-img" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.image} alt="" fetchPriority="high" />
          </figure>
        </div>
      </header>

      <div className="la-img">
        <div className="gm-wrap">
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.image} alt={a.imageAlt} fetchPriority="high" />
          </div>
        </div>
      </div>

      <div className="gm-wrap la-wrap">
        <aside className="la-toc" aria-label={a.tocK}>
          <p>{a.tocK}</p>
          <ol>
            {toc.map((t, i) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className={i === on ? "on" : undefined}>
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="la-tcta">
            <b>{a.tocCta.title}</b>
            <span>{a.tocCta.body}</span>
            <Link href={a.tocCta.href}>{a.tocCta.label}</Link>
          </div>
        </aside>

        <article className="la-prose" ref={prose}>
          {a.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {a.ways.map((w) => (
            <div key={w.id}>
              <h2 id={w.id}>
                <span className="no">{w.no}</span>
                {w.title}
              </h2>
              {w.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <div className="la-try">
                <b>{a.tryK}</b>
                <p>{w.tryThis}</p>
              </div>
              {"pull" in w && w.pull ? <blockquote className="la-pull">{w.pull}</blockquote> : null}
            </div>
          ))}
          <h2 id={a.start.id}>{a.start.title}</h2>
          {a.start.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="la-take">
            <h2>{a.takeaways.title}</h2>
            <ul>
              {a.takeaways.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="la-cta">
            <div>
              <b>{a.cta.title}</b>
              <p>{a.cta.body}</p>
            </div>
            <a className="gm-btn red" href={a.cta.href}>
              {a.cta.label}
              <span className="gm-arr" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="la-author">
            <span className="la-av" aria-hidden="true">
              {a.author.initial}
            </span>
            <div>
              <b>{a.author.name}</b>
              <p>{a.bio}</p>
            </div>
          </div>
        </article>
      </div>

      <section className="it-sec grey" aria-labelledby="la-rel-title">
        <div className="gm-wrap">
          <HeadRow
            mono
            id="la-rel-title"
            eyebrow={a.related.eyebrow}
            title={[a.related.title]}
            aside={
              <Link className="it-all display" href={a.related.all.href}>
                {a.related.all.label}
              </Link>
            }
          />
          <div className="it-grid">
            {related.map((r, i) => (
              <ArticleCard key={r.slug} t={topic} a={r} n={all.indexOf(r)} i={i} />
            ))}
          </div>
        </div>
      </section>

      <ScoreBand />
    </Shell>
  );
}
