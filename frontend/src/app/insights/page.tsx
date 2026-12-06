import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import InsightsHub from "@/components/insights/InsightsHub";
import { insightsHub } from "@/content/insightsHub";
import { topicShared } from "@/content/insightTopics";
// Before the 28 Nov hub (client's meriity-allinsights.html):
// import InsightsIndex from "@/components/insights/InsightsIndex";
// import WorkWith from "@/components/about/WorkWith";

// export const metadata: Metadata = {
//   title: "Insights | Meriity · Melbourne growth partner",
//   description:
//     "News, articles and e-books from Meriity on SEO, marketing automation and e-commerce growth for trust-led businesses.",
// };
export const metadata: Metadata = {
  title: insightsHub.meta.title,
  description: insightsHub.meta.description,
  openGraph: { ...OG, title: insightsHub.meta.title, description: insightsHub.meta.description },
};

export default function Insights() {
  return (
    <>
      <Nav base="/" />
      <main>
        {/* <InsightsIndex /> */}
        {/* The big looping "Work with Meriity" panel, as at the end of the About page
            (Rekolet ends its blog page the same way with "Let's Work"). */}
        {/* <WorkWith /> */}
        <InsightsHub />
        <Closing copy={{ ...topicShared.contact, source: "Insights" }} />
      </main>
      <Footer base="/" />
    </>
  );
}
