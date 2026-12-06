"use client";
import { useCallback, useId, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { ApiError } from "@/lib/api";

/**
 * Form validation for the website's forms (30 Nov). The same rules as the API (backend-laravel FormController),
 * checked in the browser first so people see what to fix before anything is sent:
 *  · a field is checked when you leave it, and re-checked as you type once it has been flagged;
 *  · on submit every field is checked, the first problem gets focus, and nothing is sent until all pass;
 *  · anything the server still rejects is shown on the same fields.
 * Errors appear under each field (class "fv-err", styled in globals.css) and are linked to it for screen readers.
 */

export type Rule = (value: string, form: HTMLFormElement) => string | null;
export type Rules = Record<string, Rule[]>;

const NAME = /^[\p{L}\p{M}][\p{L}\p{M}'’ .-]*$/u;
const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
const PHONE = /^\+?[0-9 ()-]{6,24}$/;
const SITE = /^(https?:\/\/)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(:\d+)?(\/\S*)?$/i;

const file = (form: HTMLFormElement, name: string) => {
  const el = form.elements.namedItem(name);
  return el instanceof HTMLInputElement && el.files && el.files[0] ? el.files[0] : null;
};

/** Building blocks. Each returns a message, or null when the value is fine. Empty optional fields always pass. */
export const rule = {
  required: (msg: string): Rule => (v) => (v.trim() ? null : msg),
  max: (n: number, what = "This"): Rule => (v) => (v.trim().length > n ? `${what} is too long (${n} characters at most).` : null),
  min: (n: number, msg: string): Rule => (v) => (v.trim() && v.trim().length < n ? msg : null),
  name: (): Rule => (v) => (v.trim() && !NAME.test(v.trim()) ? "Please use letters only (spaces, hyphens and apostrophes are fine)." : null),
  email: (): Rule => (v) => {
    const s = v.trim();
    if (!s) return null;
    if (s.length > 190 || !EMAIL.test(s) || s.includes("..")) return "Please enter a valid email address, like name@business.com.au.";
    return null;
  },
  phone: (): Rule => (v) => {
    const s = v.trim();
    if (!s) return null;
    const digits = s.replace(/\D/g, "").length;
    // Local numbers (0400 123 456, 03 9111 5776) are 10 digits; with a country code (+61…) up to 15.
    const max = s.startsWith("+") ? 15 : 10;
    if (!PHONE.test(s) || digits < 8) return "Please enter a valid phone number, like 0400 123 456 or +61 3 9111 5776.";
    if (digits > max) return s.startsWith("+") ? "That number is too long (15 digits at most with the country code)." : "That number is too long. Australian numbers are 10 digits, like 0400 123 456.";
    return null;
  },
  website: (): Rule => (v) => (v.trim() && (v.trim().length > 200 || !SITE.test(v.trim())) ? "Please enter a website address, like yourbusiness.com.au." : null),
  linkedin: (): Rule => (v) => {
    const s = v.trim();
    if (!s) return null;
    try {
      const host = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`).hostname.toLowerCase();
      return host === "linkedin.com" || host.endsWith(".linkedin.com") ? null : "Please paste the link to your LinkedIn profile (linkedin.com/in/…).";
    } catch {
      return "Please paste the link to your LinkedIn profile (linkedin.com/in/…).";
    }
  },
  /** The Turnstile check (components/ui/Turnstile.tsx); only asked for when the site key is set. */
  captcha: (): Rule => (_v, form) => {
    if (!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return null;
    const el = form.elements.namedItem("cf-turnstile-response");
    return el instanceof HTMLInputElement && el.value ? null : "Please wait for the check above the button to finish (or tick it).";
  },
  cv: (required: boolean, maxMb = 8): Rule => (_v, form) => {
    const f = file(form, "cv");
    if (!f) return required ? "Please attach your CV (PDF or Word)." : null;
    if (!/\.(pdf|docx?)$/i.test(f.name)) return "Please upload a PDF or Word file (.pdf, .doc, .docx).";
    if (f.size > maxMb * 1024 * 1024) return `Please keep your CV under ${maxMb} MB.`;
    if (f.size === 0) return "That file looks empty. Please choose it again.";
    return null;
  },
};

/**
 * What can be typed in a field at all (30 Nov, late): characters that could never pass are dropped as you type or paste,
 * so a name can't take numbers and a phone number stops at its length. Keyed by field name.
 */
const PHONE_DIGITS = (v: string) => (v.trimStart().startsWith("+") ? 15 : 10);
export const FILTERS: Record<string, (v: string) => string> = {
  name: (v) => v.replace(/[^\p{L}\p{M}'’ .-]/gu, "").replace(/^[\s'’.-]+/u, "").replace(/ {2,}/g, " "),
  firstName: (v) => v.replace(/[^\p{L}\p{M}'’ .-]/gu, "").replace(/^[\s'’.-]+/u, "").replace(/ {2,}/g, " "),
  location: (v) => v.replace(/[^\p{L}\p{M}\d'’ ,.()-]/gu, "").replace(/^[\s,.-]+/u, ""),
  email: (v) => v.replace(/\s/g, ""),
  phone: (v) => {
    let out = "";
    let digits = 0;
    const cap = PHONE_DIGITS(v);
    for (const ch of v) {
      if (ch === "+" && out.trim() === "") out += ch;
      else if (/\d/.test(ch)) {
        if (digits >= cap) continue;
        digits++;
        out += ch;
      } else if (/[ ()-]/.test(ch) && digits < cap) out += ch;
    }
    return out.replace(/ {2,}/g, " ");
  },
};

/** The rules for each form on the site. */
export const RULES = {
  name: [rule.required("Please enter your name."), rule.min(2, "Please enter your full name."), rule.max(80, "Your name"), rule.name()],
  firstName: [rule.required("Please enter your first name."), rule.max(60, "Your first name"), rule.name()],
  optionalFirstName: [rule.max(60, "Your first name"), rule.name()],
  email: [rule.required("Please enter your email address."), rule.email()],
  phone: [rule.phone()],
  company: [rule.max(120, "Your business name")],
  website: [rule.website()],
  message: [rule.required("Please tell us a little about what you need."), rule.min(10, "Please tell us a little more (at least 10 characters)."), rule.max(2000, "Your message")],
  short: [rule.max(500, "This answer")],
  place: [rule.max(80, "This")],
  linkedin: [rule.linkedin()],
  note: [rule.max(2000, "Your note")],
};

/**
 * One form's validation state. Spread `field("email")` on each input; put `<FieldError name="email" />`
 * (via `error("email")`) under it; call `check(form)` at the start of submit and stop if it returns false.
 */
export function useFormCheck(rules: Rules) {
  const uid = useId().replace(/:/g, "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const flagged = useRef<Set<string>>(new Set());

  const run = useCallback(
    (name: string, form: HTMLFormElement): string | null => {
      const el = form.elements.namedItem(name);
      const value = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement ? el.value : "";
      for (const r of rules[name] ?? []) {
        const msg = r(value, form);
        if (msg) return msg;
      }
      return null;
    },
    [rules],
  );

  const set = useCallback((name: string, msg: string | null) => {
    setErrors((e) => {
      if ((e[name] ?? null) === msg) return e;
      const next = { ...e };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
  }, []);

  /** Checks every field; focuses the first problem. True when the form can be sent. */
  const check = useCallback(
    (form: HTMLFormElement) => {
      const next: Record<string, string> = {};
      for (const name of Object.keys(rules)) {
        const msg = run(name, form);
        if (msg) next[name] = msg;
      }
      Object.keys(next).forEach((n) => flagged.current.add(n));
      setErrors(next);
      const first = Object.keys(rules).find((n) => next[n]);
      if (first) {
        const el = form.elements.namedItem(first);
        if (el instanceof HTMLElement) el.focus();
        return false;
      }
      return true;
    },
    [rules, run],
  );

  /** Shows what the server rejected on the matching fields. True if any field matched. */
  const fromServer = useCallback((err: unknown) => {
    if (!(err instanceof ApiError) || !err.errors) return false;
    const next: Record<string, string> = {};
    for (const [k, v] of Object.entries(err.errors)) {
      const name = k.split(".")[0]; // "meta.Stage" → "meta"
      next[name] = v[0];
      flagged.current.add(name);
    }
    setErrors(next);
    return Object.keys(next).some((k) => k in rules);
  }, [rules]);

  const field = (name: string) => {
    const id = `${uid}-${name}-err`;
    return {
      name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? id : undefined,
      onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        if (!e.currentTarget.form) return;
        const v = e.currentTarget.value;
        // Don't nag about an untouched empty field until they try to send.
        if (!v && !flagged.current.has(name) && e.currentTarget.type !== "file") return;
        const msg = run(name, e.currentTarget.form);
        if (msg) flagged.current.add(name);
        set(name, msg);
      },
      onInput: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const el = e.currentTarget;
        const clean = FILTERS[name];
        if (clean && !(el instanceof HTMLSelectElement) && el.type !== "file") {
          const before = el.value;
          const after = clean(before);
          if (after !== before) {
            // Keep the caret where it was, minus whatever was dropped before it.
            const pos = (el.selectionStart ?? before.length) - (before.length - after.length);
            el.value = after;
            try {
              el.setSelectionRange(Math.max(0, pos), Math.max(0, pos));
            } catch {
              /* email inputs don't support selection */
            }
          }
        }
        if (flagged.current.has(name) && el.form) set(name, run(name, el.form));
      },
      onChange: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        // File inputs only fire change.
        if ((e.currentTarget as HTMLInputElement).type === "file" && e.currentTarget.form) {
          const msg = run(name, e.currentTarget.form);
          if (msg) flagged.current.add(name);
          set(name, msg);
        }
      },
    };
  };

  /** Re-checks one field now (for fields without input events, like the Turnstile check). */
  const recheck = (name: string, form: HTMLFormElement | null | undefined) => {
    if (form && flagged.current.has(name)) set(name, run(name, form));
  };

  const errorId = (name: string) => `${uid}-${name}-err`;
  const reset = () => {
    flagged.current.clear();
    setErrors({});
  };

  return { errors, check, fromServer, field, errorId, reset, recheck, has: Object.keys(errors).length > 0 };
}
