import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import LegalPage from "@/components/legal/LegalPage";
import { terms } from "@/content/legal";

// Terms page (30 Nov), linked from the footer. Wording from the live www.meriity.com page, redesigned in the site's theme.
export const metadata: Metadata = {
  title: terms.meta.title,
  description: terms.meta.description,
  openGraph: { ...OG, title: terms.meta.title, description: terms.meta.description },
};

export default function TermsPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <LegalPage doc={terms} />
      </main>
      <Footer base="/" />
    </>
  );
}
