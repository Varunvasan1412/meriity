import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Stinger from "@/components/motion/Stinger";
// Custom Meriity-mark mouse pointer: switched off (normal system cursor). Uncomment both lines to bring it back.
// import MarkCursor from "@/components/motion/MarkCursor";
import { SITE_URL, OG } from "@/lib/site";
import "./globals.css";

// next/font downloads and self-hosts it at build time.
// Measured from the reference: Inter Display-style headlines at 800, Inter for text.
const display = Inter_Tight({ variable: "--font-display-face", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Inter({ variable: "--font-body-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Meriity | Make trust visible · Melbourne growth partner",
  description:
    "You're not losing on price. You're losing on trust. Meriity is a Melbourne growth partner that makes every touchpoint of your business tell the same trusted story.",
  // 30 Nov (SEO): absolute URLs for share previews, a canonical link on every page (each page's own path), and
  // shared Open Graph / X card defaults. The share image is app/opengraph-image.png.
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: OG,
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <Stinger />
        {/* <MarkCursor /> */}
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
