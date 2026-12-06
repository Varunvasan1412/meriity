import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import { GrowthNotesPage } from "@/components/insights/Resources";
import { growthNotes } from "@/content/resources";
import { topicShared } from "@/content/insightTopics";

// Growth Notes (28 Nov), from the client's meriity-insights-growth-notes.html.
export const metadata: Metadata = {
  title: growthNotes.meta.title,
  description: growthNotes.meta.description,
  openGraph: { ...OG, title: growthNotes.meta.title, description: growthNotes.meta.description },
};

export default function GrowthNotes() {
  return (
    <>
      <Nav base="/" />
      <main>
        <GrowthNotesPage />
        <Closing copy={{ ...topicShared.contact, source: "Insights: Growth Notes" }} />
      </main>
      <Footer base="/" />
    </>
  );
}
