import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Closing from "@/components/sections/Closing";
import Hub, { type HubData } from "@/components/industries/v2/Hub";
import { industries } from "@/content/home";
import { lawFirms } from "@/content/industries/lawFirms";
import { healthcare } from "@/content/industries/healthcare";
import { accounting } from "@/content/industries/accounting";
import { financialServices } from "@/content/industries/financialServices";
import { professionalServices } from "@/content/industries/professionalServices";
import { ecommerce } from "@/content/industries/ecommerce";

// /industries hub (27 Nov): the industry index. Names, promises, photos and "trust is won on" come from the home
// page's industries section (content/home.ts); results and journey stages from each industry page's content file.
export const metadata: Metadata = {
  title: "Industries | Meriity",
  description: "Marketing for businesses where trust decides the sale: law firms, healthcare, accounting, finance, professional services and e-commerce.",
};

const PAGES = { "law-firms": lawFirms, healthcare, accounting, "financial-services": financialServices, "professional-services": professionalServices, ecommerce };

const data: HubData = {
  kicker: industries.kicker,
  title: industries.title,
  intro: industries.intro,
  also: industries.also,
  items: industries.items.map((it) => ({ ...it, page: PAGES[it.href.split("/").pop() as keyof typeof PAGES] })),
};

export default function IndustriesHubPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <Hub data={data} />
        <Closing />
      </main>
      <Footer base="/" />
    </>
  );
}
