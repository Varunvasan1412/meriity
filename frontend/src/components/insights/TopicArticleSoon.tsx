"use client";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { topicShared as S, topicArticles, type InsightTopic, type TopicArticle } from "@/content/insightTopics";
import { TOPIC_CSS, Newsletter, TopicTabs, HeadRow, ArticleCard, heroIn } from "./InsightTopic";

/**
 * Article landing page (/insights/<topic>/<article>). The topic pages link to these URLs (as in the client's HTML),
 * but the article bodies aren't written yet, so each link opens this page: title, summary, theme and read time from
 * the HTML, marked "Coming soon", with Growth Notes, a way back to the topic and three more articles from it.
 * v2, 28 Nov: laid out with the topic page's HTML pattern (same hero, navy band and card grid). The first version's
 * two-column hero with cover art and grey duo band is retired; its CSS is kept below for reference.
 */
const CSS = `
.ia-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
.ia-pills .it-pill { background: rgba(255,255,255,.1); color: #FF8A8E; }
.ia-pills .it-pill.red { background: #D03C44; color: #fff; }
.ia .it-h1 { max-width: 1100px; font-size: clamp(38px, 4.6vw, 66px); line-height: 1.02; }
.ia-soon { display: inline-flex; align-items: center; gap: 8px; color: #FF8A8E; font-weight: 700; }
.ia-soon::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #EC565D; animation: ia-blink 1.6s ease-in-out infinite; }
@keyframes ia-blink { 50% { opacity: .25; } }
.ia-back .gm-btn { align-self: flex-start; }
`;
/* v1 hero/duo CSS (retired 28 Nov):
.ia-hero { position: relative; overflow: hidden; color: #fff; padding: 120px 0 0; background: radial-gradient(80% 70% at 92% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; }
.ia-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; padding-bottom: 56px; }
.ia-art { border-radius: 26px; overflow: hidden; box-shadow: 0 60px 100px -50px rgba(0,0,0,.85); }
.ia-back { display: flex; flex-direction: column; gap: 14px; padding: 34px 30px; border-radius: 28px; background: #0E0E10; color: #fff; }
@media (min-width: 1001px) { .ia-grid { grid-template-columns: minmax(0, 1.25fr) minmax(0, .75fr); gap: 64px; padding-bottom: 72px; } }
*/

export default function TopicArticleSoon({ t, a }: { t: InsightTopic; a: TopicArticle }) {
  const scope = useScope();
  const all = topicArticles(t);
  const more = all.filter((x) => x.slug !== a.slug).slice(0, 3);

  useV2Motion(scope, (once) => {
    heroIn();
    gsap.from(".ia-pills .it-pill", { y: 14, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.08, delay: 0.25, clearProps: "transform,opacity" });
    gsap.from(".it-ibc", { y: 44, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.15, clearProps: "transform,opacity", scrollTrigger: once(".it-ib") });
    gsap.from(".it-grid .it-card", { y: 44, opacity: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: "transform,opacity", scrollTrigger: once(".it-grid", "top 85%") });
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + CSS} cls="it ia">
      <header className="it-hero" id="top" aria-labelledby="ia-title">
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <nav className="it-crumbs" aria-label="Breadcrumb">
              <Link href="/">{S.crumbsHome}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/insights">{S.crumbsInsights}</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/insights/${t.slug}`}>{t.name}</Link>
            </nav>
            <div className="ia-pills">
              <span className="it-pill red">{t.name}</span>
              <span className="it-pill">{a.theme}</span>
            </div>
            <BlurReveal as="h1" className="it-h1 display" immediate>
              <span id="ia-title">{a.title}</span>
            </BlurReveal>
            <p className="it-lead">{a.desc}</p>
            <p className="it-meta">
              <span>{a.read} · Meriity Insights</span>
              <span className="ia-soon">{S.soon.badge}</span>
            </p>
          </div>
          <TopicTabs current={t.slug} />
        </div>
      </header>

      <section className="it-band" aria-label="Get this article">
        <div className="gm-wrap it-ib">
          <div className="it-ibc it-svc ia-back sl sl-dark">
            <p className="k">{t.eyebrow}</p>
            <h2 className="display">{t.name}</h2>
            <p>{S.soon.body}</p>
            <div className="it-links">
              <Link className="gm-btn red" href={`/insights/${t.slug}`}>
                {S.soon.back} {t.name}
                <span className="gm-arr" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
          <Newsletter id="article-newsletter" />
        </div>
      </section>

      <section className="it-sec" aria-labelledby="ia-more-title">
        <div className="gm-wrap">
          <HeadRow
            mono
            id="ia-more-title"
            eyebrow={S.soon.more}
            title={[`${t.name}.`]}
          />
          <div className="it-grid">
            {more.map((m, i) => (
              <ArticleCard key={m.slug} t={t} a={m} n={all.indexOf(m)} i={i} />
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
