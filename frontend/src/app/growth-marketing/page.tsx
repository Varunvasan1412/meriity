import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import GrowthMarketing, { GrowthRelated } from "@/components/services/GrowthMarketing";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { growthMarketing } from "@/content/growthMarketing";

export const metadata: Metadata = {
  title: growthMarketing.meta.title,
  description: growthMarketing.meta.description,
  openGraph: { ...OG, title: growthMarketing.meta.title, description: growthMarketing.meta.description },
};

export default function GrowthMarketingPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <GrowthMarketing />
        <Faq data={growthMarketing.faq} />
        <GrowthRelated />
        <Closing copy={growthMarketing.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
