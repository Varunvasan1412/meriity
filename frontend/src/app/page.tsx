import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import TrustCard from "@/components/sections/TrustCard";
import TrustCheckSection from "@/components/sections/TrustCheckSection";
import Shift from "@/components/sections/Shift";
import Framework from "@/components/sections/Framework";
// import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
// import Results from "@/components/sections/Results";
// import Metrics from "@/components/sections/Metrics";
// import Testimonials from "@/components/sections/Testimonials";
// import Why from "@/components/sections/Why";
import Closing from "@/components/sections/Closing";
import Footer from "@/components/sections/Footer";
import Proof from "@/components/sections/Proof";
import Partner from "@/components/sections/Partner";
import Faq from "@/components/sections/Faq";
import Perspectives from "@/components/sections/Perspectives";
import Community from "@/components/sections/Community";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Order follows meriity-homepage.html */}
        <Hero />
        {/* 2. Why Meriity, then 2b. Our clients (both in TrustCard) */}
        <TrustCard />
        {/* 3. Growth Framework */}
        <Framework />
        {/* The image section ("Trust is decided before the first conversation") sits where the
            HTML has its team photo band, straight after the framework. */}
        <Shift />
        {/* Growth score used to sit here; the updated HTML moves it after Proof (below).
        <TrustCheckSection /> */}
        {/* 4b. Perspectives (films), new in the updated HTML */}
        <Perspectives />
        {/* 5. Who we work with (Industries) */}
        <Industries />
        {/* SERVICES ("Every part of your growth, under one roof."): switched off, not deleted. */}
        {/* <Services /> */}
        {/* 6. Proof */}
        <Proof />
        {/* 6b. Growth score (moved here in the updated HTML) */}
        <TrustCheckSection />
        {/* 7. Our leadership: a growth partner, not another vendor */}
        <Partner />
        {/* 7b. Community: My Marketing Circle, new in the updated HTML */}
        <Community />
        {/* 8. FAQ */}
        <Faq />
        {/* Replaced by Proof (the HTML's design); switched off, not deleted. */}
        {/* <Results /> */}
        {/* <Metrics /> */}
        {/* <Testimonials /> */}
        {/* WHY: its content now lives in the card straight after the hero (TrustCard). */}
        {/* <Why /> */}
        {/* 9. Contact */}
        <Closing />
      </main>
      <Footer />
    </>
  );
}
