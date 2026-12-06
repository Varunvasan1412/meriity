import { apiBase, ApiError } from "@/lib/api";

/* Admin panel ↔ Laravel API (demo.meriity.com/api/admin/…), signed-in session cookie. */

export type Row = Record<string, string | number | boolean | null>;
export type InboxKey = "enquiries" | "applications" | "subscribers" | "downloads";
export type View = "dashboard" | InboxKey | "team" | "activity" | "security" | "account";

export type Admin = {
  id: number;
  email: string;
  name: string;
  role: string;
  is_active: boolean;
  two_factor: boolean;
  must_change_password: boolean;
  last_login_at: string | null;
  last_login_ip: string | null;
  password_changed_at: string | null;
  created_at: string | null;
  permissions?: string[];
};
export type Role = { key: string; label: string; summary: string };
export type Me = { admin: Admin & { permissions: string[] }; roles: Role[]; session: { signed_in_at: string; idle_minutes: number; ends_at: string } };

type Block = { new?: number; week: number; total: number; series: number[] };
export type Stats = {
  days: string[];
  enquiries?: Block & { byStatus: Record<string, number>; bySource: Record<string, number> };
  applications?: Block & { byStatus: Record<string, number> };
  subscribers?: Block & { left?: number }; // left: how many have unsubscribed (1 Dec)
  downloads?: Block;
  recent: { enquiries?: Row[]; applications?: Row[] };
};

/** Fired when the API says the session has ended, so the app can show the sign-in screen with the reason. */
export const SIGNED_OUT = "meriity-admin-signed-out";

export async function call<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {};
  let res: Response;
  try {
    res = await fetch(`${apiBase()}${path}`, {
      credentials: "include",
      ...rest,
      headers: { "X-Requested-With": "meriity-admin", Accept: "application/json", ...(json !== undefined ? { "Content-Type": "application/json" } : {}), ...rest.headers },
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });
  } catch {
    throw new ApiError("Can't reach the server. Check your connection and try again.", 0);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new ApiError(data.message ?? `Request failed (${res.status})`, res.status, data.errors);
    (err as ApiError & { code?: string }).code = data.code;
    if (res.status === 401 && !/^\/admin\/(login|status|me$)/.test(path) && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(SIGNED_OUT, { detail: data.message }));
    }
    throw err;
  }
  return data as T;
}

export const fileUrl = (path: string) => `${apiBase()}${path}`;

export const errOf = (e: unknown): Record<string, string> =>
  e instanceof ApiError && e.errors ? Object.fromEntries(Object.entries(e.errors).map(([k, v]) => [k, v[0]])) : {};
export const msgOf = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Please try again.");

/* ---------- formatting ---------- */

export const toDate = (s: unknown) => new Date(String(s).replace(" ", "T") + "Z");
export const when = (s: unknown, withTime = true) => {
  if (!s) return "—";
  const d = toDate(s);
  if (isNaN(+d)) return String(s);
  return d.toLocaleString("en-AU", withTime ? { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" } : { day: "numeric", month: "short", year: "numeric" });
};
export const ago = (s: unknown) => {
  if (!s) return "never";
  const m = Math.round((Date.now() - +toDate(s)) / 60000);
  if (isNaN(m)) return "";
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} h ago`;
  if (m < 10080) return `${Math.round(m / 1440)} d ago`;
  return when(s, false);
};
export const label = (s: string) => s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
export const initials = (s: unknown) =>
  String(s ?? "?")
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "?";
export const kb = (n: unknown) => (n ? `${Math.max(1, Math.round(Number(n) / 1024))} KB` : "");
export const metaOf = (v: unknown): [string, string][] => {
  if (!v) return [];
  try {
    return Object.entries(JSON.parse(String(v)) as Record<string, string>);
  } catch {
    return [];
  }
};
export const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};

export const can = (me: Me | null, perm: string) => !!me?.admin.permissions.includes(perm);

/** Password rules, the same as the API's: 12+ characters, upper and lower case, a number and a symbol. */
export const passwordChecks = (p: string) => [
  { ok: p.length >= 12, text: "12 characters or more" },
  { ok: /[a-z]/.test(p) && /[A-Z]/.test(p), text: "Upper and lower case letters" },
  { ok: /\d/.test(p), text: "A number" },
  { ok: /[^A-Za-z0-9]/.test(p), text: "A symbol, like ! # or %" },
];
