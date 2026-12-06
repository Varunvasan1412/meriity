import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import { GuidesPage } from "@/components/insights/Resources";
import { guides } from "@/content/resources";
import { topicShared } from "@/content/insightTopics";

// Guides & Playbooks (28 Nov), from the client's meriity-insights-guides.html.
export const metadata: Metadata = {
  title: guides.meta.title,
  description: guides.meta.description,
  openGraph: { ...OG, title: guides.meta.title, description: guides.meta.description },
};

export default function Guides() {
  return (
    <>
      <Nav base="/" />
      <main>
        <GuidesPage />
        <Closing copy={{ ...topicShared.contact, source: "Insights: Guides & Playbooks" }} />
      </main>
      <Footer base="/" />
    </>
  );
}
