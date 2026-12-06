import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
// import IndustryPage, { OtherIndustries } from "@/components/industries/IndustryPage"; // the shared Law-style template (27 Nov)
// import { OtherIndustries } from "@/components/industries/IndustryPage"; // first version (pill links)
import { OtherIndustries } from "@/components/industries/v2/shared";
// import HealthcarePage from "@/components/industries/HealthcarePage"; // first custom design (27 Nov)
import Healthcare from "@/components/industries/v2/Healthcare"; // v2: site design system, own concept
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { healthcare as data } from "@/content/industries/healthcare";

// Industry page: healthcare, from the client's meriity-industry-*.html, with its own page design (components/industries/HealthcarePage.tsx).
export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  openGraph: { ...OG, title: data.meta.title, description: data.meta.description },
};

export default function HealthcarePageRoute() {
  return (
    <>
      {/* Light hero: the header starts as the compact dark pill so it stays readable. */}
      <Nav base="/" />
      <main>
        {/* <IndustryPage data={data} /> */}
        {/* <HealthcarePage data={data} /> */}
        <Healthcare data={data} />
        <Faq data={data.faq} />
        <OtherIndustries data={data} />
        <Closing copy={data.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
