"use client";
// First version of the admin panel (30 Nov, before the redesign). Unused; kept for reference.
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { apiBase, ApiError } from "@/lib/api";

/**
 * Admin panel (/admin), 30 Nov. Talks to the PHP API in public/api (same site, signed-in session cookie).
 * First visit: setup (needs the setup key from meriity-config.php) → then sign in.
 * Inboxes: Enquiries, Applications (with CV download), Subscribers, Downloads. Each has search, status filter,
 * an extra filter, paging, CSV export and a detail panel with status, internal note and delete.
 */

/* ---------------- API ---------------- */

async function call<T>(path: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {};
  const res = await fetch(`${apiBase()}${path}`, {
    credentials: "include",
    ...rest,
    headers: { "X-Requested-With": "meriity-admin", ...(json !== undefined ? { "Content-Type": "application/json" } : {}), ...rest.headers },
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message ?? `Request failed (${res.status})`, res.status, data.errors);
  return data as T;
}

type Row = Record<string, string | number | null>;
type Admin = { id: number; email: string; name: string; last_login_at: string | null; created_at: string };
type Stats = {
  enquiries: { new: number; week: number; total: number };
  applications: { new: number; week: number; total: number };
  subscribers: { week: number; total: number };
  downloads: { new: number; week: number; total: number };
  recent: { enquiries: Row[]; applications: Row[] };
};
type View = "dashboard" | "enquiries" | "applications" | "subscribers" | "downloads" | "settings";

/* ---------------- helpers ---------------- */

const when = (s: unknown, withTime = true) => {
  if (!s) return "—";
  const d = new Date(String(s).replace(" ", "T") + "Z");
  if (isNaN(+d)) return String(s);
  return d.toLocaleString("en-AU", withTime ? { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" } : { day: "numeric", month: "short", year: "numeric" });
};
const ago = (s: unknown) => {
  const d = new Date(String(s).replace(" ", "T") + "Z");
  const m = Math.round((Date.now() - +d) / 60000);
  if (isNaN(m)) return "";
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 1440) return `${Math.round(m / 60)} h ago`;
  if (m < 10080) return `${Math.round(m / 1440)} d ago`;
  return when(s, false);
};
const label = (s: string) => s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
const kb = (n: unknown) => (n ? `${Math.max(1, Math.round(Number(n) / 1024))} KB` : "");
const metaOf = (v: unknown): [string, string][] => {
  if (!v) return [];
  try {
    return Object.entries(JSON.parse(String(v)) as Record<string, string>);
  } catch {
    return [];
  }
};

const STATUS_TONE: Record<string, string> = {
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
const Pill = ({ s }: { s: string }) => <span className={`ad-pill ${STATUS_TONE[s] ?? "grey"}`}>{label(s)}</span>;

/* ---------------- inbox definitions ---------------- */

type Col = { k: string; label: string; render?: (r: Row) => ReactNode; cls?: string };
type Inbox = {
  key: Exclude<View, "dashboard" | "settings">;
  title: string;
  lead: string;
  filter: { k: string; label: string };
  cols: Col[];
  notes: boolean;
};

const person = (r: Row) => (
  <>
    <b>{r.name ?? r.first_name ?? r.email}</b>
    <small>{r.email}</small>
  </>
);

const INBOXES: Inbox[] = [
  {
    key: "enquiries",
    title: "Enquiries",
    lead: "Book a Growth Call and contact forms from every page.",
    filter: { k: "source", label: "All forms" },
    notes: true,
    cols: [
      { k: "name", label: "From", render: person, cls: "who" },
      { k: "company", label: "Business", render: (r) => r.company || r.website || "—" },
      { k: "message", label: "Message", render: (r) => <span className="ad-clip">{r.message || "—"}</span>, cls: "wide" },
      { k: "source", label: "Form", render: (r) => r.source || "—" },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: (r) => <span title={when(r.created_at)}>{ago(r.created_at)}</span> },
    ],
  },
  {
    key: "applications",
    title: "Applications",
    lead: "Job applications and talent network introductions from Careers.",
    filter: { k: "role", label: "All roles" },
    notes: true,
    cols: [
      { k: "name", label: "Applicant", render: person, cls: "who" },
      { k: "role", label: "Role", render: (r) => (r.kind === "talent" ? <>Talent network{r.area ? <small>{r.area}</small> : null}</> : r.role || "—") },
      { k: "location", label: "Location", render: (r) => r.location || "—" },
      { k: "cv_name", label: "CV", render: (r) => (r.cv_name ? "📎 Attached" : "—") },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: (r) => <span title={when(r.created_at)}>{ago(r.created_at)}</span> },
    ],
  },
  {
    key: "subscribers",
    title: "Subscribers",
    lead: "Growth Notes newsletter sign-ups.",
    filter: { k: "source", label: "All sources" },
    notes: false,
    cols: [
      { k: "email", label: "Email", render: (r) => <b>{r.email}</b>, cls: "who" },
      { k: "first_name", label: "First name", render: (r) => r.first_name || "—" },
      { k: "source", label: "Source", render: (r) => r.source || "—" },
      { k: "page", label: "Page", render: (r) => r.page || "—" },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Joined", render: (r) => <span title={when(r.created_at)}>{ago(r.created_at)}</span> },
    ],
  },
  {
    key: "downloads",
    title: "Guide downloads",
    lead: "Requests from Guides & Playbooks. Mark them sent once the guide is emailed.",
    filter: { k: "resource", label: "All guides" },
    notes: false,
    cols: [
      { k: "name", label: "From", render: person, cls: "who" },
      { k: "resource", label: "Guide", cls: "wide" },
      { k: "company", label: "Business", render: (r) => r.company || "—" },
      { k: "subscribed", label: "Growth Notes", render: (r) => (Number(r.subscribed) ? "Yes" : "No") },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: (r) => <span title={when(r.created_at)}>{ago(r.created_at)}</span> },
    ],
  },
];

