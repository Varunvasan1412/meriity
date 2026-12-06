import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Culture from "@/components/about/Culture";
import { culture } from "@/content/culture";

// Our Culture (28 Nov), from the client's meriity-culture.html. Linked from the About menu.
export const metadata: Metadata = {
  title: culture.meta.title,
  description: culture.meta.description,
  openGraph: { ...OG, title: culture.meta.title, description: culture.meta.description },
};

export default function CulturePage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <Culture />
      </main>
      <Footer base="/" />
    </>
  );
}
