import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import { notFound } from "next/navigation";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
// import WorkWith from "@/components/about/WorkWith";
import Closing from "@/components/sections/Closing";
import InsightArticle from "@/components/insights/InsightArticle";
import InsightTopicPage from "@/components/insights/InsightTopic";
import { insights } from "@/content/insights";
import { articles } from "@/content/insightArticles";
import { insightTopics, topicBySlug, topicShared } from "@/content/insightTopics";

// Static export: one page per blog post that has a body, plus (28 Nov) one hub per insight topic
// (/insights/growth-strategy, /ai-search-seo, /brand-positioning, /crm-automation, /industry). Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  // return insights.filter((p) => p.slug && articles[p.slug]).map((p) => ({ slug: p.slug! })); // before the topic hubs
  const posts = insights.filter((p) => p.slug && articles[p.slug]).map((p) => ({ slug: p.slug! }));
  return [...posts, ...insightTopics.map((t) => ({ slug: t.slug }))];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = topicBySlug(slug);
  if (topic) return { title: topic.meta.title, description: topic.meta.description, openGraph: { ...OG, title: topic.meta.title, description: topic.meta.description, images: [topic.image] } };
  const post = insights.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Meriity Insights`,
    description: post.excerpt,
    openGraph: { ...OG, title: post.title, description: post.excerpt, images: [post.image], type: "article" },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;

  // Topic hub.
  const topic = topicBySlug(slug);
  if (topic) {
    return (
      <>
        <Nav base="/" />
        <main>
          <InsightTopicPage t={topic} />
          <Closing copy={{ ...topicShared.contact, source: `Insights: ${topic.name}` }} />
        </main>
        <Footer base="/" />
      </>
    );
  }

  const post = insights.find((p) => p.slug === slug);
  const article = articles[slug];
  if (!post || !article) notFound();

  // Up to three other posts for the "More insights" row, newest first.
  const more = insights.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Nav base="/" />
      <main>
        <InsightArticle post={post} article={article} more={more} />
        {/* Same closing panel as the Insights index and the About page (Rekolet ends with "Let's Work"). */}
        {/* <WorkWith />  (28 Nov: the redesigned article ends with the insights pages' Book a Growth Call panel) */}
        <Closing copy={{ ...topicShared.contact, source: `Insights: ${post.title}` }} />
      </main>
      <Footer base="/" />
    </>
  );
}
