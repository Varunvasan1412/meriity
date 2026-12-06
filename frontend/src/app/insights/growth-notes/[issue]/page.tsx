import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import { notFound } from "next/navigation";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import { NotesIssuePage } from "@/components/insights/Resources";
import { growthNotes, notesIssue } from "@/content/resources";
import { topicShared } from "@/content/insightTopics";

// One page per Growth Notes issue linked from /insights/growth-notes ("Recent issues"). Any other path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return growthNotes.issues.items.map((i) => ({ issue: i.slug }));
}

type Props = { params: Promise<{ issue: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { issue } = await params;
  const i = notesIssue(issue);
  if (!i) return {};
  const title = `${i.title} | Growth Notes | Meriity`;
  return { title, description: i.desc, openGraph: { ...OG, title, description: i.desc, type: "article" } };
}

export default async function NotesIssue({ params }: Props) {
  const { issue } = await params;
  const i = notesIssue(issue);
  if (!i) notFound();
  return (
    <>
      <Nav base="/" />
      <main>
        <NotesIssuePage issue={i} />
        <Closing copy={{ ...topicShared.contact, source: "Insights: Growth Notes" }} />
      </main>
      <Footer base="/" />
    </>
  );
}
