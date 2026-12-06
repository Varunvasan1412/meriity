import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import GrowthFoundations, { GrowthFoundationsRelated } from "@/components/services/GrowthFoundations";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { growthFoundations } from "@/content/growthFoundations";

export const metadata: Metadata = {
  title: growthFoundations.meta.title,
  description: growthFoundations.meta.description,
  openGraph: { ...OG,
    title: growthFoundations.meta.title,
    description: growthFoundations.meta.description,
  },
};

export default function GrowthFoundationsPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <GrowthFoundations />
        <Faq data={growthFoundations.faq} />
        <GrowthFoundationsRelated />
        <Closing copy={growthFoundations.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
