"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ago, call, can, errOf, msgOf, type Admin, type Me } from "./api";
import { Avatar, Btn, Field, Icon, IconBtn, Modal, Pager, PasswordChecks, PasswordInput, makePassword, useEntrance } from "./ui";

const PER = 10;

/** Who can sign in, and what each role may do. */
export default function Team({ me, toast }: { me: Me; toast: (s: string) => void }) {
  const scope = useRef<HTMLDivElement>(null);
  const [team, setTeam] = useState<Admin[] | null>(null);
  const [err, setErr] = useState("");
  const [adding, setAdding] = useState(false);
  const [resetting, setResetting] = useState<Admin | null>(null);
  const [removing, setRemoving] = useState<Admin | null>(null);
  const [rolesOpen, setRolesOpen] = useState(false);
  const [q, setQ] = useState("");
  const [roleF, setRoleF] = useState("");
  const [page, setPage] = useState(1);
  const ownerPowers = can(me, "team.owners");
  useEntrance(scope, [!!team]);

  const load = useCallback(() => call<{ items: Admin[] }>("/admin/team").then((d) => setTeam(d.items), (x) => setErr(msgOf(x))), []);
  useEffect(() => {
    load();
  }, [load]);

  const update = async (a: Admin, body: Partial<Admin>, msg: string) => {
    try {
      await call(`/admin/team/${a.id}`, { method: "PATCH", json: body });
      toast(msg);
      load();
    } catch (x) {
      toast(msgOf(x));
    }
  };
  const lockedOut = (a: Admin) => a.id === me.admin.id || (a.role === "owner" && !ownerPowers);
  const roleLabel = (k: string) => me.roles.find((r) => r.key === k)?.label ?? k;

  // Search and role filter run in the browser (the whole team comes in one request); 10 people a page.
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (team ?? []).filter((a) => (!roleF || a.role === roleF) && (!t || a.name.toLowerCase().includes(t) || a.email.toLowerCase().includes(t)));
  }, [team, q, roleF]);
  useEffect(() => setPage(1), [q, roleF]);
  const pages = Math.max(1, Math.ceil(shown.length / PER));
  const rows = shown.slice((Math.min(page, pages) - 1) * PER, Math.min(page, pages) * PER);

  return (
    <div ref={scope}>
      <div className="ad-head" data-in>
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="disp">Team &amp; roles</h1>
          <p className="lead">Who can sign in, and what they can do. New people choose their own password the first time they sign in.</p>
        </div>
        <div className="acts">
          <Btn className="ghost" onClick={() => setRolesOpen(true)}>
            <Icon name="info" size={18} /> What each role can do
          </Btn>
          <Btn arrow onClick={() => setAdding(true)}>
            Add someone
          </Btn>
        </div>
      </div>

      <div className="ad-tools" data-in>
        <label className="ad-search">
          <Icon name="search" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email" aria-label="Search the team" />
        </label>
        <select className="ad-select" value={roleF} onChange={(e) => setRoleF(e.target.value)} aria-label="Filter by role">
          <option value="">All roles</option>
          {me.roles.map((r) => (
            <option key={r.key} value={r.key}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {err ? <p className="ad-msg">{err}</p> : null}
      <div className="ad-table-w" data-lenis-prevent data-in>
        <table className="ad-table">
          <thead>
            <tr>
              <th>Person</th>
              <th>Role</th>
              <th>Two-step</th>
              <th>Last sign-in</th>
              <th>Status</th>
              <th className="ad-th-acts">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id} style={{ cursor: "default", opacity: a.is_active ? 1 : 0.55 }}>
                <td>
                  <span className="who">
                    <Avatar name={a.name} sm coral={a.id === me.admin.id} />
                    <span>
                      <b>
                        {a.name}
                        {a.id === me.admin.id ? " (you)" : ""}
                      </b>
                      <small>{a.email}</small>
                    </span>
                  </span>
                </td>
                <td>
                  {lockedOut(a) ? (
                    <span className={`ad-role ${a.role}`}>{roleLabel(a.role)}</span>
                  ) : (
                    <select className={`ad-rolesel ${a.role}`} value={a.role} aria-label={`Role for ${a.name}`} title="Change role" onChange={(e) => update(a, { role: e.target.value }, `${a.name} is now ${roleLabel(e.target.value)}`)}>
                      {me.roles
                        .filter((r) => r.key !== "owner" || ownerPowers)
                        .map((r) => (
                          <option key={r.key} value={r.key}>
                            {r.label}
                          </option>
                        ))}
                    </select>
                  )}
                </td>
                <td>{a.two_factor ? <span className="ad-badge"><Icon name="check" size={16} /> On</span> : <span className="ad-badge off">Off</span>}</td>
                <td>
                  {ago(a.last_login_at)}
                  {a.must_change_password ? <small>Waiting for first sign-in</small> : null}
                </td>
                <td>{a.is_active ? <span className="ad-pill green">Active</span> : <span className="ad-pill grey">Switched off</span>}</td>
                <td className="ad-team-acts">
                  {lockedOut(a) ? (
                    <span className="ad-na" title={a.id === me.admin.id ? "Manage your own account in My account" : "Only an owner can change an owner"}>
                      —
                    </span>
                  ) : (
                    <span>
                      <IconBtn icon="key" label="Reset password" onClick={() => setResetting(a)} />
                      <IconBtn
                        icon="power"
                        tone={a.is_active ? undefined : "on"}
                        label={a.is_active ? "Switch off (pause access)" : "Switch on"}
                        onClick={() => update(a, { is_active: !a.is_active }, a.is_active ? `${a.name} switched off` : `${a.name} switched on`)}
                      />
                      <IconBtn icon="trash" tone="danger" label="Remove" onClick={() => setRemoving(a)} />
                    </span>
                  )}
                </td>
                {/* Before 30 Nov (late): three stacked text links, "Reset password", "Switch off/on", "Remove", in a column with no heading. */}
              </tr>
            ))}
          </tbody>
        </table>
        {!team && !err ? <p className="ad-empty">Loading…</p> : null}
        {team && !shown.length ? (
          <p className="ad-empty">
            <b>No one matches</b>
            Try a different name, email or role.
          </p>
        ) : null}
      </div>
      <Pager page={Math.min(page, pages)} per={PER} total={shown.length} onPage={setPage} noun={shown.length === 1 ? "person" : "people"} />

      {/* The role legend used to sit under the table ("What each role can do"), out of sight with 10+ people. It now opens
          from the button beside "Add someone" (RolesInfo below). Previous markup:
      <p className="eyebrow" style={{ margin: "34px 0 12px" }}>What each role can do</p>
      <ul className="ad-roles">
        {me.roles.map((r) => (
          <li key={r.key} className="rise" data-in>
            <span className={`ad-role ${r.key}`}>{r.label}</span>
            <span>{r.summary}</span>
          </li>
        ))}
      </ul>
      */}
      {rolesOpen ? (
        <Modal title="What each role can do" sub="Pick the smallest role that lets someone do their job. You can change it at any time from the Role column." onClose={() => setRolesOpen(false)} wide>
          <ul className="ad-rolelist">
            {me.roles.map((r) => (
              <li key={r.key}>
                <span className={`ad-role ${r.key}`}>{r.label}</span>
                <span>{r.summary}</span>
              </li>
            ))}
          </ul>
        </Modal>
      ) : null}

      {adding ? <AddPerson me={me} onClose={() => setAdding(false)} onDone={(m) => (setAdding(false), toast(m), load())} /> : null}
      {resetting ? <ResetPassword who={resetting} onClose={() => setResetting(null)} onDone={(m) => (setResetting(null), toast(m), load())} /> : null}
      {removing ? (
        <Modal title={`Remove ${removing.name}?`} sub="They won't be able to sign in any more. Their past activity stays in the log. To pause access instead, switch the account off." onClose={() => setRemoving(null)}>
          <div className="row">
            <Btn className="ghost" onClick={() => setRemoving(null)}>
              Cancel
            </Btn>
            <Btn
              onClick={async () => {
                try {
                  await call(`/admin/team/${removing.id}`, { method: "DELETE" });
                  toast(`${removing.name} removed`);
                  load();
                } catch (x) {
                  toast(msgOf(x));
                }
                setRemoving(null);
              }}
            >
              Remove
            </Btn>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}

function AddPerson({ me, onClose, onDone }: { me: Me; onClose: () => void; onDone: (msg: string) => void }) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setErrs({});
    setMsg("");
    try {
      const r = await call<{ message: string }>("/admin/team", { method: "POST", json: f });
      onDone(r.message);
    } catch (x) {
      setErrs(errOf(x));
      setMsg(msgOf(x));
      setBusy(false);
    }
  };
  return (
    <Modal title="Add someone" sub="Give them a temporary password (send it to them separately). They'll choose their own when they first sign in." onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <Field label="Name" error={errs.name}>
          <input name="name" required autoComplete="off" />
        </Field>
        <Field label="Email" error={errs.email}>
          <input name="email" type="email" required autoComplete="off" />
        </Field>
        <Field label="Role" error={errs.role}>
          <select name="role" defaultValue="editor">
            {me.roles
              .filter((r) => r.key !== "owner" || can(me, "team.owners"))
              .map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label}: {r.summary}
                </option>
              ))}
          </select>
        </Field>
        <TempPassword value={pw} onChange={setPw} error={errs.password} />
        {msg && !Object.keys(errs).length ? <p className="ad-msg">{msg}</p> : null}
        <div className="row">
          <Btn type="button" className="ghost" onClick={onClose}>
            Cancel
          </Btn>
          <Btn disabled={busy} arrow>
            {busy ? "Adding…" : "Add"}
          </Btn>
        </div>
      </form>
    </Modal>
  );
}

