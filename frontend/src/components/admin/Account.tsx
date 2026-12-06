"use client";
import { useRef, useState, type FormEvent } from "react";
import { ago, call, errOf, msgOf, when, type Me, type View } from "./api";
import { Avatar, Btn, Field, Icon, useEntrance } from "./ui";

const AREA: Record<string, string> = {
  enquiries: "Enquiries",
  applications: "Applications",
  downloads: "Guide requests",
  subscribers: "Subscribers",
  team: "Team",
  activity: "Activity log",
};
const ACTION: Record<string, string> = { view: "see", edit: "update", delete: "delete", export: "export", cv: "open CVs", manage: "manage people", owners: "manage owners" };

/** Groups permission keys ("enquiries.view", "enquiries.edit"…) into one plain line per area. */
function access(perms: string[]) {
  const by: Record<string, string[]> = {};
  for (const p of perms) {
    const [area, act] = p.split(".");
    if (!area || !act) continue;
    (by[area] ??= []).push(ACTION[act] ?? act);
  }
  return Object.entries(by).map(([area, acts]) => ({ area: AREA[area] ?? area, acts }));
}

/** Your profile, what your role lets you do, and a summary of your sign-in security. */
export default function Account({ me, reload, toast, go }: { me: Me; reload: () => Promise<unknown>; toast: (s: string) => void; go: (v: View) => void }) {
  const scope = useRef<HTMLDivElement>(null);
  useEntrance(scope);
  const a = me.admin;
  const role = me.roles.find((r) => r.key === a.role);
  const [name, setName] = useState(a.name);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = name.trim();
    if (v.length < 2) return setErr("Enter your name (at least 2 characters).");
    if (/[<>]/.test(v)) return setErr("The name can't contain < or >.");
    setBusy(true);
    setErr("");
    try {
      const r = await call<{ message: string }>("/admin/me", { method: "PATCH", json: { name: v } });
      await reload();
      toast(r.message);
    } catch (x) {
      setErr(errOf(x).name ?? msgOf(x));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div ref={scope}>
      <div className="ad-head" data-in>
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="disp">My account</h1>
          <p className="lead">Your details, what your role lets you do, and how your sign-in is protected.</p>
        </div>
      </div>

      <div className="ad-secgrid">
        <section className="ad-panel" data-in>
          <header>
            <h2>Profile</h2>
          </header>
          <div className="ad-pad">
            <div className="ad-profile">
              <Avatar name={a.name} coral />
              <span>
                <b>{a.name}</b>
                <small>{a.email}</small>
              </span>
              <span className={`ad-role ${a.role}`}>{role?.label ?? a.role}</span>
            </div>
            <form onSubmit={save} noValidate>
              <Field label="Display name" hint="shown to your team and in the activity log" error={err}>
                <input name="name" value={name} maxLength={120} autoComplete="name" aria-invalid={!!err} onChange={(e) => (setName(e.target.value), setErr(""))} />
              </Field>
              <Field label="Email" hint="used to sign in; an owner or admin can change it">
                <input value={a.email} readOnly disabled />
              </Field>
              <div className="row end">
                <Btn className="sm" disabled={busy || name.trim() === a.name}>
                  {busy ? "Saving…" : "Save changes"}
                </Btn>
              </div>
            </form>
          </div>
        </section>

        <section className="ad-panel" data-in>
          <header>
            <h2>Sign-in &amp; security</h2>
            <button className="ad-link" onClick={() => go("security")}>
              Manage →
            </button>
          </header>
          <dl className="ad-dl ad-pad-dl">
            <dt>Two-step sign-in</dt>
            <dd>{a.two_factor ? <span className="ad-badge"><Icon name="check" size={16} /> On</span> : <span className="ad-badge off">Off · <button className="ad-link" onClick={() => go("security")}>turn it on</button></span>}</dd>
            <dt>Password</dt>
            <dd>{a.password_changed_at ? `Changed ${ago(a.password_changed_at)}` : "Not changed yet"}</dd>
            <dt>Last sign-in</dt>
            <dd>
              {when(a.last_login_at)}
              {a.last_login_ip ? <small>from {a.last_login_ip}</small> : null}
            </dd>
            <dt>This session</dt>
            <dd>
              Signed in {ago(me.session.signed_in_at)}
              <small>
                Ends {when(me.session.ends_at)}, or after {Math.round(me.session.idle_minutes / 60) >= 1 ? `${Math.round(me.session.idle_minutes / 60)} h` : `${me.session.idle_minutes} min`} without activity
              </small>
            </dd>
          </dl>
        </section>

        <section className="ad-panel span2" data-in>
          <header>
            <h2>What you can do</h2>
          </header>
          <div className="ad-pad">
            <p className="ad-note">
              <span className={`ad-role ${a.role}`}>{role?.label ?? a.role}</span> {role?.summary}
            </p>
            <ul className="ad-access">
              {access(a.permissions).map((g) => (
                <li key={g.area}>
                  <b>{g.area}</b>
                  <span>{g.acts.join(", ")}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
