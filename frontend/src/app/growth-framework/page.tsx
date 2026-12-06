import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import GrowthFramework from "@/components/services/GrowthFramework";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { growthFramework } from "@/content/growthFramework";

export const metadata: Metadata = {
  title: growthFramework.meta.title,
  description: growthFramework.meta.description,
  openGraph: { ...OG,
    title: growthFramework.meta.title,
    description: growthFramework.meta.description,
  },
};

// The framework used to be only a section on the home page (/#framework); it now has its own page.
// The HTML has no "related services" block on this page: FAQ, then straight to Contact.
export default function GrowthFrameworkPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <GrowthFramework />
        <Faq data={growthFramework.faq} />
        <Closing copy={growthFramework.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