/* ---------------- styles ---------------- */

const CSS = `
.stinger { display: none !important; }
html, body { background: #F2F2F3; }
.ad { --navy: #14305E; --ink: #111; --mute: #5A5664; --line: #E4E2E8; --coral: #EC565D; min-height: 100vh; color: var(--ink);
  font-family: var(--font-body-face), Inter, system-ui, sans-serif; font-size: 15px; }
.ad h1, .ad h2, .ad h3, .ad .disp { font-family: var(--font-display-face), 'Inter Tight', sans-serif; letter-spacing: -.02em; }
.ad button, .ad input, .ad select, .ad textarea { font: inherit; }
.ad a { color: inherit; }

/* auth screens */
.ad-auth { min-height: 100vh; display: grid; place-items: center; padding: 24px; background: radial-gradient(80% 60% at 85% 10%, #1C3D73 0%, #0E0E10 65%); }
.ad-card { width: 100%; max-width: 420px; padding: 34px 32px; border-radius: 24px; background: #fff; box-shadow: 0 40px 80px -30px rgba(0,0,0,.6); }
.ad-card img { height: 30px; width: auto; display: block; margin-bottom: 26px; }
.ad-card h1 { margin: 0 0 6px; font-size: 28px; font-weight: 900; }
.ad-card p.sub { margin: 0 0 22px; color: var(--mute); line-height: 1.5; }
.ad-field { display: grid; gap: 6px; margin-bottom: 14px; font-size: 13.5px; font-weight: 700; color: #2B2833; }
.ad-field input, .ad-field select, .ad-field textarea { width: 100%; min-height: 44px; padding: 10px 12px; border-radius: 10px; border: 1px solid #D6D3DD; background: #fff; color: var(--ink); font-weight: 500; }
.ad-field textarea { min-height: 110px; resize: vertical; line-height: 1.5; }
.ad-field input:focus, .ad-field select:focus, .ad-field textarea:focus, .ad-search:focus, .ad-select:focus { outline: 2px solid rgba(236,86,93,.35); border-color: var(--coral); }
.ad-field small { font-weight: 500; color: #C4323A; }
.ad-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 42px; padding: 0 18px; border-radius: 999px; border: 0; cursor: pointer;
  background: var(--coral); color: #fff; font-weight: 800; text-decoration: none; transition: background .2s; }
.ad-btn:hover { background: #D03C44; }
.ad-btn:disabled { opacity: .6; cursor: default; }
.ad-btn.ghost { background: #fff; color: var(--ink); border: 1px solid #D6D3DD; }
.ad-btn.ghost:hover { border-color: var(--ink); }
.ad-btn.danger { background: #fff; color: #C4323A; border: 1px solid #F1C6C8; }
.ad-btn.danger:hover { background: #FFF1F1; }
.ad-btn.full { width: 100%; }
.ad-msg { margin: 12px 0 0; padding: 10px 12px; border-radius: 10px; font-size: 14px; line-height: 1.45; background: #FFF1F1; color: #8A2328; }
.ad-msg.ok { background: #E8F7EE; color: #17643A; }

/* layout */
.ad-shell { display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr; min-height: 100vh; }
.ad-side { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: 8px; padding: 10px 14px; background: var(--navy); color: #fff; overflow-x: auto; }
.ad-side img { height: 24px; width: auto; flex: none; margin-right: 6px; }
.ad-nav { display: flex; gap: 4px; }
.ad-nav button { display: flex; align-items: center; gap: 8px; white-space: nowrap; padding: 9px 12px; border-radius: 10px; border: 0; background: none; color: #C7CFE0; font-weight: 700; cursor: pointer; }
.ad-nav button:hover { color: #fff; background: rgba(255,255,255,.06); }
.ad-nav button[aria-current="page"] { background: rgba(255,255,255,.12); color: #fff; }
.ad-nav .n { min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: var(--coral); color: #fff; font-size: 12px; display: grid; place-items: center; }
.ad-me { display: none; }
@media (min-width: 1024px) {
  .ad-shell { grid-template-columns: 248px minmax(0, 1fr); grid-template-rows: 1fr; }
  .ad-side { height: 100vh; flex-direction: column; align-items: stretch; gap: 0; padding: 24px 16px; overflow: visible; }
  .ad-side img { height: 28px; margin: 4px 8px 30px; }
  .ad-nav { flex-direction: column; }
  .ad-nav button { justify-content: space-between; padding: 11px 12px; font-size: 15px; }
  .ad-me { display: block; margin-top: auto; padding: 16px 10px 0; border-top: 1px solid rgba(255,255,255,.12); font-size: 13.5px; color: #C7CFE0; }
  .ad-me b { display: block; color: #fff; font-size: 14.5px; }
  .ad-me button { margin-top: 12px; padding: 0; border: 0; background: none; color: #FF8A8E; font-weight: 800; cursor: pointer; }
}
.ad-main { min-width: 0; padding: 26px 18px 60px; }
@media (min-width: 1024px) { .ad-main { padding: 36px 40px 80px; } }
.ad-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px 24px; margin-bottom: 22px; }
.ad-head h1 { margin: 0; font-size: clamp(26px, 3vw, 36px); font-weight: 900; }
.ad-head p { margin: 6px 0 0; color: var(--mute); }

/* dashboard */
.ad-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-bottom: 26px; }
@media (min-width: 1100px) { .ad-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.ad-stat { position: relative; padding: 20px; border-radius: 18px; background: #fff; border: 1px solid var(--line); text-align: left; cursor: pointer; transition: border-color .2s, transform .2s; }
.ad-stat:hover { border-color: var(--navy); }
.ad-stat small { display: block; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.ad-stat b { display: block; margin: 10px 0 4px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 40px; line-height: 1; font-weight: 900; color: var(--ink); }
.ad-stat span { font-size: 13.5px; color: var(--mute); }
.ad-stat .flag { position: absolute; top: 18px; right: 18px; padding: 3px 9px; border-radius: 999px; background: #FFF1F1; color: #C4323A; font-size: 12px; font-weight: 800; }
.ad-recent { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
@media (min-width: 1100px) { .ad-recent { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.ad-panel { border-radius: 18px; background: #fff; border: 1px solid var(--line); overflow: hidden; }
.ad-panel h2 { margin: 0; padding: 16px 20px; font-size: 18px; font-weight: 800; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: center; }
.ad-panel h2 button { border: 0; background: none; color: #C4323A; font-weight: 800; cursor: pointer; font-size: 14px; }
.ad-mini { list-style: none; margin: 0; padding: 0; }
.ad-mini li button { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding: 13px 20px; border: 0; border-bottom: 1px solid var(--line); background: none; text-align: left; cursor: pointer; }
.ad-mini li:last-child button { border-bottom: 0; }
.ad-mini li button:hover { background: #FAFAFB; }
.ad-mini b { font-weight: 700; }
.ad-mini small { grid-column: 1; color: var(--mute); font-size: 13px; }
.ad-mini .ad-pill { grid-row: 1 / span 2; grid-column: 2; align-self: center; }
.ad-empty { padding: 28px 20px; color: var(--mute); text-align: center; }

/* toolbar + table */
.ad-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 14px; }
.ad-search { flex: 1 1 240px; min-height: 42px; padding: 0 14px; border-radius: 999px; border: 1px solid #D6D3DD; background: #fff; }
.ad-select { min-height: 42px; padding: 0 12px; border-radius: 999px; border: 1px solid #D6D3DD; background: #fff; max-width: 240px; }
.ad-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.ad-chips button { padding: 7px 13px; border-radius: 999px; border: 1px solid #D6D3DD; background: #fff; font-size: 13.5px; font-weight: 700; color: var(--mute); cursor: pointer; }
.ad-chips button[aria-pressed="true"] { background: var(--navy); border-color: var(--navy); color: #fff; }
.ad-table-w { border-radius: 18px; background: #fff; border: 1px solid var(--line); overflow-x: auto; }
.ad-table { width: 100%; border-collapse: collapse; min-width: 820px; }
.ad-table th { position: sticky; top: 0; padding: 12px 16px; background: #FAFAFB; border-bottom: 1px solid var(--line); font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--mute); text-align: left; white-space: nowrap; }
.ad-table td { padding: 14px 16px; border-bottom: 1px solid var(--line); vertical-align: top; font-size: 14.5px; }
.ad-table tr:last-child td { border-bottom: 0; }
.ad-table tbody tr { cursor: pointer; transition: background .15s; }
.ad-table tbody tr:hover { background: #F7F8FB; }
.ad-table tbody tr.unread td:first-child { box-shadow: inset 3px 0 0 var(--coral); }
.ad-table tbody tr.unread b { font-weight: 800; }
.ad-table td.who b { display: block; font-weight: 700; }
.ad-table td small, .ad-table td.who small { display: block; margin-top: 2px; color: var(--mute); font-size: 13px; }
.ad-table td.wide { max-width: 360px; }
.ad-clip { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; color: #2B2833; }
.ad-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; color: var(--mute); font-size: 14px; }
.ad-pager div { display: flex; gap: 8px; }

.ad-pill { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 800; white-space: nowrap; }
.ad-pill.coral { background: #FFE5E6; color: #B42A31; }
.ad-pill.amber { background: #FFF1D6; color: #8A5A00; }
.ad-pill.blue { background: #E3ECFB; color: #1D4D9A; }
.ad-pill.green { background: #E2F5E9; color: #17643A; }
.ad-pill.grey { background: #EEEDF1; color: #5A5664; }

/* detail drawer */
.ad-scrim { position: fixed; inset: 0; z-index: 80; background: rgba(14,14,16,.45); animation: ad-fade .2s ease both; }
.ad-drawer { position: fixed; top: 0; right: 0; bottom: 0; z-index: 81; width: min(560px, 100%); display: flex; flex-direction: column; background: #fff; box-shadow: -30px 0 60px -30px rgba(0,0,0,.4);
  animation: ad-in .35s cubic-bezier(.16,1,.3,1) both; }
@keyframes ad-in { from { transform: translateX(40px); opacity: 0; } }
@keyframes ad-fade { from { opacity: 0; } }
.ad-dh { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 22px 24px; border-bottom: 1px solid var(--line); }
.ad-dh h2 { margin: 0; font-size: 22px; font-weight: 900; }
.ad-dh p { margin: 4px 0 0; color: var(--mute); font-size: 14px; }
.ad-x { flex: none; width: 38px; height: 38px; border-radius: 50%; border: 1px solid #D6D3DD; background: #fff; font-size: 18px; cursor: pointer; }
.ad-db { flex: 1; overflow-y: auto; padding: 20px 24px 28px; }
.ad-dl { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 10px 16px; margin: 0 0 22px; }
.ad-dl dt { font-size: 13px; font-weight: 700; color: var(--mute); }
.ad-dl dd { margin: 0; word-break: break-word; }
.ad-dl dd a { color: #1D4D9A; }
.ad-quote { margin: 0 0 22px; padding: 16px 18px; border-radius: 14px; background: #F2F2F3; white-space: pre-wrap; line-height: 1.6; }
.ad-sec { margin: 0 0 8px; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #C4323A; }
.ad-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
.ad-df { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; padding: 16px 24px; border-top: 1px solid var(--line); background: #FAFAFB; }

/* settings */
.ad-grid2 { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: start; }
@media (min-width: 1100px) { .ad-grid2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.ad-pad { padding: 20px; }
.ad-team { list-style: none; margin: 0; padding: 0; }
.ad-team li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 13px 20px; border-bottom: 1px solid var(--line); }
.ad-team li small { display: block; color: var(--mute); font-size: 13px; }
.ad-toast { position: fixed; left: 50%; bottom: 24px; z-index: 90; transform: translateX(-50%); padding: 12px 18px; border-radius: 12px; background: #111; color: #fff; font-weight: 700; box-shadow: 0 20px 40px -20px rgba(0,0,0,.5); animation: ad-fade .2s both; }
`;

