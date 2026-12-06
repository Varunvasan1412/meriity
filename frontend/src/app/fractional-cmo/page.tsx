import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import FractionalCmo, { FractionalCmoRelated } from "@/components/services/FractionalCmo";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { fractionalCmo } from "@/content/fractionalCmo";

export const metadata: Metadata = {
  title: fractionalCmo.meta.title,
  description: fractionalCmo.meta.description,
  openGraph: { ...OG,
    title: fractionalCmo.meta.title,
    description: fractionalCmo.meta.description,
  },
};

export default function FractionalCmoPage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <FractionalCmo />
        <Faq data={fractionalCmo.faq} />
        <FractionalCmoRelated />
        <Closing copy={fractionalCmo.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
