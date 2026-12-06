import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import { notFound } from "next/navigation";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import TopicArticleSoon from "@/components/insights/TopicArticleSoon";
import LongArticle from "@/components/insights/LongArticle";
import { automationArticle } from "@/content/resources";
import { insightTopics, topicBySlug, topicArticles, topicShared } from "@/content/insightTopics";

// Article landing pages under each insight topic (28 Nov): /insights/<topic>/<article>. Articles that already have
// a full page elsewhere (the one marked `live`) aren't built here. Any other path is a 404.
// 28 Nov: articles with a full body (from the client's article HTML) render as the long-form article instead.
export const dynamicParams = false;

const isLong = (slug: string, article: string) => slug === automationArticle.topic && article === automationArticle.slug;

export function generateStaticParams() {
  return insightTopics.flatMap((t) => topicArticles(t).filter((a) => !a.live).map((a) => ({ slug: t.slug, article: a.slug })));
}

type Props = { params: Promise<{ slug: string; article: string }> };

const find = (slug: string, article: string) => {
  const t = topicBySlug(slug);
  const a = t ? topicArticles(t).find((x) => x.slug === article && !x.live) : undefined;
  return t && a ? { t, a } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, article } = await params;
  if (isLong(slug, article)) {
    const m = automationArticle.meta;
    return { title: m.title, description: m.description, openGraph: { ...OG, title: m.title, description: m.description, type: "article", images: [automationArticle.image] } };
  }
  const hit = find(slug, article);
  if (!hit) return {};
  const title = `${hit.a.title} | Meriity Insights`;
  return { title, description: hit.a.desc, openGraph: { ...OG, title, description: hit.a.desc, type: "article" } };
}

export default async function TopicArticlePage({ params }: Props) {
  const { slug, article } = await params;
  if (isLong(slug, article)) {
    return (
      <>
        <Nav base="/" />
        <main>
          <LongArticle />
          <Closing copy={{ ...topicShared.contact, source: "Insights: CRM & AI Automation" }} />
        </main>
        <Footer base="/" />
      </>
    );
  }
  const hit = find(slug, article);
  if (!hit) notFound();
  return (
    <>
      <Nav base="/" />
      <main>
        <TopicArticleSoon t={hit.t} a={hit.a} />
        <Closing copy={{ ...topicShared.contact, source: `Insights: ${hit.t.name}` }} />
      </main>
      <Footer base="/" />
    </>
  );
}
