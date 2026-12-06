import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import LegalPage from "@/components/legal/LegalPage";
import { privacy } from "@/content/legal";

// Privacy page (30 Nov), linked from the footer. Wording from the live www.meriity.com page, redesigned in the site's theme.
export const metadata: Metadata = {
  title: privacy.meta.title,
  description: privacy.meta.description,
  openGraph: { ...OG, title: privacy.meta.title, description: privacy.meta.description },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <LegalPage doc={privacy} />
      </main>
      <Footer base="/" />
    </>
  );
}
