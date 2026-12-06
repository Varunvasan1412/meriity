"use client";
import { useRef, useState, type FormEvent } from "react";
import { ago, call, errOf, msgOf, when, type Me } from "./api";
import { Btn, CopyBtn, Field, Icon, Modal, PasswordChecks, PasswordInput, useEntrance } from "./ui";
import { qrPath } from "./qr";

/** Your password, two-step sign-in and sessions. */
export default function Security({ me, reload, toast }: { me: Me; reload: () => void; toast: (s: string) => void }) {
  const scope = useRef<HTMLDivElement>(null);
  useEntrance(scope);
  const a = me.admin;
  return (
    <div ref={scope}>
      <div className="ad-head" data-in>
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="disp">Security</h1>
          <p className="lead">
            Signed in as {a.name} ({a.email}), role: {me.roles.find((r) => r.key === a.role)?.label ?? a.role}.
          </p>
        </div>
      </div>
      <div className="ad-secgrid">
        <TwoFactor on={a.two_factor} reload={reload} toast={toast} />
        <ChangePassword changedAt={a.password_changed_at} toast={toast} />
        <Sessions me={me} toast={toast} />
      </div>
    </div>
  );
}

function TwoFactor({ on, reload, toast }: { on: boolean; reload: () => void; toast: (s: string) => void }) {
  const [setup, setSetup] = useState<{ secret: string; uri: string } | null>(null);
  const [codes, setCodes] = useState<string[] | null>(null);
  const [ask, setAsk] = useState<"disable" | "codes" | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setErr("");
    try {
      setSetup(await call<{ secret: string; uri: string }>("/admin/2fa/start", { method: "POST" }));
    } catch (x) {
      setErr(msgOf(x));
    }
  };
  const confirm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const r = await call<{ recoveryCodes: string[] }>("/admin/2fa/confirm", { method: "POST", json: { code: new FormData(e.currentTarget).get("code") } });
      setSetup(null);
      setCodes(r.recoveryCodes);
      reload();
    } catch (x) {
      setErr(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  const withPassword = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") || "");
    setBusy(true);
    setErr("");
    try {
      if (ask === "disable") {
        await call("/admin/2fa/disable", { method: "POST", json: { password } });
        toast("Two-step sign-in is off");
        reload();
      } else {
        const r = await call<{ recoveryCodes: string[] }>("/admin/2fa/recovery", { method: "POST", json: { password } });
        setCodes(r.recoveryCodes);
      }
      setAsk(null);
    } catch (x) {
      setErr(msgOf(x));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="ad-panel" data-in>
      <header>
        <h2>Two-step sign-in</h2>
      </header>
      <div className="ad-pad">
        <div className={`ad-state${on ? " on" : ""}`}>
          <span className="ic">
            <Icon name={on ? "check" : "lock"} />
          </span>
          <span>
            <b>{on ? "On" : "Off"}</b>
            <span>{on ? "Signing in needs your password and a code from your phone." : "Add a code from your phone to every sign-in, so a leaked password isn't enough."}</span>
          </span>
        </div>

        {codes ? (
          <>
            <p className="ad-sec">Your recovery codes</p>
            <p style={{ margin: "0 0 10px", color: "var(--mute)", lineHeight: 1.55 }}>
              Save these somewhere safe (a password manager is ideal). Each one signs you in once if you lose your phone. They won&apos;t be shown again.
            </p>
            <div className="ad-codes">
              {codes.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <CopyBtn text={codes.join("\n")} label="Copy codes" />
              <Btn className="sm" onClick={() => setCodes(null)}>
                I&apos;ve saved them
              </Btn>
            </div>
          </>
        ) : setup ? (
          <form onSubmit={confirm} noValidate>
            <ol className="ad-steps">
              <li>Open an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password…).</li>
              {/* <li>Add an account by entering this key, or <a href={setup.uri}>open it in your app</a> on this device:</li> */}
              <li>Scan this code with the app. (No camera? Enter the key under it instead.)</li>
            </ol>
            <QrCode text={setup.uri} />
            <code className="ad-key">{setup.secret}</code>
            <ol className="ad-steps" start={3}>
              <li>Type the 6-digit code the app shows.</li>
            </ol>
            <Field label="6-digit code" className="code">
              <input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} autoFocus placeholder="000000" />
            </Field>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn disabled={busy} arrow>
                {busy ? "Checking…" : "Turn on"}
              </Btn>
              <Btn type="button" className="ghost" onClick={() => setSetup(null)}>
                Cancel
              </Btn>
            </div>
          </form>
        ) : on ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn className="ghost sm" onClick={() => setAsk("codes")}>
              New recovery codes
            </Btn>
            <Btn className="danger sm" onClick={() => setAsk("disable")}>
              Turn off
            </Btn>
          </div>
        ) : (
          <Btn arrow onClick={start}>
            Set up two-step sign-in
          </Btn>
        )}
        {err && !ask ? <p className="ad-msg">{err}</p> : null}
      </div>

      {ask ? (
        <Modal
          title={ask === "disable" ? "Turn off two-step sign-in?" : "Make new recovery codes?"}
          sub={ask === "disable" ? "Signing in will only need your password again. Confirm with your password." : "Your old recovery codes stop working. Confirm with your password."}
          onClose={() => (setAsk(null), setErr(""))}
        >
          <form onSubmit={withPassword} noValidate>
            <Field label="Your password">
              <PasswordInput name="password" required autoComplete="current-password" />
            </Field>
            {err ? <p className="ad-msg" style={{ marginTop: 0 }}>{err}</p> : null}
            <div className="row">
              <Btn type="button" className="ghost" onClick={() => (setAsk(null), setErr(""))}>
                Cancel
              </Btn>
              <Btn disabled={busy}>{ask === "disable" ? "Turn off" : "Make new codes"}</Btn>
            </div>
          </form>
        </Modal>
      ) : null}
    </section>
  );
}

