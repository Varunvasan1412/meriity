import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import IndustryPage from "@/components/industries/IndustryPage";
import { OtherIndustries } from "@/components/industries/v2/shared"; // 27 Nov: photo-card redesign
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { lawFirms as data } from "@/content/industries/lawFirms";

// Industry page: law-firms, from the client's meriity-industry-*.html, on the shared industry template.
export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  openGraph: { ...OG, title: data.meta.title, description: data.meta.description },
};

export default function LawFirmsPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <IndustryPage data={data} />
        <Faq data={data.faq} />
        <OtherIndustries data={data} />
        <Closing copy={data.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
