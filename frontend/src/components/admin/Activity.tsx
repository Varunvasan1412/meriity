"use client";
import { useEffect, useRef, useState } from "react";
import { ago, call, msgOf, when, type Admin } from "./api";
import { Icon, Pager, statusLabel, useEntrance } from "./ui";

type Entry = {
  id: number;
  action: string;
  subject_type: string | null;
  subject_id: number | null;
  details: Record<string, unknown> | null;
  ip: string | null;
  user_agent: string | null;
  created_at: string;
  admin: { id: number; name: string; email: string } | null;
};

const GROUPS = [
  ["", "Everything"],
  ["auth", "Sign-ins & security"],
  ["record", "Changes to entries"],
  ["team", "Team changes"],
  ["export", "Exports"],
  ["cv", "CVs opened"],
] as const;

const inboxName: Record<string, string> = { enquiries: "enquiry", applications: "application", subscribers: "subscriber", downloads: "guide request", admin: "account" };

/** One readable line per log entry. */
function describe(e: Entry): { text: string; icon: string; tone?: "bad" | "good" } {
  const d = (e.details ?? {}) as Record<string, unknown>;
  const thing = `${inboxName[e.subject_type ?? ""] ?? e.subject_type ?? ""} #${e.subject_id ?? ""}`;
  switch (e.action) {
    case "auth.login":
      return { text: `Signed in${d.two_factor ? " with two-step sign-in" : ""}`, icon: "user", tone: "good" };
    case "auth.login_failed":
      return { text: `Failed sign-in attempt${d.email ? ` for ${d.email}` : ""}`, icon: "alert", tone: "bad" };
    case "auth.login_blocked":
      return { text: "Tried to sign in to a switched-off account", icon: "alert", tone: "bad" };
    case "auth.2fa_failed":
      return { text: "Entered a wrong two-step code", icon: "alert", tone: "bad" };
    case "auth.logout":
      return { text: "Signed out", icon: "out" };
    case "auth.password_changed":
      return { text: "Changed their password", icon: "key" };
    case "subscriber.unsubscribed":
      return { text: `${d.email ?? "A subscriber"} unsubscribed from Growth Notes${d.reason ? ` ("${d.reason}")` : ""}`, icon: "subscribers", tone: "bad" };
    case "auth.profile_updated":
      return { text: `Changed their name${d.to ? ` to ${d.to}` : ""}`, icon: "user" };
    case "auth.sessions_revoked":
      return { text: "Signed out their other sessions", icon: "out" };
    case "auth.2fa_enabled":
      return { text: "Turned on two-step sign-in", icon: "security", tone: "good" };
    case "auth.2fa_disabled":
      return { text: "Turned off two-step sign-in", icon: "security", tone: "bad" };
    case "auth.2fa_recovery_regenerated":
      return { text: "Made new recovery codes", icon: "key" };
    case "auth.recovery_code_used":
      return { text: `Signed in with a recovery code (${d.left} left)`, icon: "key", tone: "bad" };
    case "auth.setup":
      return { text: "Set up the admin panel", icon: "security", tone: "good" };
    case "auth.setup_failed":
      return { text: "Setup attempted with a wrong key", icon: "alert", tone: "bad" };
    case "team.created":
      return { text: `Added ${d.email} as ${statusLabel(String(d.role))}`, icon: "team" };
    case "team.updated": {
      const b = (d.before ?? {}) as Record<string, unknown>;
      const a = (d.after ?? {}) as Record<string, unknown>;
      const bits = [b.role !== a.role ? `role ${statusLabel(String(b.role))} → ${statusLabel(String(a.role))}` : "", b.is_active !== a.is_active ? (a.is_active ? "switched on" : "switched off") : "", b.name !== a.name ? `renamed to ${a.name}` : ""].filter(Boolean);
      return { text: `Changed account #${e.subject_id}: ${bits.join(", ") || "no change"}`, icon: "team" };
    }
    case "team.password_reset":
      return { text: `Reset the password of account #${e.subject_id}${d.two_factor_reset ? " and its two-step sign-in" : ""}`, icon: "key" };
    case "team.deleted":
      return { text: `Removed ${d.email}`, icon: "trash", tone: "bad" };
    case "record.updated": {
      const b = (d.before ?? {}) as Record<string, unknown>;
      const a = (d.after ?? {}) as Record<string, unknown>;
      if ("status" in a) return { text: `Marked ${thing} as ${statusLabel(String(a.status))} (was ${statusLabel(String(b.status))})`, icon: "edit" };
      return { text: `Updated the note on ${thing}`, icon: "edit" };
    }
    case "record.deleted":
      return { text: `Deleted ${thing}${d.name ? ` (${d.name})` : ""}`, icon: "trash", tone: "bad" };
    case "export":
      return { text: `Exported ${e.subject_type} to CSV`, icon: "downloads" };
    case "cv.viewed":
      return { text: `Opened the CV of ${d.name ?? `application #${e.subject_id}`}`, icon: "file" };
    default:
      return { text: e.action, icon: "activity" };
  }
}

export default function Activity() {
  const scope = useRef<HTMLDivElement>(null);
  const [group, setGroup] = useState("");
  const [who, setWho] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: Entry[]; total: number; per: number } | null>(null);
  const [team, setTeam] = useState<Admin[]>([]);
  const [err, setErr] = useState("");
  useEntrance(scope);

  useEffect(() => {
    call<{ items: Admin[] }>("/admin/team").then((d) => setTeam(d.items), () => undefined);
  }, []);
  useEffect(() => setPage(1), [group, who]);
  useEffect(() => {
    const p = new URLSearchParams({ page: String(page) });
    if (group) p.set("group", group);
    if (who) p.set("admin", who);
    call<{ items: Entry[]; total: number; per: number }>(`/admin/activity?${p}`).then((d) => (setData(d), setErr("")), (x) => setErr(msgOf(x)));
  }, [group, who, page]);


  return (
    <div ref={scope}>
      <div className="ad-head" data-in>
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="disp">Activity</h1>
          <p className="lead">Every sign-in, failed attempt, change, deletion, export and CV opened, with who did it and from where.</p>
        </div>
      </div>
      <div className="ad-tabs" data-in>
        {GROUPS.map(([k, l]) => (
          <button key={k || "all"} aria-pressed={group === k} onClick={() => setGroup(k)}>
            {l}
          </button>
        ))}
      </div>
      {team.length ? (
        <div className="ad-tools" data-in>
          <select className="ad-select" value={who} onChange={(e) => setWho(e.target.value)} aria-label="Person">
            <option value="">Everyone</option>
            {team.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      {err ? <p className="ad-msg">{err}</p> : null}
      <section className="ad-panel" data-in>
        {data?.items.length ? (
          <ul className="ad-tl">
            {data.items.map((e) => {
              const d = describe(e);
              return (
                <li key={e.id}>
                  <span className={`ic${d.tone ? ` ${d.tone}` : ""}`}>
                    <Icon name={d.icon} />
                  </span>
                  <span>
                    {e.action === "subscriber.unsubscribed" ? <b>{d.text}</b> : <><b>{e.admin?.name ?? "Someone (not signed in)"}</b> · {d.text}</>}
                    <small>
                      {e.ip ?? ""}
                      {e.user_agent ? ` · ${e.user_agent.replace(/\s*\(.*?\)\s*/g, " ").slice(0, 70)}` : ""}
                    </small>
                  </span>
                  <time dateTime={e.created_at} title={when(e.created_at)}>
                    {ago(e.created_at)}
                  </time>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="ad-empty">{data ? "Nothing logged yet." : "Loading…"}</p>
        )}
      </section>
      {data ? <Pager page={page} per={data.per} total={data.total} onPage={(n) => (setPage(n), window.scrollTo({ top: 0, behavior: "smooth" }))} /> : null}
    </div>
  );
}
