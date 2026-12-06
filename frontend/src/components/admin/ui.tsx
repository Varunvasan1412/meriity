"use client";
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode, type RefObject } from "react";
import { gsap, EASE } from "@/lib/gsap";
import { initials, passwordChecks } from "./api";
import type { InputHTMLAttributes } from "react";

/* ---------- icons (1.8px line icons, same weight as the site's perk icons) ---------- */

const P: Record<string, ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </>
  ),
  enquiries: (
    <>
      <path d="M4 5h16v11H8l-4 4z" />
      <path d="M8 9h8M8 12h5" />
    </>
  ),
  applications: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
  subscribers: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  downloads: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5" />
      <path d="M4 17v3h16v-3" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.7 5.2" />
    </>
  ),
  activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  security: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-4.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  out: (
    <>
      <path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
    </>
  ),
  edit: <path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  file: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  power: (
    <>
      <path d="M12 3v9" />
      <path d="M6.6 6.6a8 8 0 1 0 10.8 0" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  chev: <path d="M7 10l5 5 5-5" />,
  left: <path d="M15 6l-6 6 6 6" />,
  right: <path d="M9 6l6 6-6 6" />,
  refresh: (
    <>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 4v7h-7" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3l10 18H2z" />
      <path d="M12 10v5M12 18h.01" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: keyof typeof P | string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] ?? P.activity}
    </svg>
  );
}

