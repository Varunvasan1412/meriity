"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The "thank you" panel every website form shows once it has sent (1 Dec, client: "make the confirmation much more
 * visible, and a nice message"). It takes the form's place: a green tick that draws itself in, a big heading and a
 * message written for that form. It takes focus (screen readers read it out) and scrolls into view if it isn't.
 * Styles: .thx in globals.css. tone="dark" on the navy and charcoal forms.
 */
export default function FormThanks({ title, body, tone = "light", children }: { title: string; body: ReactNode; tone?: "light" | "dark"; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > window.innerHeight)
      el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" aria-live="polite" className={`thx ${tone}`}>
      <span className="thx-ic" aria-hidden="true">
        <svg viewBox="0 0 52 52" width="52" height="52">
          <circle cx="26" cy="26" r="24" />
          <path d="M15.5 27.5l7 7 14-15" />
        </svg>
      </span>
      <div className="thx-copy">
        <p className="thx-t">{title}</p>
        <p className="thx-b">{body}</p>
        {children ? <div className="thx-acts">{children}</div> : null}
      </div>
    </div>
  );
}

/** "Jane" from "Jane Smith" (the heading uses the first name only). */
export const firstName = (full: string) => (full || "").trim().split(/\s+/)[0] || "";
