"use client";
import { useEffect, type RefObject } from "react";
import { ScrollTrigger, REDUCED } from "@/lib/gsap";

/**
 * Smoothness helpers shared by the long pages (About, service pages).
 *
 * The "lights up in turn" sequences used to live in React state, so every tick (every 1–1.7s) re-rendered
 * the whole page, even when the sequence was off-screen. These run outside React instead: they toggle a
 * class directly on the items, and only while the group is on screen and the tab is visible.
 * The group also gets data-on="<index>", so CSS elsewhere can follow the lit item without :has()
 * (Chrome doesn't always restyle :has() rules that look inside a child when a class changes).
 */
export function useCycleClass(
  scope: RefObject<HTMLElement | null>,
  /** The group to watch, e.g. ".gm-steps". Every match inside `scope` cycles on its own. */
  group: string,
  /** The items inside the group that light up, e.g. "li". */
  item: string,
  ms: number,
  cls = "on",
) {
  useEffect(() => {
    const root = scope.current;
    if (!root || window.matchMedia(REDUCED).matches) return;
    const cleanups = Array.from(root.querySelectorAll<HTMLElement>(group)).map((el: HTMLElement) => {
      let i = -1;
      let id = 0;
      let inView = false;
      const items = () => el.querySelectorAll<HTMLElement>(`:scope > ${item}, :scope > * > ${item}`);
      const tick = () => {
        const list = items();
        if (!list.length) return;
        list[i]?.classList.remove(cls);
        i = (i + 1) % list.length;
        list[i].classList.add(cls);
        el.dataset.on = String(i);
      };
      const start = () => {
        if (!id && inView && !document.hidden) id = window.setInterval(tick, ms);
      };
      const stop = () => {
        window.clearInterval(id);
        id = 0;
      };
      const io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView) start();
        else stop();
      });
      io.observe(el);
      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVis);
      return () => {
        stop();
        io.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        items().forEach((n) => n.classList.remove(cls));
        delete el.dataset.on;
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [scope, group, item, ms, cls]);
}

/**
 * Looping CSS animations (pulses, rings, drifting dots) keep running off-screen. This adds `is-off` to each
 * matching element while it is out of view; the CSS below pauses everything inside it.
 */
export function usePauseOffscreen(scope: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const els: HTMLElement[] = Array.from(root.querySelectorAll<HTMLElement>(selector));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)), {
      rootMargin: "100px 0px",
    });
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("is-off"));
    };
  }, [scope, selector]);
}
export const PAUSE_OFFSCREEN_CSS = `.is-off, .is-off *, .is-off::before, .is-off::after, .is-off *::before, .is-off *::after { animation-play-state: paused !important; }`;

/**
 * Lazy images finishing late used to call ScrollTrigger.refresh() once per image, mid-scroll; each refresh
 * re-measures every trigger on the page and stalls a frame or two. Now: one refresh, a moment after the last
 * image lands, and only if the page height actually changed (photos sit in fixed-size frames, so usually it doesn't).
 */
export function refreshAfterImages(images: HTMLImageElement[]) {
  let t = 0;
  let h = document.documentElement.scrollHeight;
  const onLoad = () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      const now = document.documentElement.scrollHeight;
      if (now !== h) {
        h = now;
        ScrollTrigger.refresh();
      }
    }, 250);
  };
  const pending = images.filter((im) => !im.complete);
  pending.forEach((im) => im.addEventListener("load", onLoad, { once: true }));
  return () => {
    window.clearTimeout(t);
    pending.forEach((im) => im.removeEventListener("load", onLoad));
  };
}