/* ---------------- small pieces ---------------- */

function Field({ label: l, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="ad-field">
      {l}
      {children}
      {error ? <small>{error}</small> : null}
    </label>
  );
}

const errOf = (e: unknown) => (e instanceof ApiError && e.errors ? Object.fromEntries(Object.entries(e.errors).map(([k, v]) => [k, v[0]])) : {});
const msgOf = (e: unknown) =>
  e instanceof ApiError ? (e.status === 0 || e.status >= 500 ? e.message || "The server had a problem." : e.message) : "Can't reach the API. Check your connection, or that /api is uploaded.";

/* ---------------- auth screens ---------------- */

function AuthCard({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="ad-auth">
      <div className="ad-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/meriity-logo.png" alt="Meriity" />
        <h1>{title}</h1>
        <p className="sub">{sub}</p>
        {children}
      </div>
    </div>
  );
}

function Setup({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (f.password !== f.confirm) return setErrs({ confirm: "The passwords don't match." });
    setBusy(true);
    setErrs({});
    setMsg("");
    try {
      await call("/admin/setup", { method: "POST", json: { setupKey: f.setupKey, name: f.name, email: f.email, password: f.password } });
      onDone();
    } catch (x) {
      setErrs(errOf(x));
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthCard title="Set up the admin panel" sub="Create the first admin account. You'll need the setup key (MERIITY_SETUP_KEY in the server's meriity-api/.env).">
      <form onSubmit={submit}>
        <Field label="Setup key" error={errs.setupKey}>
          <input name="setupKey" type="password" required autoComplete="off" />
        </Field>
        <Field label="Your name" error={errs.name}>
          <input name="name" required autoComplete="name" />
        </Field>
        <Field label="Email" error={errs.email}>
          <input name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label="Password (at least 10 characters)" error={errs.password}>
          <input name="password" type="password" required minLength={10} autoComplete="new-password" />
        </Field>
        <Field label="Confirm password" error={errs.confirm}>
          <input name="confirm" type="password" required minLength={10} autoComplete="new-password" />
        </Field>
        <button className="ad-btn full" disabled={busy}>
          {busy ? "Creating…" : "Create admin account"}
        </button>
        {msg ? <p className="ad-msg">{msg}</p> : null}
      </form>
    </AuthCard>
  );
}

function Login({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setMsg("");
    try {
      await call("/admin/login", { method: "POST", json: { email: f.email, password: f.password } });
      onDone();
    } catch (x) {
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthCard title="Sign in" sub="Meriity admin: enquiries, applications and subscribers.">
      <form onSubmit={submit}>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="username" autoFocus />
        </Field>
        <Field label="Password">
          <input name="password" type="password" required autoComplete="current-password" />
        </Field>
        <button className="ad-btn full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {msg ? <p className="ad-msg">{msg}</p> : null}
      </form>
    </AuthCard>
  );
}

/* ---------------- dashboard ---------------- */

function Dashboard({ stats, go, open }: { stats: Stats | null; go: (v: View) => void; open: (v: Inbox["key"], id: number) => void }) {
  if (!stats) return <p className="ad-empty">Loading…</p>;
  const cards: { v: Inbox["key"]; k: string; n: number; sub: string; flag?: number }[] = [
    { v: "enquiries", k: "Enquiries", n: stats.enquiries.total, sub: `${stats.enquiries.week} this week`, flag: stats.enquiries.new },
    { v: "applications", k: "Applications", n: stats.applications.total, sub: `${stats.applications.week} this week`, flag: stats.applications.new },
    { v: "subscribers", k: "Subscribers", n: stats.subscribers.total, sub: `${stats.subscribers.week} new this week` },
    { v: "downloads", k: "Guide downloads", n: stats.downloads.total, sub: `${stats.downloads.week} this week`, flag: stats.downloads.new },
  ];
  return (
    <>
      <div className="ad-stats">
        {cards.map((c) => (
          <button key={c.v} className="ad-stat" onClick={() => go(c.v)}>
            {c.flag ? <span className="flag">{c.flag} new</span> : null}
            <small>{c.k}</small>
            <b>{c.n}</b>
            <span>{c.sub}</span>
          </button>
        ))}
      </div>
      <div className="ad-recent">
        {(
          [
            ["enquiries", "Latest enquiries", stats.recent.enquiries],
            ["applications", "Latest applications", stats.recent.applications],
          ] as [Inbox["key"], string, Row[]][]
        ).map(([v, t, rows]) => (
          <section className="ad-panel" key={v}>
            <h2>
              {t}
              <button onClick={() => go(v)}>View all →</button>
            </h2>
            {rows.length ? (
              <ul className="ad-mini">
                {rows.map((r) => (
                  <li key={String(r.id)}>
                    <button onClick={() => open(v, Number(r.id))}>
                      <b>{r.name}</b>
                      <Pill s={String(r.status)} />
                      <small>
                        {v === "enquiries" ? r.company || r.source || r.email : r.kind === "talent" ? "Talent network" : r.role} · {ago(r.created_at)}
                      </small>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ad-empty">Nothing yet.</p>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

/* ---------------- inbox list + detail ---------------- */

function InboxView({ box, openId, setOpenId, toast, refreshCounts }: { box: Inbox; openId: number | null; setOpenId: (id: number | null) => void; toast: (s: string) => void; refreshCounts: () => void }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: Row[]; total: number; per: number } | null>(null);
  const [facets, setFacets] = useState<{ statuses: string[]; filters: Record<string, string[]> } | null>(null);
  const [err, setErr] = useState("");
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [dq, setDq] = useState("");

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setDq(q), 300);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q]);

  const params = useMemo(() => {
    const p = new URLSearchParams();
    if (dq) p.set("q", dq);
    if (status) p.set("status", status);
    if (filter) p.set(box.filter.k, filter);
    return p;
  }, [dq, status, filter, box.filter.k]);

  useEffect(() => {
    call<{ statuses: string[]; filters: Record<string, string[]> }>(`/admin/${box.key}/facets`).then(setFacets, () => undefined);
  }, [box.key, tick]);

  useEffect(() => {
    let live = true;
    const p = new URLSearchParams(params);
    p.set("page", String(page));
    call<{ items: Row[]; total: number; per: number }>(`/admin/${box.key}?${p}`).then(
      (d) => live && (setData(d), setErr("")),
      (x) => live && setErr(msgOf(x)),
    );
    return () => {
      live = false;
    };
  }, [box.key, params, page, tick]);

  useEffect(() => setPage(1), [params]);

  const pages = data ? Math.max(1, Math.ceil(data.total / data.per)) : 1;
  const exportHref = `${apiBase()}/admin/${box.key}/export?${params}`;
  const changed = () => {
    setTick((t) => t + 1);
    refreshCounts();
  };

  return (
    <>
      <div className="ad-head">
        <div>
          <h1>{box.title}</h1>
          <p>{box.lead}</p>
        </div>
        <a className="ad-btn ghost" href={exportHref}>
          Export CSV
        </a>
      </div>
      <div className="ad-chips" role="group" aria-label="Status">
        {["", ...(facets?.statuses ?? [])].map((s) => (
          <button key={s || "all"} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s ? label(s) : "All"}
          </button>
        ))}
      </div>
      <div className="ad-tools">
        <input className="ad-search" type="search" placeholder="Search name, email, text…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        {facets?.filters[box.filter.k]?.length ? (
          <select className="ad-select" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label={box.filter.label}>
            <option value="">{box.filter.label}</option>
            {facets.filters[box.filter.k].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ) : null}
      </div>
      {err ? <p className="ad-msg">{err}</p> : null}
      <div className="ad-table-w" data-lenis-prevent>
        <table className="ad-table">
          <thead>
            <tr>
              {box.cols.map((c) => (
                <th key={c.k}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.items.map((r) => (
              <tr key={String(r.id)} className={r.status === "new" ? "unread" : undefined} onClick={() => setOpenId(Number(r.id))} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpenId(Number(r.id))}>
                {box.cols.map((c) => (
                  <td key={c.k} className={c.cls}>
                    {c.render ? c.render(r) : (r[c.k] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {data && !data.items.length ? <p className="ad-empty">{dq || status || filter ? "Nothing matches those filters." : "Nothing here yet."}</p> : null}
        {!data && !err ? <p className="ad-empty">Loading…</p> : null}
      </div>
      {data && data.total > data.per ? (
        <div className="ad-pager">
          <span>
            {data.total} in total · page {page} of {pages}
          </span>
          <div>
            <button className="ad-btn ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>
              ← Newer
            </button>
            <button className="ad-btn ghost" disabled={page >= pages} onClick={() => setPage(page + 1)}>
              Older →
            </button>
          </div>
        </div>
      ) : data ? (
        <p className="ad-pager">{data.total} in total</p>
      ) : null}
      {openId !== null ? <Detail box={box} id={openId} statuses={facets?.statuses ?? []} close={() => setOpenId(null)} changed={changed} toast={toast} /> : null}
    </>
  );
}

function Detail({ box, id, statuses, close, changed, toast }: { box: Inbox; id: number; statuses: string[]; close: () => void; changed: () => void; toast: (s: string) => void }) {
  const [r, setR] = useState<Row | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    call<{ item: Row }>(`/admin/${box.key}/${id}`).then(
      (d) => {
        setR(d.item);
        setNote(String(d.item.admin_note ?? ""));
      },
      (x) => setErr(msgOf(x)),
    );
  }, [box.key, id]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [close]);

  const patch = async (body: Record<string, string>, msg: string) => {
    setBusy(true);
    try {
      const d = await call<{ item: Row }>(`/admin/${box.key}/${id}`, { method: "PATCH", json: body });
      setR(d.item);
      changed();
      toast(msg);
    } catch (x) {
      setErr(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    if (!window.confirm("Delete this for good? This can't be undone.")) return;
    setBusy(true);
    try {
      await call(`/admin/${box.key}/${id}`, { method: "DELETE" });
      changed();
      toast("Deleted");
      close();
    } catch (x) {
      setErr(msgOf(x));
      setBusy(false);
    }
  };

  const fields: [string, ReactNode][] = r
    ? (
        [
          ["Email", r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : null],
          ["Phone", r.phone ? <a href={`tel:${String(r.phone).replace(/\s/g, "")}`}>{r.phone}</a> : null],
          ["Business", r.company],
          ["Website", r.website ? <a href={String(r.website).startsWith("http") ? String(r.website) : `https://${r.website}`} target="_blank" rel="noopener noreferrer">{r.website}</a> : null],
          ["Role", r.kind === "talent" ? "Talent network" : r.role],
          ["Area", r.area],
          ["Location", r.location],
          ["LinkedIn", r.linkedin ? <a href={String(r.linkedin)} target="_blank" rel="noopener noreferrer">{String(r.linkedin).replace(/^https?:\/\/(www\.)?/, "")}</a> : null],
          ["Guide", r.resource],
          ["Growth Notes", r.subscribed !== undefined ? (Number(r.subscribed) ? "Subscribed" : "No") : null],
          ["First name", r.first_name],
          ["Form", r.source],
          ["Page", r.page],
          ...metaOf(r.meta).map(([k, v]) => [k, v] as [string, ReactNode]),
          ["Received", when(r.created_at)],
        ] as [string, ReactNode][]
      ).filter(([, v]) => v !== null && v !== undefined && v !== "")
    : [];

  const replySubject = box.key === "applications" ? `Your application to Meriity` : box.key === "downloads" ? `Your guide: ${r?.resource ?? ""}` : "Thanks for getting in touch";

  return (
    <>
      <div className="ad-scrim" onClick={close} />
      <aside className="ad-drawer" role="dialog" aria-modal="true" aria-label={String(r?.name ?? r?.email ?? "Details")} data-lenis-prevent>
        <div className="ad-dh">
          <div>
            <h2>{r ? r.name ?? r.email : "Loading…"}</h2>
            {r ? <p>{box.title.replace(/s$/, "")} #{String(r.id)}</p> : null}
          </div>
          <button className="ad-x" onClick={close} aria-label="Close">
            ×
          </button>
        </div>
        <div className="ad-db">
          {err ? <p className="ad-msg">{err}</p> : null}
          {r ? (
            <>
              <div className="ad-actions">
                {r.email ? (
                  <a className="ad-btn" href={`mailto:${r.email}?subject=${encodeURIComponent(replySubject)}`}>
                    Reply by email
                  </a>
                ) : null}
                {box.key === "applications" && r.cv_name ? (
                  <>
                    <a className="ad-btn ghost" href={`${apiBase()}/admin/applications/${id}/cv?inline=1`} target="_blank" rel="noopener">
                      Open CV
                    </a>
                    <a className="ad-btn ghost" href={`${apiBase()}/admin/applications/${id}/cv`}>
                      Download ({kb(r.cv_size)})
                    </a>
                  </>
                ) : null}
              </div>

              {r.message || r.note ? (
                <>
                  <p className="ad-sec">{box.key === "applications" ? "Their note" : "Message"}</p>
                  <p className="ad-quote">{String(r.message ?? r.note)}</p>
                </>
              ) : null}

              <p className="ad-sec">Details</p>
              <dl className="ad-dl">
                {fields.map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="ad-sec">Status</p>
              <div className="ad-chips">
                {statuses.map((s) => (
                  <button key={s} aria-pressed={r.status === s} disabled={busy} onClick={() => r.status !== s && patch({ status: s }, `Marked ${label(s).toLowerCase()}`)}>
                    {label(s)}
                  </button>
                ))}
              </div>

              {box.notes ? (
                <>
                  <p className="ad-sec" style={{ marginTop: 18 }}>
                    Internal note
                  </p>
                  <Field label="Only the Meriity team sees this.">
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Called on Tuesday, sending a proposal Friday." />
                  </Field>
                  <button className="ad-btn ghost" disabled={busy || note === String(r.admin_note ?? "")} onClick={() => patch({ admin_note: note }, "Note saved")}>
                    Save note
                  </button>
                </>
              ) : null}
            </>
          ) : null}
        </div>
        <div className="ad-df">
          <button className="ad-btn danger" onClick={remove} disabled={busy || !r}>
            Delete
          </button>
          <button className="ad-btn ghost" onClick={close}>
            Close
          </button>
        </div>
      </aside>
    </>
  );
}

/* ---------------- settings ---------------- */

function Settings({ me, toast }: { me: Admin; toast: (s: string) => void }) {
  const [team, setTeam] = useState<Admin[]>([]);
  const [pwErr, setPwErr] = useState<Record<string, string>>({});
  const [pwMsg, setPwMsg] = useState("");
  const [addErr, setAddErr] = useState<Record<string, string>>({});
  const [addMsg, setAddMsg] = useState("");
  const load = useCallback(() => call<{ items: Admin[] }>("/admin/admins").then((d) => setTeam(d.items), () => undefined), []);
  useEffect(() => {
    load();
  }, [load]);

  const changePw = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setPwErr({});
    setPwMsg("");
    if (f.password !== f.confirm) return setPwErr({ confirm: "The new passwords don't match." });
    try {
      await call("/admin/password", { method: "POST", json: { current: f.current, password: f.password } });
      form.reset();
      toast("Password changed");
    } catch (x) {
      setPwErr(errOf(x));
      setPwMsg(msgOf(x));
    }
  };
  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setAddErr({});
    setAddMsg("");
    try {
      await call("/admin/admins", { method: "POST", json: f });
      form.reset();
      toast("Admin added");
      load();
    } catch (x) {
      setAddErr(errOf(x));
      setAddMsg(msgOf(x));
    }
  };
  const removeAdmin = async (a: Admin) => {
    if (!window.confirm(`Remove ${a.name}'s access?`)) return;
    try {
      await call(`/admin/admins/${a.id}`, { method: "DELETE" });
      toast("Admin removed");
      load();
    } catch (x) {
      toast(msgOf(x));
    }
  };

  return (
    <>
      <div className="ad-head">
        <div>
          <h1>Settings</h1>
          <p>Your password and who else can sign in.</p>
        </div>
      </div>
      <div className="ad-grid2">
        <section className="ad-panel">
          <h2>Change password</h2>
          <form className="ad-pad" onSubmit={changePw}>
            <Field label="Current password" error={pwErr.current}>
              <input name="current" type="password" required autoComplete="current-password" />
            </Field>
            <Field label="New password (at least 10 characters)" error={pwErr.password}>
              <input name="password" type="password" required minLength={10} autoComplete="new-password" />
            </Field>
            <Field label="Confirm new password" error={pwErr.confirm}>
              <input name="confirm" type="password" required minLength={10} autoComplete="new-password" />
            </Field>
            <button className="ad-btn">Change password</button>
            {pwMsg && !Object.keys(pwErr).length ? <p className="ad-msg">{pwMsg}</p> : null}
          </form>
        </section>
        <section className="ad-panel">
          <h2>Team</h2>
          <ul className="ad-team">
            {team.map((a) => (
              <li key={a.id}>
                <span>
                  <b>
                    {a.name}
                    {a.id === me.id ? " (you)" : ""}
                  </b>
                  <small>
                    {a.email} · last signed in {a.last_login_at ? ago(a.last_login_at) : "never"}
                  </small>
                </span>
                {a.id !== me.id ? (
                  <button className="ad-btn danger" onClick={() => removeAdmin(a)}>
                    Remove
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
          <form className="ad-pad" onSubmit={add}>
            <p className="ad-sec">Add someone</p>
            <Field label="Name" error={addErr.name}>
              <input name="name" required />
            </Field>
            <Field label="Email" error={addErr.email}>
              <input name="email" type="email" required />
            </Field>
            <Field label="Temporary password (at least 10 characters)" error={addErr.password}>
              <input name="password" type="text" required minLength={10} autoComplete="off" />
            </Field>
            <button className="ad-btn">Add admin</button>
            {addMsg && !Object.keys(addErr).length ? <p className="ad-msg">{addMsg}</p> : null}
          </form>
        </section>
      </div>
    </>
  );
}

/* ---------------- app ---------------- */

export default function AdminAppV1() {
  const [phase, setPhase] = useState<"loading" | "offline" | "setup" | "closed" | "login" | "in">("loading");
  const [offline, setOffline] = useState("");
  const [migrated, setMigrated] = useState(true);
  const [me, setMe] = useState<Admin | null>(null);
  const [view, setView] = useState<View>("dashboard");
  const [openId, setOpenId] = useState<number | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = useCallback((s: string) => {
    setToastMsg(s);
    if (toastT.current) clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastMsg(""), 2400);
  }, []);

  const boot = useCallback(async () => {
    try {
      const st = await call<{ installed: boolean; setupOpen: boolean; migrated?: boolean }>("/admin/status");
      setMigrated(st.migrated !== false);
      if (!st.installed) return setPhase(st.setupOpen ? "setup" : "closed");
      try {
        const d = await call<{ admin: Admin }>("/admin/me");
        setMe(d.admin);
        setPhase("in");
      } catch {
        setPhase("login");
      }
    } catch (x) {
      setOffline(msgOf(x));
      setPhase("offline");
    }
  }, []);

  const loadStats = useCallback(() => {
    call<Stats>("/admin/stats").then(setStats, (x) => {
      if (x instanceof ApiError && x.status === 401) setPhase("login");
    });
  }, []);

  useEffect(() => {
    boot();
  }, [boot]);
  useEffect(() => {
    if (phase !== "in") return;
    loadStats();
    const t = setInterval(loadStats, 60000); // new enquiries show up without a reload
    return () => clearInterval(t);
  }, [phase, loadStats]);

  // Remember the open section in the URL hash (#enquiries, #applications…), so a refresh stays put.
  useEffect(() => {
    const h = window.location.hash.slice(1) as View;
    if (["dashboard", "enquiries", "applications", "subscribers", "downloads", "settings"].includes(h)) setView(h);
  }, []);
  const go = (v: View) => {
    setOpenId(null);
    setView(v);
    window.history.replaceState(null, "", `#${v}`);
    window.scrollTo(0, 0);
  };

  const logout = async () => {
    await call("/admin/logout", { method: "POST" }).catch(() => undefined);
    setMe(null);
    setPhase("login");
  };

  let body: ReactNode = null;
  if (phase === "loading") body = <div className="ad-auth" />;
  else if (phase === "offline")
    body = (
      <AuthCard title="Can't reach the API" sub={offline}>
        <p className="ad-msg">Check that the site&apos;s api folder is uploaded and the Laravel app (meriity-api) is installed with its .env, then try again.</p>
        <button className="ad-btn full" style={{ marginTop: 14 }} onClick={() => (setPhase("loading"), boot())}>
          Try again
        </button>
      </AuthCard>
    );
  else if (phase === "setup") body = <Setup onDone={boot} />;
  else if (phase === "closed")
    body = (
      /* <AuthCard title="Setup is switched off" sub="No admin account exists yet and the setup key is empty. Add a setup_key to meriity-config.php on the server, then reload this page." > */
      <AuthCard
        title={migrated ? "Setup is switched off" : "The database isn't set up yet"}
        sub={
          migrated
            ? "No admin account exists yet and the setup key is empty. Set MERIITY_SETUP_KEY in meriity-api/.env on the server, then reload this page."
            : "Run php artisan migrate in meriity-api on the server (over SSH), then reload this page."
        }
      >
        <span />
      </AuthCard>
    );
  else if (phase === "login") body = <Login onDone={boot} />;
  else if (me) {
    const box = INBOXES.find((b) => b.key === view);
    const badge = (v: View) => (v === "enquiries" ? stats?.enquiries.new : v === "applications" ? stats?.applications.new : v === "downloads" ? stats?.downloads.new : 0);
    body = (
      <div className="ad-shell">
        <aside className="ad-side">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/meriity-logo.png" alt="Meriity" style={{ filter: "brightness(0) invert(1)" }} />
          <nav className="ad-nav" aria-label="Admin">
            {(
              [
                ["dashboard", "Dashboard"],
                ["enquiries", "Enquiries"],
                ["applications", "Applications"],
                ["subscribers", "Subscribers"],
                ["downloads", "Downloads"],
                ["settings", "Settings"],
              ] as [View, string][]
            ).map(([v, t]) => (
              <button key={v} aria-current={view === v ? "page" : undefined} onClick={() => go(v)}>
                {t}
                {badge(v) ? <span className="n">{badge(v)}</span> : null}
              </button>
            ))}
            <button className="ad-mob-out" onClick={logout} style={{ color: "#FF8A8E" }}>
              Sign out
            </button>
          </nav>
          <div className="ad-me">
            <b>{me.name}</b>
            {me.email}
            <br />
            <button onClick={logout}>Sign out</button>
          </div>
        </aside>
        <main className="ad-main">
          {view === "dashboard" ? (
            <>
              <div className="ad-head">
                <div>
                  <h1>Hi {me.name.split(" ")[0]}</h1>
                  <p>Here&apos;s what has come in through the website.</p>
                </div>
                <a className="ad-btn ghost" href="/" target="_blank" rel="noopener">
                  View site ↗
                </a>
              </div>
              <Dashboard
                stats={stats}
                go={go}
                open={(v, id) => {
                  go(v);
                  setOpenId(id);
                }}
              />
            </>
          ) : view === "settings" ? (
            <Settings me={me} toast={toast} />
          ) : box ? (
            <InboxView key={box.key} box={box} openId={openId} setOpenId={setOpenId} toast={toast} refreshCounts={loadStats} />
          ) : null}
        </main>
      </div>
    );
  }

  return (
    <div className="ad" data-lenis-prevent>
      <style dangerouslySetInnerHTML={{ __html: CSS + "@media (min-width: 1024px) { .ad-mob-out { display: none !important; } }" }} />
      {body}
      {toastMsg ? (
        <div className="ad-toast" role="status">
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}
