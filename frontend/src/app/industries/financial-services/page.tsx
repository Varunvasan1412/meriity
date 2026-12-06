import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
// import IndustryPage, { OtherIndustries } from "@/components/industries/IndustryPage"; // the shared Law-style template (27 Nov)
// import { OtherIndustries } from "@/components/industries/IndustryPage"; // first version (pill links)
import { OtherIndustries } from "@/components/industries/v2/shared";
// import FinancePage from "@/components/industries/FinancePage"; // first custom design (27 Nov)
import Finance from "@/components/industries/v2/Finance"; // v2: site design system, own concept
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { financialServices as data } from "@/content/industries/financialServices";

// Industry page: financial-services, from the client's meriity-industry-*.html, with its own page design (components/industries/FinancePage.tsx).
export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
  openGraph: { ...OG, title: data.meta.title, description: data.meta.description },
};

export default function FinancialServicesPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        {/* <IndustryPage data={data} /> */}
        {/* <FinancePage data={data} /> */}
        <Finance data={data} />
        <Faq data={data.faq} />
        <OtherIndustries data={data} />
        <Closing copy={data.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
