import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import CrmAutomation, { CrmAutomationRelated } from "@/components/services/CrmAutomation";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { crmAutomation } from "@/content/crmAutomation";

export const metadata: Metadata = {
  title: crmAutomation.meta.title,
  description: crmAutomation.meta.description,
  openGraph: { ...OG,
    title: crmAutomation.meta.title,
    description: crmAutomation.meta.description,
  },
};

export default function CrmAutomationPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <CrmAutomation />
        <Faq data={crmAutomation.faq} />
        <CrmAutomationRelated />
        <Closing copy={crmAutomation.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
