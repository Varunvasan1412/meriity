"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import BlurReveal from "@/components/motion/BlurReveal";
import { call, errOf, msgOf } from "./api";
import { Btn, Field, Mark, Orbs, PasswordChecks, PasswordInput, useEntrance } from "./ui";

/** The site's dark hero on the left (headline, what's inside), the form on a white card on the right. */
export function AuthLayout({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useEntrance(scope);
  return (
    <div className="ad-auth" ref={scope}>
      <Orbs />
      <Mark />
      <div className="ad-auth-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/meriity-logo.png" alt="Meriity" width={374} height={126} data-in />
        <div>
          <p className="eyebrow light" data-in>
            Meriity admin
          </p>
          <BlurReveal as="h1" className="disp" immediate>
            <span>
              Every enquiry. <span className="red">One place.</span>
            </span>
          </BlurReveal>
          <p data-in>Enquiries, applications, guide requests and Growth Notes sign-ups from the website, ready to act on.</p>
        </div>
        <ul className="ad-auth-list" data-in>
          <li>Two-step sign-in</li>
          <li>Roles for every team member</li>
          <li>Every change logged</li>
          <li>CVs kept private</li>
        </ul>
      </div>
      <div className="ad-auth-form">{children}</div>
    </div>
  );
}

function Card({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="ad-card" data-in>
      <h2 className="disp">{title}</h2>
      <p className="sub">{sub}</p>
      {children}
    </div>
  );
}

export function Setup({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [pw, setPw] = useState("");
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
    <AuthLayout>
      <Card title="Set up the admin panel" sub="Create the first account (it becomes the owner). You'll need the setup key, MERIITY_SETUP_KEY in the server's meriity-api/.env.">
        <form onSubmit={submit} noValidate>
          <Field label="Setup key" error={errs.setupKey}>
            <PasswordInput name="setupKey" required autoComplete="off" />
          </Field>
          <Field label="Your name" error={errs.name}>
            <input name="name" required autoComplete="name" />
          </Field>
          <Field label="Email" error={errs.email}>
            <input name="email" type="email" required autoComplete="email" />
          </Field>
          <Field label="Password" error={errs.password}>
            <PasswordInput name="password" required autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          </Field>
          <PasswordChecks value={pw} />
          <Field label="Confirm password" error={errs.confirm}>
            <PasswordInput name="confirm" required autoComplete="new-password" />
          </Field>
          <Btn className="full" disabled={busy} arrow>
            {busy ? "Creating…" : "Create owner account"}
          </Btn>
          {msg && !Object.keys(errs).length ? <p className="ad-msg">{msg}</p> : null}
        </form>
      </Card>
    </AuthLayout>
  );
}

export function Login({ onDone, notice }: { onDone: () => void; notice?: string }) {
  const [step, setStep] = useState<"password" | "code">("password");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [recovery, setRecovery] = useState(false);

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!f.email || !f.password) return setMsg("Enter your email and password.");
    setBusy(true);
    setMsg("");
    try {
      const r = await call<{ twoFactor?: boolean }>("/admin/login", { method: "POST", json: { email: f.email, password: f.password } });
      if (r.twoFactor) setStep("code");
      else onDone();
    } catch (x) {
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  const verify = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code") || "").trim();
    if (!code) return setMsg(recovery ? "Enter one of your recovery codes." : "Enter the 6-digit code.");
    setBusy(true);
    setMsg("");
    try {
      await call("/admin/login/2fa", { method: "POST", json: { code } });
      onDone();
    } catch (x) {
      const c = (x as { code?: string }).code;
      if (c === "restart") setStep("password");
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };

  if (step === "code")
    return (
      <AuthLayout>
        <Card title="Two-step sign-in" sub={recovery ? "Enter one of the recovery codes you saved when you turned two-step sign-in on. Each works once." : "Open your authenticator app and enter the 6-digit code for Meriity Admin."}>
          <form onSubmit={verify} noValidate key={recovery ? "r" : "c"}>
            <Field label={recovery ? "Recovery code" : "6-digit code"} className="code">
              <input name="code" inputMode={recovery ? "text" : "numeric"} autoComplete="one-time-code" maxLength={recovery ? 9 : 7} autoFocus placeholder={recovery ? "XXXX-XXXX" : "000000"} />
            </Field>
            <Btn className="full" disabled={busy} arrow>
              {busy ? "Checking…" : "Verify and sign in"}
            </Btn>
            {msg ? <p className="ad-msg">{msg}</p> : null}
            <p style={{ margin: "18px 0 0", display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <button type="button" className="ad-link" onClick={() => (setRecovery(!recovery), setMsg(""))}>
                {recovery ? "Use the app code instead" : "Lost your phone? Use a recovery code"}
              </button>
              <button type="button" className="ad-link" onClick={() => (setStep("password"), setMsg(""))}>
                ← Back
              </button>
            </p>
          </form>
        </Card>
      </AuthLayout>
    );

  return (
    <AuthLayout>
      <Card title="Sign in" sub="Welcome back. Sign in to see what's come in through the website.">
        {notice ? <p className="ad-msg info" style={{ margin: "0 0 18px" }}>{notice}</p> : null}
        <form onSubmit={signIn} noValidate>
          <Field label="Email">
            <input name="email" type="email" required autoComplete="username" autoFocus />
          </Field>
          <Field label="Password">
            <PasswordInput name="password" required autoComplete="current-password" />
          </Field>
          <Btn className="full" disabled={busy} arrow>
            {busy ? "Signing in…" : "Sign in"}
          </Btn>
          {msg ? <p className="ad-msg">{msg}</p> : null}
        </form>
      </Card>
    </AuthLayout>
  );
}

/** Shown after an owner/admin set a temporary password: nothing else works until a new one is chosen. */
export function ForcePassword({ name, onDone, onSignOut }: { name: string; onDone: () => void; onSignOut: () => void }) {
  const [busy, setBusy] = useState(false);
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [pw, setPw] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (f.password !== f.confirm) return setErrs({ confirm: "The new passwords don't match." });
    setBusy(true);
    setErrs({});
    setMsg("");
    try {
      await call("/admin/password", { method: "POST", json: { current: f.current, password: f.password } });
      onDone();
    } catch (x) {
      setErrs(errOf(x));
      setMsg(msgOf(x));
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthLayout>
      <Card title={`Welcome, ${name.split(" ")[0]}`} sub="You signed in with a temporary password. Choose your own to continue.">
        <form onSubmit={submit} noValidate>
          <Field label="Temporary password" error={errs.current}>
            <PasswordInput name="current" required autoComplete="current-password" />
          </Field>
          <Field label="New password" error={errs.password}>
            <PasswordInput name="password" required autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          </Field>
          <PasswordChecks value={pw} />
          <Field label="Confirm new password" error={errs.confirm}>
            <PasswordInput name="confirm" required autoComplete="new-password" />
          </Field>
          <Btn className="full" disabled={busy} arrow>
            {busy ? "Saving…" : "Save and continue"}
          </Btn>
          {msg && !Object.keys(errs).length ? <p className="ad-msg">{msg}</p> : null}
          <p style={{ margin: "16px 0 0" }}>
            <button type="button" className="ad-link" onClick={onSignOut}>
              Sign out
            </button>
          </p>
        </form>
      </Card>
    </AuthLayout>
  );
}

export function Notice({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) {
  return (
    <AuthLayout>
      <Card title={title} sub={sub}>
        {action}
      </Card>
    </AuthLayout>
  );
}
