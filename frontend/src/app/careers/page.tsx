import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Careers from "@/components/about/Careers";
import { careers } from "@/content/careers";

// Careers (28 Nov), from the client's meriity-careers.html. Linked from the About menu, the footer and the menu.
export const metadata: Metadata = {
  title: careers.meta.title,
  description: careers.meta.description,
  openGraph: { ...OG, title: careers.meta.title, description: careers.meta.description, images: [careers.hero.image] },
};

export default function CareersPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <Careers />
      </main>
      <Footer base="/" />
    </>
  );
}
