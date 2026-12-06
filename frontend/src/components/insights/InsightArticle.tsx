"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { fmtDate, insightLink, type Insight } from "@/content/insights";
import type { Article, Block } from "@/content/insightArticles";
import { topicShared as S } from "@/content/insightTopics";
import { automationArticle } from "@/content/resources";
import { TOPIC_CSS, HeadRow } from "./InsightTopic";
import { LA_CSS } from "./LongArticle";
import { ScoreBand, bandIn } from "./Resources";

/**
 * Blog post pages (/insights/<slug>/: the three articles carried over from meriity.com). 28 Nov redesign, in the same
 * style as the new long-form article: dark hero (crumbs, pills, headline, summary, byline + share), wide feature
 * photo, sticky "In this article" contents beside the text (it follows your reading), body photos as rounded figures,
 * author note, "More insights" cards and the Growth Score + Growth Notes band. Coral reading-progress bar on top.
 * The previous (Rekolet-style) page is kept in InsightArticleV1.tsx.
 */
const CSS = `
.ia2 .it-h1 { max-width: 1000px; }
.ia2-fig { margin: 36px 0; border-radius: 20px; overflow: hidden; background: #F2F2F3; }
.ia2-fig img { width: 100%; height: auto; display: block; }
.ia2 .la-prose ul { margin: 0 0 22px; padding-left: 22px; }
.ia2 .la-prose li { margin-bottom: 8px; }
.ia2 .la-prose li::marker { color: #EC565D; }
.ia2 .la-prose p b { color: #111; }
.ia2-cards .it-card .ph { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: #F2F2F3; }
.ia2-cards .it-card .ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) { .ia2-cards .it-card:hover .ph img { transform: scale(1.05); } }
`;

const SITE = "https://www.meriity.com";

/** Section ids for the contents list, from the article's headings. */
const sections = (body: Block[]) => body.filter((b): b is Extract<Block, { t: "h" }> => b.t === "h").map((h, i) => ({ id: `s${i + 1}`, label: h.x }));