/** The Meriity chevron mark, used large and faint behind dark panels (as on the culture hero). */
export const Mark = ({ className = "ad-mark" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 110" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 52 60 14l50 38" />
    <path d="M10 92 60 54l50 38" />
  </svg>
);

export const Orbs = () => (
  <div className="ad-orbs" aria-hidden="true">
    <i />
    <i />
  </div>
);

export const Avatar = ({ name, sm, coral }: { name: unknown; sm?: boolean; coral?: boolean }) => (
  <span className={`ad-av${sm ? " sm" : ""}${coral ? " coral" : ""}`} aria-hidden="true">
    {initials(name)}
  </span>
);

const TONE: Record<string, string> = {
  new: "coral",
  in_progress: "amber",
  reviewing: "amber",
  shortlisted: "blue",
  interview: "blue",
  closed: "grey",
  rejected: "grey",
  spam: "grey",
  hired: "green",
  subscribed: "green",
  unsubscribed: "grey",
  sent: "green",
};
export const STATUS_LABEL: Record<string, string> = { in_progress: "In progress" };
export const statusLabel = (s: string) => STATUS_LABEL[s] ?? s.charAt(0).toUpperCase() + s.slice(1);
export const Pill = ({ s }: { s: string }) => <span className={`ad-pill ${TONE[s] ?? "grey"}`}>{statusLabel(s)}</span>;

export function Field({ label, hint, error, children, className = "" }: { label: string; hint?: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`ad-field ${className}`}>
      <span>
        {label} {hint ? <span className="hint">· {hint}</span> : null}
      </span>
      {children}
      {error ? (
        <span className="err" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function PasswordChecks({ value }: { value: string }) {
  return (
    <ul className="ad-checks" aria-label="Password rules">
      {passwordChecks(value).map((c) => (
        <li key={c.text} className={c.ok ? "ok" : undefined}>
          {c.text}
        </li>
      ))}
    </ul>
  );
}

export function Btn({ children, arrow, className = "", ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { arrow?: boolean }) {
  return (
    <button className={`ad-btn ${className}`} {...rest}>
      {children}
      {arrow ? (
        <span className="arr" aria-hidden="true">
          →
        </span>
      ) : null}
    </button>
  );
}

/** Password box with a show/hide (eye) button. Starts hidden unless `shown` is set. */
export function PasswordInput({ shown = false, ...rest }: InputHTMLAttributes<HTMLInputElement> & { shown?: boolean }) {
  const [show, setShow] = useState(shown);
  return (
    <span className="ad-pw">
      <input {...rest} type={show ? "text" : "password"} spellCheck={false} autoCapitalize="off" />
      <button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} title={show ? "Hide password" : "Show password"}>
        <Icon name={show ? "eyeOff" : "eye"} size={19} />
      </button>
    </span>
  );
}

/** A strong random password that passes the rules (for temporary passwords). */
export function makePassword(len = 16) {
  const sets = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789", "!#%+=?@"];
  const all = sets.join("");
  const r = (n: number) => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0]! % n;
  };
  const chars = sets.map((s) => s[r(s.length)]!);
  while (chars.length < len) chars.push(all[r(all.length)]!);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = r(i + 1);
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
  }
  return chars.join("");
}

/** Icon-only button with a tooltip (and the same text for screen readers). */
export function IconBtn({ icon, label, tone, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { icon: string; label: string; tone?: "danger" | "on" }) {
  return (
    <button type="button" className={`ad-ib${tone ? ` ${tone}` : ""}`} aria-label={label} data-tip={label} {...rest}>
      <Icon name={icon} size={18} />
    </button>
  );
}

/** "Showing 1–25 of 120", numbered pages with gaps, previous/next. */
export function Pager({ page, per, total, onPage, noun = "entries" }: { page: number; per: number; total: number; onPage: (p: number) => void; noun?: string }) {
  const pages = Math.max(1, Math.ceil(total / per));
  if (!total) return null;
  const from = (page - 1) * per + 1;
  const to = Math.min(total, page * per);
  const nums: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");
  }
  return (
    <nav className="ad-pager" aria-label="Pages">
      <span>
        Showing <b>{from}–{to}</b> of <b>{total}</b> {noun}
      </span>
      {pages > 1 ? (
        <div>
          <button type="button" className="pg" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Previous page">
            <Icon name="left" size={16} />
          </button>
          {nums.map((n, i) =>
            n === "…" ? (
              <span key={`g${i}`} className="gap">
                …
              </span>
            ) : (
              <button type="button" key={n} className="pg" aria-current={n === page ? "page" : undefined} onClick={() => onPage(n)}>
                {n}
              </button>
            ),
          )}
          <button type="button" className="pg" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Next page">
            <Icon name="right" size={16} />
          </button>
        </div>
      ) : null}
    </nav>
  );
}

/** Centered dialog; Escape or a click outside closes it. Focus returns to where it was when it closes. */
export function Modal({ title, sub, onClose, children, wide }: { title: string; sub?: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const k = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", k);
    box.current?.querySelector<HTMLElement>("input, select, textarea, button:not(.ad-x)")?.focus();
    if (box.current) gsap.fromTo(box.current, { y: 24, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: EASE });
    return () => {
      window.removeEventListener("keydown", k);
      back?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="ad-modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-lenis-prevent>
      <div ref={box} className={wide ? "wide" : undefined}>
        <button type="button" className="ad-x" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3>{title}</h3>
        {sub ? <p className="sub">{sub}</p> : null}
        {children}
      </div>
    </div>
  );
}

/** Number that counts up the first time it appears. */
export function CountUp({ value }: { value: number }) {
  const el = useRef<HTMLElement>(null);
  const shown = useRef(false);
  useEffect(() => {
    if (!el.current) return;
    if (shown.current || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.current.textContent = String(value);
      return;
    }
    shown.current = true;
    const o = { v: 0 };
    const t = gsap.to(o, { v: value, duration: 1.4, ease: "power3.out", onUpdate: () => el.current && (el.current.textContent = String(Math.round(o.v))) });
    return () => {
      t.kill();
    };
  }, [value]);
  return <b ref={el}>{value}</b>;
}

/** Smooth line with a soft fill, for the stat cards. */
export function Spark({ data }: { data: number[] }) {
  if (!data.length) return null;
  const w = 200;
  const h = 44;
  const max = Math.max(1, ...data);
  const pts = data.map((v, i) => [(i / Math.max(1, data.length - 1)) * w, h - 4 - (v / max) * (h - 8)] as const);
  const d = pts.reduce((acc, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1]!;
    const cx = (px + x) / 2;
    return `${acc} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="area" d={`${d} L${w},${h} L0,${h} Z`} />
      <path className="line" d={d} />
    </svg>
  );
}

/** Rises in the children marked [data-in] (or the given selector) inside the ref, once, a little apart. */
export function useEntrance(scope: RefObject<HTMLElement | null>, deps: unknown[] = [], selector = "[data-in]") {
  useEffect(() => {
    const root = scope.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = root.querySelectorAll(selector);
    if (!els.length) return;
    const t = gsap.fromTo(els, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE, stagger: 0.06, clearProps: "transform,opacity" });
    return () => {
      t.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Copies text, then briefly shows "Copied". */
export function CopyBtn({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="ad-btn ghost sm"
      onClick={() => navigator.clipboard?.writeText(text).then(() => (setDone(true), setTimeout(() => setDone(false), 1600)), () => undefined)}
    >
      {done ? "Copied ✓" : label}
    </button>
  );
}
