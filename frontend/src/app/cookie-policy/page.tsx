import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import LegalPage from "@/components/legal/LegalPage";
import { cookies } from "@/content/legal";

// Cookie page (30 Nov), linked from the footer. Wording from the live www.meriity.com page, redesigned in the site's theme.
export const metadata: Metadata = {
  title: cookies.meta.title,
  description: cookies.meta.description,
  openGraph: { ...OG, title: cookies.meta.title, description: cookies.meta.description },
};

export default function CookiePage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <LegalPage doc={cookies} />
      </main>
      <Footer base="/" />
    </>
  );
}