export default function InsightArticle({ post, article, more }: { post: Insight; article: Article; more: Insight[] }) {
  const scope = useScope();
  const toc = sections(article.body);
  const [on, setOn] = useState(-1);
  const [copied, setCopied] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const prose = useRef<HTMLElement>(null);
  const url = `${SITE}/insights/${post.slug}/`;
  const initial = article.author.trim().charAt(0).toUpperCase();

  // Reading progress + the contents highlight.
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

  useV2Motion(scope, (once) => {
    gsap.from(".it-crumbs, .la-pills .it-pill, .la-dek, .la-by", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2, clearProps: "transform,opacity" });
    gsap.fromTo(".la-img .frame", { clipPath: "inset(6% 4% 6% 4% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.5, ease: EASE, delay: 0.3, clearProps: "clipPath" });
    gsap.from(".la-img img", { scale: 1.12, duration: 1.9, ease: EASE, delay: 0.3 });
    gsap.from(".la-toc", { y: 24, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".la-wrap", "top 80%") });
    gsap.utils.toArray<HTMLElement>(".ia2-fig").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(10% 0% 10% 0% round 20px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 20px)", opacity: 1, duration: 1.3, ease: EASE, clearProps: "clipPath,opacity", scrollTrigger: once(el, "top 88%") });
      gsap.from(el.querySelector("img"), { scale: 1.12, duration: 1.8, ease: EASE, scrollTrigger: once(el, "top 88%") });
    });
    gsap.utils.toArray<HTMLElement>(".la-prose h2").forEach((el) =>
      gsap.from(el, { y: 24, opacity: 0, duration: 0.9, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(el, "top 90%") }),
    );
    gsap.from(".la-author", { y: 30, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".la-author", "top 90%") });
    gsap.from(".ia2-cards .it-card", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(".ia2-cards", "top 85%") });
    bandIn(once);
  });

  let h = 0;
  return (
    <Shell scope={scope} css={TOPIC_CSS + LA_CSS + CSS} cls="it la ia2">
      <div className="la-progress" ref={bar} aria-hidden="true" />
      <header className="it-hero la-hero" id="top" aria-labelledby="ia2-title">
        {/* <div className="gm-wrap">  (single column before 1 Dec) */}
        <div className="gm-wrap la-hero-grid">
          <div className="it-hero-copy">
            <nav className="it-crumbs" aria-label="Breadcrumb">
              <Link href="/">{S.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights">{S.crumbsInsights}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <div className="la-pills">
              <span className="it-pill red">{post.kind}</span>
              <span className="it-pill">{post.category}</span>
            </div>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="ia2-title">{post.title}</span>
            </BlurReveal>
            <p className="la-dek">{post.excerpt}</p>
            <div className="la-by">
              <span className="la-who">
                <span className="la-av" aria-hidden="true">
                  {initial}
                </span>
                <span>
                  <b>{article.author}</b>
                  Meriity
                </span>
              </span>
              <span>
                <time dateTime={post.date}>{fmtDate(post.date)}</time>
              </span>
              {post.readTime ? <span>{post.readTime}</span> : null}
              <span className="la-share">
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener noreferrer">
                  Share on LinkedIn ↗
                </a>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true), () => undefined)}
                >
                  {copied ? "Link copied" : "Copy link"}
                </button>
              </span>
            </div>
          </div>
          {/* Laptops and up: the article photo beside the headline (the wide one under the hero shows on phones). */}
          <figure className="la-hero-img" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt="" fetchPriority="high" />
          </figure>
        </div>
      </header>

      <div className="la-img">
        <div className="gm-wrap">
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.imageAlt} fetchPriority="high" />
          </div>
        </div>
      </div>

      <div className="gm-wrap la-wrap">
        <aside className="la-toc" aria-label="In this article">
          <p>In this article</p>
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
            <b>Want this applied to your business?</b>
            <span>Book a Growth Call and see how we&apos;d approach it.</span>
            <a href="#contact">Book a Growth Call →</a>
          </div>
        </aside>

        <article className="la-prose" ref={prose}>
          {article.body.map((b, i) => {
            if (b.t === "h") {
              h += 1;
              return (
                <h2 key={i} id={`s${h}`}>
                  {b.x}
                </h2>
              );
            }
            if (b.t === "ul")
              return (
                <ul key={i}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              );
            if (b.t === "img")
              return (
                <figure key={i} className="ia2-fig">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.src} alt={b.alt} loading="lazy" />
                </figure>
              );
            return (
              <p key={i}>
                {b.b ? <b>{b.b} </b> : null}
                {b.x}
              </p>
            );
          })}
          <div className="la-author">
            <span className="la-av" aria-hidden="true">
              {initial}
            </span>
            <div>
              <b>{article.author}</b>
              <p>{automationArticle.bio}</p>
            </div>
          </div>
        </article>
      </div>

      {more.length ? (
        <section className="it-sec grey" aria-labelledby="ia2-more-title">
          <div className="gm-wrap">
            <HeadRow
              mono
              id="ia2-more-title"
              eyebrow="Keep reading"
              title={["More insights."]}
              aside={
                <Link className="it-all display" href={S.allInsights.href}>
                  {S.allInsights.label}
                </Link>
              }
            />
            <div className="it-grid ia2-cards">
              {more.map((m) => {
                const href = insightLink(m);
                const ext = !m.slug;
                return (
                  <Link key={m.title} href={href} className="it-card sl" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <div className="ph">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.image} alt={m.imageAlt} loading="lazy" />
                    </div>
                    <div className="it-cb">
                      <span className="it-pill">{m.category}</span>
                      <h3 className="display">{m.title}</h3>
                      <p>{m.excerpt}</p>
                      <div className="it-cf">
                        <span>{m.readTime ?? fmtDate(m.date)}</span>
                        <b className="display">
                          {ext ? "Open ↗" : "Read"} {ext ? null : <i aria-hidden="true">→</i>}
                        </b>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <ScoreBand />
    </Shell>
  );
}
