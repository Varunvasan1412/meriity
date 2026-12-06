import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import { notFound } from "next/navigation";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import VkLawyers from "@/components/caseStudies/VkLawyers";
import ProbizFinance from "@/components/caseStudies/ProbizFinance";
import HillsAndShores from "@/components/caseStudies/HillsAndShores";
import MagicFrames from "@/components/caseStudies/MagicFrames";
import MiBike from "@/components/caseStudies/MiBike";
import { caseRoutes, vkLawyers, probizFinance, hillsAndShores, magicFrames, mibikeAustralia, type CaseStudy } from "@/content/caseStudies";

// One page per case study, each with its own design (components/caseStudies/*). Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  // return caseStudies.map((c) => ({ slug: c.slug }));  (before MiBike's page, 28 Nov)
  return caseRoutes.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseRoutes.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.meta.title,
    description: c.meta.description,
    openGraph: { ...OG, title: c.meta.title, description: c.meta.description, images: [c.hero.image], type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const i = caseRoutes.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  // Pages only hand `next` to <NextCase>, which reads no quote, so MiBike (no quote yet) can be a "next case" too.
  const next = caseRoutes[(i + 1) % caseRoutes.length] as CaseStudy;

  const page =
    slug === vkLawyers.slug ? (
      <VkLawyers c={vkLawyers} next={next} />
    ) : slug === probizFinance.slug ? (
      <ProbizFinance c={probizFinance} next={next} />
    ) : slug === hillsAndShores.slug ? (
      <HillsAndShores c={hillsAndShores} next={next} />
    ) : slug === mibikeAustralia.slug ? (
      <MiBike c={mibikeAustralia} next={next} />
    ) : (
      <MagicFrames c={magicFrames} next={next} />
    );

  return (
    <>
      <Nav base="/" />
      <main>
        {page}
        <Closing />
      </main>
      <Footer base="/" />
    </>
  );
}