function ChangePassword({ changedAt, toast }: { changedAt: string | null; toast: (s: string) => void }) {
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setErrs({});
    setMsg("");
    if (f.password !== f.confirm) return setErrs({ confirm: "The new passwords don't match." });
    setBusy(true);
    try {
      const r = await call<{ message: string }>("/admin/password", { method: "POST", json: { current: f.current, password: f.password } });
      form.reset();
      setPw("");
      toast(r.message);
    } catch (x) {
      setErrs(errOf(x));
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="ad-panel tall" data-in>
      <header>
        <h2>Password</h2>
        <span style={{ fontSize: 13.5, color: "var(--mute)" }}>{changedAt ? `Changed ${ago(changedAt)}` : ""}</span>
      </header>
      <form className="ad-pad" onSubmit={submit} noValidate>
        <Field label="Current password" error={errs.current}>
          <PasswordInput name="current" required autoComplete="current-password" />
        </Field>
        <Field label="New password" error={errs.password}>
          <PasswordInput name="password" required autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
        </Field>
        <PasswordChecks value={pw} />
        <Field label="Confirm new password" error={errs.confirm}>
          <PasswordInput name="confirm" required autoComplete="new-password" />
        </Field>
        <Btn disabled={busy}>{busy ? "Saving…" : "Change password"}</Btn>
        {msg && !Object.keys(errs).length ? <p className="ad-msg">{msg}</p> : null}
      </form>
    </section>
  );
}

function Sessions({ me, toast }: { me: Me; toast: (s: string) => void }) {
  const [ask, setAsk] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErr("");
    try {
      const r = await call<{ message: string }>("/admin/sessions/revoke", { method: "POST", json: { password: new FormData(e.currentTarget).get("password") } });
      setAsk(false);
      toast(r.message);
    } catch (x) {
      setErr(msgOf(x));
    }
  };
  return (
    <section className="ad-panel" data-in>
      <header>
        <h2>Sessions</h2>
      </header>
      <div className="ad-pad">
        <dl className="ad-dl" style={{ marginBottom: 18 }}>
          <dt>This session</dt>
          <dd>Signed in {when(me.session.signed_in_at)}</dd>
          <dt>Ends</dt>
          <dd>{when(me.session.ends_at)}, or after {me.session.idle_minutes / 60} hours without activity</dd>
          <dt>Last sign-in from</dt>
          <dd>{me.admin.last_login_ip ?? "—"}</dd>
        </dl>
        <p style={{ margin: "0 0 14px", color: "var(--mute)", lineHeight: 1.55 }}>Signed in on a shared or lost device? Sign out everywhere else. This session stays signed in.</p>
        <Btn className="ghost" onClick={() => setAsk(true)}>
          <Icon name="out" size={18} /> Sign out other sessions
        </Btn>
      </div>
      {ask ? (
        <Modal title="Sign out everywhere else?" sub="Confirm with your password." onClose={() => setAsk(false)}>
          <form onSubmit={submit} noValidate>
            <Field label="Your password">
              <PasswordInput name="password" required autoComplete="current-password" />
            </Field>
            {err ? <p className="ad-msg" style={{ marginTop: 0 }}>{err}</p> : null}
            <div className="row">
              <Btn type="button" className="ghost" onClick={() => setAsk(false)}>
                Cancel
              </Btn>
              <Btn>Sign out others</Btn>
            </div>
          </form>
        </Modal>
      ) : null}
    </section>
  );
}

/** The authenticator setup link as a QR code (drawn here, never sent anywhere). */
function QrCode({ text }: { text: string }) {
  let qr: { d: string; size: number } | null = null;
  try {
    qr = qrPath(text);
  } catch {
    return null; // too long to draw: the key below still works
  }
  return (
    <div className="ad-qr">
      <svg viewBox={`0 0 ${qr.size} ${qr.size}`} role="img" aria-label="QR code for your authenticator app" shapeRendering="crispEdges">
        <rect width={qr.size} height={qr.size} fill="#fff" />
        <path d={qr.d} fill="#0E0E10" />
      </svg>
    </div>
  );
}
