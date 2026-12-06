"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";

/**
 * Inertia scrolling. Lenis eases toward the target a fraction per frame (lerp),
 * which gives the long, weighted glide; GSAP's ticker drives it so every
 * ScrollTrigger animation reads the exact same scroll position each frame.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // lerp: 0.075, wheelMultiplier: 0.9  (before 1 Dec: a very long glide; scrolling far back up felt slow and
      // sticky on the long pages). Still smooth, but it now keeps up with the wheel.
      lerp: 0.1, // lower = longer glide
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      smoothWheel: true,
      syncTouch: false, // keep native momentum on phones
      anchors: { offset: -16 },
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    // Images and web fonts change the page height after first paint. Re-measure once they're in, so the scroll
    // length and every scroll animation's start point match the real page (stale ones made scrolling jump or stall).
    let live = true;
    const remeasure = () => {
      if (!live) return;
      lenis.resize();
      ScrollTrigger.refresh();
    };
    if (document.readyState === "complete") requestAnimationFrame(remeasure);
    else window.addEventListener("load", remeasure, { once: true });
    document.fonts?.ready.then(remeasure).catch(() => undefined);

    return () => {
      live = false;
      window.removeEventListener("load", remeasure);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
