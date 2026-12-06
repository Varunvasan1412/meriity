import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import BrandStrategy, { BrandStrategyRelated } from "@/components/services/BrandStrategy";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { brandStrategy } from "@/content/brandStrategy";

export const metadata: Metadata = {
  title: brandStrategy.meta.title,
  description: brandStrategy.meta.description,
  openGraph: { ...OG,
    title: brandStrategy.meta.title,
    description: brandStrategy.meta.description,
  },
};

export default function BrandStrategyPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <BrandStrategy />
        <Faq data={brandStrategy.faq} />
        <BrandStrategyRelated />
        <Closing copy={brandStrategy.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
