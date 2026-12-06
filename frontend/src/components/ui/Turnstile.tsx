"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/**
 * Cloudflare Turnstile, the "are you human?" check on the Careers forms (30 Nov, late).
 * Most people never see a puzzle: it shows a small "Verifying… ✓" box. Inside a <form> it adds a hidden
 * "cf-turnstile-response" field, which the API checks with Cloudflare before saving anything.
 *
 * Switched on by NEXT_PUBLIC_TURNSTILE_SITE_KEY at build time (the public site key). Without it nothing renders
 * and the forms work as before; the API only insists on the check when TURNSTILE_SECRET_KEY is set in its .env.
 */

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
export const TURNSTILE_FIELD = "cf-turnstile-response";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let loader: Promise<TurnstileApi> | null = null;
function load(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loader ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.defer = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")));
    s.onerror = () => {
      loader = null;
      reject(new Error("turnstile"));
    };
    document.head.appendChild(s);
  });
  return loader;
}

export type TurnstileHandle = { reset: () => void };

const Turnstile = forwardRef<TurnstileHandle, { theme?: "light" | "dark"; onChange?: (token: string) => void; className?: string }>(function Turnstile(
  { theme = "light", onChange, className = "" },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);
  const cb = useRef(onChange);
  cb.current = onChange;

  useImperativeHandle(ref, () => ({ reset: () => id.current && window.turnstile?.reset(id.current) }), []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !box.current) return;
    let gone = false;
    load().then(
      (t) => {
        if (gone || !box.current) return;
        id.current = t.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme,
          size: "flexible",
          appearance: "always",
          "response-field-name": TURNSTILE_FIELD,
          callback: (token: string) => cb.current?.(token),
          "expired-callback": () => cb.current?.(""),
          "error-callback": () => cb.current?.(""),
        });
      },
      () => undefined,
    );
    return () => {
      gone = true;
      if (id.current) window.turnstile?.remove(id.current);
      id.current = null;
    };
  }, [theme]);

  if (!TURNSTILE_SITE_KEY) return null;
  return <div ref={box} className={`ts-box ${className}`} />;
});

export default Turnstile;
