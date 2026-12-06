"use client";
import { useRef } from "react";
import { fmtDate, insightLink, type Insight } from "@/content/insights";
import type { Article } from "@/content/insightArticles";
import { gsap, ScrollTrigger, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";

/**
 * LEGACY (v1, replaced 28 Nov by InsightArticle.tsx in the long-form article style). Kept for reference; not imported.
 *
 * Inner Insights page, modelled on the Rekolet blog single page: a large left-aligned title,
 * an "Author / date" row, a full-width rounded hero photo, then a narrower reading column
 * (888 of 1114px) with a large standfirst, large section headings, body copy, bullet lists and
 * full-width figures. Ends with a "More insights" row before the Work with Meriity panel.
 * Motion: title resolves from blur, the hero photo opens upward, and each block rises in on scroll.
 * Styles live here so they apply even if the global CSS pipeline is stale.
 */
const CSS = `
.ia { background: #fff; padding: 120px 0 88px; color: #101010; }
.ia-wrap { max-width: 1146px; margin: 0 auto; padding: 0 16px; }
.ia-back { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; color: #101010; text-decoration: none; }
.ia-back svg { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ia-back:hover svg { transform: translateX(-4px); }
.ia-tag { margin-left: 14px; padding: 6px 12px; border-radius: 999px; background: #F3F3F3; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.ia .ia-title { margin: 28px 0 0; max-width: 820px; font-size: clamp(2.25rem, 4.45vw, 4rem); line-height: .98; letter-spacing: -0.02em; font-weight: 800; color: #101010; }
.ia-meta { margin: 40px 0 0; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; font-size: 16px; font-weight: 500; line-height: 1.3; color: #7D7D7D; }
.ia-meta b { font-weight: 500; color: #101010; }
.ia-hero { margin: 20px 0 0; overflow: hidden; border-radius: 12px; aspect-ratio: 4 / 3; background: #E4E2E8; }
.ia-hero img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ia-body { margin: 48px auto 0; }
.ia-body > * { max-width: 888px; margin-left: auto; margin-right: auto; }
.ia-lead { margin-top: 0; margin-bottom: 0; font-size: clamp(1.375rem, 2.1vw, 1.875rem); line-height: 1.15; letter-spacing: -0.02em; font-weight: 600; color: #101010; }
.ia-body h2 { margin-top: 56px; margin-bottom: 0; font-size: clamp(1.375rem, 2.1vw, 1.875rem); line-height: 1.12; letter-spacing: -0.02em; font-weight: 600; color: #101010; }
.ia-body p.ia-p { margin-top: 18px; margin-bottom: 0; font-size: 17px; line-height: 1.6; color: #3E3B45; }
.ia-body h2 + p.ia-p, .ia-lead + p.ia-p { margin-top: 20px; }
.ia-body p.ia-p b { font-weight: 700; color: #101010; }
.ia-body ul.ia-ul { margin-top: 18px; margin-bottom: 0; padding-left: 22px; list-style: disc; font-size: 17px; line-height: 1.6; color: #3E3B45; }
.ia-body ul.ia-ul li + li { margin-top: 8px; }
.ia-body ul.ia-ul li::marker { color: #FB4B51; }
.ia-body figure.ia-fig { max-width: none; margin-top: 40px; margin-bottom: 40px; overflow: hidden; border-radius: 12px; background: #F3F3F3; }
.ia-body figure.ia-fig img { width: 100%; height: auto; display: block; }
.ia-body > :first-child { margin-top: 0; }
.ia-source { margin-top: 56px !important; padding-top: 24px; border-top: 1px solid #E4E2E8; font-size: 15px; color: #7D7D7D; }
.ia-source a { color: #101010; font-weight: 600; }
.ia-more { margin-top: 88px; }
.ia-more-h { display: flex; align-items: end; justify-content: space-between; gap: 16px; }
.ia-more-h h2 { margin: 0; font-size: clamp(2rem, 4vw, 3.5rem); line-height: .95; letter-spacing: -0.02em; font-weight: 800; text-transform: uppercase; }
.ia-more-h a { font-size: 15px; font-weight: 600; color: #101010; white-space: nowrap; }
.ia-grid { margin: 32px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ia-card { height: 100%; display: flex; flex-direction: column; background: #F3F3F3; border-radius: 16px; padding: 20px; color: #101010; text-decoration: none; transition: background-color .4s; }
.ia-card:hover { background: #ECECEE; }
.ia-card-media { overflow: hidden; border-radius: 12px; aspect-ratio: 377 / 269; background: #E4E2E8; }
.ia-card-media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 1.1s cubic-bezier(.16,1,.3,1); }
.ia-card:hover .ia-card-media img { transform: scale(1.05); }
.ia-card .ia-card-meta { margin: 16px 0 0; font-size: 15px; font-weight: 500; color: #7D7D7D; }
.ia-card .ia-card-meta b { font-weight: 500; color: #101010; }
.ia-card h3 { margin: 10px 0 0; font-size: clamp(1.25rem, 1.7vw, 1.5rem); line-height: 1.15; font-weight: 600; letter-spacing: -0.02em; }
@media (min-width: 640px) { .ia-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } }
@media (min-width: 761px) {
  .ia { padding: 176px 0 120px; }
  .ia-meta { margin-top: 70px; }
  .ia-hero { aspect-ratio: 1114 / 760; }
  .ia-body { margin-top: 72px; }
  .ia-body h2 { margin-top: 64px; }
  .ia-body figure.ia-fig { margin-top: 48px; margin-bottom: 48px; }
  .ia-card { padding: 24px; }
  .ia-more { margin-top: 120px; }
}
@media (min-width: 1024px) { .ia-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
/* 14-inch laptops: keep the title, meta and the top of the photo in the first view. */
@media (min-width: 1024px) and (max-height: 860px) {
  .ia { padding-top: 136px; }
  .ia .ia-title { margin-top: 20px; font-size: clamp(2.25rem, 3.9vw, 3.5rem); }
  .ia-meta { margin-top: 44px; }
}
`;

const ArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13 8H3m4-4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Props = { post: Insight; article: Article; more: Insight[] };

export default function InsightArticle({ post, article, more }: Props) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        // First view: back link and meta rise, the hero photo opens from the bottom up.
        gsap.from(".ia-top", { y: 16, autoAlpha: 0, duration: 1, ease: EASE });
        gsap.from(".ia-meta", { y: 20, autoAlpha: 0, duration: 1, ease: EASE, delay: 0.35 });
        gsap.fromTo(
          ".ia-hero",
          { clipPath: "inset(18% 0% 0% 0% round 12px)" },
          { clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1.4, ease: EASE, delay: 0.3 },
        );
        gsap.from(".ia-hero img", { scale: 1.12, duration: 1.8, ease: EASE, delay: 0.3 });

        // Reading column and the "More insights" cards rise in as they reach the viewport.
        gsap.set(".ia-rise", { y: 36, autoAlpha: 0 });
        ScrollTrigger.batch(".ia-rise", {
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, ease: EASE, stagger: 0.08, overwrite: true }),
        });
      });
      return () => mm.revert();
    },
    { scope },
  );

  return (
    <article ref={scope} className="ia" aria-labelledby="ia-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ia-wrap">
        <header>
          <div className="ia-top">
            <a className="ia-back" href="/insights/">
              <ArrowLeft /> All insights
            </a>
            <span className="ia-tag">{post.category}</span>
          </div>
          <BlurReveal as="h1" className="ia-title display" immediate>
            <span id="ia-title">{post.title}</span>
          </BlurReveal>
          <p className="ia-meta">
            <span>
              <b>Author:</b> {article.author}
            </span>
            <span>
              {fmtDate(post.date)}
              {post.readTime ? ` · ${post.readTime}` : ""}
            </span>
          </p>
          <div className="ia-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.imageAlt} fetchPriority="high" />
          </div>
        </header>

        <div className="ia-body">
          {/* Standfirst: the post's own summary from meriity.com, in the large Rekolet lead style. */}
          <p className="ia-lead ia-rise">{post.excerpt}</p>
          {article.body.map((b, i) => {
            switch (b.t) {
              case "h":
                return (
                  <h2 key={i} className="display ia-rise">
                    {b.x}
                  </h2>
                );
              case "ul":
                return (
                  <ul key={i} className="ia-ul ia-rise">
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              case "img":
                return (
                  <figure key={i} className="ia-fig ia-rise">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.src} alt={b.alt} loading="lazy" />
                  </figure>
                );
              default:
                return (
                  <p key={i} className="ia-p ia-rise">
                    {b.b ? <b>{b.b} </b> : null}
                    {b.x}
                  </p>
                );
            }
          })}
          <p className="ia-source">
            First published on{" "}
            <a href={post.href} target="_blank" rel="noopener noreferrer">
              meriity.com
            </a>
            .
          </p>
        </div>

        {more.length ? (
          <section className="ia-more" aria-labelledby="ia-more-title">
            <div className="ia-more-h">
              <h2 id="ia-more-title" className="display">
                More insights
              </h2>
              <a href="/insights/">View all</a>
            </div>
            <ul className="ia-grid">
              {more.map((p) => (
                <li key={p.href} className="ia-rise">
                  <a
                    className="ia-card"
                    href={insightLink(p)}
                    {...(p.slug ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <div className="ia-card-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.image} alt={p.imageAlt} loading="lazy" />
                    </div>
                    <p className="ia-card-meta">
                      Published <b>{fmtDate(p.date)}</b>
                    </p>
                    <h3 className="display">{p.title}</h3>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
