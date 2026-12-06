import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import CaseStudiesIndex from "@/components/caseStudies/CaseStudiesIndex";
import { caseStudies, caseIndex } from "@/content/caseStudies";

// /case-studies (27 Nov): the results wall. Content: content/caseStudies.ts (from the four case studies on the old site).
export const metadata: Metadata = {
  title: caseIndex.meta.title,
  description: caseIndex.meta.description,
  openGraph: { ...OG, title: caseIndex.meta.title, description: caseIndex.meta.description },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <CaseStudiesIndex cases={caseStudies} copy={caseIndex} />
        <Closing />
      </main>
      <Footer base="/" />
    </>
  );
}
