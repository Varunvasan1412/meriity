"use client";
import { useEffect, type RefObject } from "react";

/**
 * Card hover used across the home page: a soft light follows the cursor inside the card and the card's
 * border glows nearest the cursor. No lift, no bars. One pointer listener per section (not per card),
 * mouse only, at most one update per frame, and it only sets two CSS variables, so nothing re-lays out.
 * Add the class "sl" to a card (plus "sl-dark" on dark cards) and call useSpotlight(scope, ".sl").
 */
export function useSpotlight(scope: RefObject<HTMLElement | null>, selector = ".sl") {
  useEffect(() => {
    const root = scope.current;
    if (!root || !window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      const e = last;
      if (!e) return;
      const card = (e.target as Element | null)?.closest<HTMLElement>(selector);
      if (!card || !root.contains(card)) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    root.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      root.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [scope, selector]);
}

/** Light cards by default; .sl-dark for cards on dark grounds. */
export const SPOTLIGHT_CSS = `
.sl { position: relative; isolation: isolate; --sl-light: rgba(251,75,81,.07); --sl-edge: rgba(251,75,81,.55); }
.sl.sl-dark { --sl-light: rgba(255,255,255,.07); --sl-edge: rgba(255,138,142,.6); }
.sl::before, .sl::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0;
  transition: opacity .45s cubic-bezier(.16,1,.3,1); }
.sl::before { z-index: -1; background: radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), var(--sl-light), transparent 45%); }
.sl::after { z-index: 3; padding: 1px; background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), var(--sl-edge), transparent 60%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
          mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
@media (hover: hover) { .sl:hover::before, .sl:hover::after { opacity: 1; } }
`;
