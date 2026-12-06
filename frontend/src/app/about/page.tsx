import type { Metadata } from "next";
import { OG } from "@/lib/site"; // shared share-preview defaults (site name, image)
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
// Previous About page (25 Nov: replaced by the client's new about design). The components and the
// videos in /public/video are kept for use on other pages; uncomment to bring any of them back.
// import AboutHero from "@/components/about/AboutHero";
// import AboutStory from "@/components/about/AboutStory";
// import Vision from "@/components/about/Vision";
// import Method from "@/components/about/Method";
// import Values from "@/components/about/Values";
// import Feedback from "@/components/about/Feedback";
// import Team from "@/components/about/Team";
// import WorkWith from "@/components/about/WorkWith";
import AboutV2 from "@/components/about/AboutV2";
import Faq from "@/components/sections/Faq";
import Closing from "@/components/sections/Closing";
import { aboutV2 } from "@/content/about";

// export const metadata: Metadata = {
//   title: "About | Meriity · Melbourne growth partner",
//   description:
//     "Meriity is a founder-led Melbourne growth partner. We bring brand, websites and marketing together so the business customers find online is the business you really are.",
// };
export const metadata: Metadata = {
  title: "About Meriity | Fractional CMO & Growth Partner, Melbourne",
  description:
    "Founded in Melbourne in 2022, Meriity is a fractional CMO and growth partner led by Melbourne Business School alumni, running one repeatable framework for every client.",
  openGraph: { ...OG,
    title: "About Meriity | Fractional CMO & Growth Partner, Melbourne",
    description: "A growth partner, built to last.",
  },
};

export default function About() {
  return (
    <>
      <Nav base="/" />
      <main>
        {/* Previous About page:
        <AboutHero />
        <AboutStory />
        <Vision />
        <Method />
        <Values />
        <Feedback />
        <Team />
        <WorkWith /> */}
        <AboutV2 />
        <Faq data={aboutV2.faq} />
        <Closing copy={aboutV2.contact} />
      </main>
      <Footer base="/" />
    </>
  );
}