function ResetPassword({ who, onClose, onDone }: { who: Admin; onClose: () => void; onDone: (msg: string) => void }) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setErrs({});
    setMsg("");
    try {
      const r = await call<{ message: string }>(`/admin/team/${who.id}/reset-password`, { method: "POST", json: { password: fd.get("password"), reset_two_factor: !!fd.get("reset2fa") } });
      onDone(r.message);
    } catch (x) {
      setErrs(errOf(x));
      setMsg(msgOf(x));
      setBusy(false);
    }
  };
  return (
    <Modal title={`Reset ${who.name}'s password`} sub="They'll be signed out everywhere and must choose a new password with this temporary one." onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <TempPassword value={pw} onChange={setPw} error={errs.password} />
        {who.two_factor ? (
          <label style={{ display: "flex", gap: 10, alignItems: "center", margin: "0 0 16px", fontSize: 14.5 }}>
            <input type="checkbox" name="reset2fa" /> Also switch off their two-step sign-in (if they lost their phone)
          </label>
        ) : null}
        {msg && !Object.keys(errs).length ? <p className="ad-msg">{msg}</p> : null}
        <div className="row">
          <Btn type="button" className="ghost" onClick={onClose}>
            Cancel
          </Btn>
          <Btn disabled={busy}>{busy ? "Saving…" : "Reset password"}</Btn>
        </div>
      </form>
    </Modal>
  );
}

/** Temporary password box: shown by default (it has to be passed on), with "Generate" and "Copy". */
function TempPassword({ value, onChange, error }: { value: string; onChange: (v: string) => void; error?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <Field label="Temporary password" error={error}>
        <PasswordInput name="password" shown required autoComplete="new-password" value={value} aria-invalid={!!error} onChange={(e) => onChange(e.target.value)} />
      </Field>
      <p className="ad-pwtools">
        <button type="button" className="ad-link" onClick={() => onChange(makePassword())}>
          <Icon name="refresh" size={15} /> Generate a strong one
        </button>
        {value ? (
          <button type="button" className="ad-link" onClick={() => navigator.clipboard?.writeText(value).then(() => (setCopied(true), setTimeout(() => setCopied(false), 1600)), () => undefined)}>
            {copied ? "Copied ✓" : "Copy"}
          </button>
        ) : null}
      </p>
      <PasswordChecks value={value} />
    </>
  );
}
