import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import Unsubscribe from "@/components/newsletter/Unsubscribe";

// Growth Notes unsubscribe (1 Dec). Each subscriber's link (/unsubscribe/?e=…&t=…) is in the admin panel and its CSV
// export, for the newsletter emails. Not for search engines.
export const metadata: Metadata = {
  title: "Unsubscribe from Growth Notes | Meriity",
  description: "Stop receiving the Growth Notes newsletter from Meriity.",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <>
      <Nav base="/" />
      <main>
        <Unsubscribe />
      </main>
      <Footer base="/" />
    </>
  );
}
