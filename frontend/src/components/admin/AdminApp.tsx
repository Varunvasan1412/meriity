"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { call, can, msgOf, SIGNED_OUT, type InboxKey, type Me, type Stats, type View } from "./api";
import { ADMIN_CSS } from "./styles";
import { gsap, EASE } from "@/lib/gsap";
import { Avatar, Btn, Icon, Modal } from "./ui";
import { ForcePassword, Login, Notice, Setup } from "./AuthScreens";
import Dashboard from "./Dashboard";
import { INBOXES, InboxView } from "./Inbox";
import Team from "./Team";
import Security from "./Security";
import Activity from "./Activity";
import Account from "./Account";

/**
 * Admin panel (/admin), redesigned 30 Nov in the website's theme, on the Laravel API (demo.meriity.com/api/admin).
 * The first version is kept in AdminAppV1.tsx.
 *
 * Flow: status → setup (first owner) | sign-in (+ two-step code) → forced password change if a temporary password was
 * set → the panel. What each person sees follows their role's permissions (the API enforces the same rules).
 */

const NAV: { group: string; items: { v: View; label: string; icon: string; perm?: string }[] }[] = [
  { group: "Overview", items: [{ v: "dashboard", label: "Dashboard", icon: "dashboard" }] },
  {
    group: "Inbox",
    items: [
      { v: "enquiries", label: "Enquiries", icon: "enquiries", perm: "enquiries.view" },
      { v: "applications", label: "Applications", icon: "applications", perm: "applications.view" },
      { v: "downloads", label: "Guide requests", icon: "downloads", perm: "downloads.view" },
      { v: "subscribers", label: "Subscribers", icon: "subscribers", perm: "subscribers.view" },
    ],
  },
  {
    group: "Admin",
    items: [
      { v: "team", label: "Team & roles", icon: "team", perm: "team.manage" },
      { v: "activity", label: "Activity", icon: "activity", perm: "activity.view" },
      { v: "security", label: "Security", icon: "security" },
    ],
  },
];
const VIEWS: View[] = ["dashboard", "enquiries", "applications", "subscribers", "downloads", "team", "activity", "security", "account"];

type Phase = "loading" | "offline" | "unmigrated" | "setup" | "closed" | "login" | "in";

export default function AdminApp() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [offline, setOffline] = useState("");
  const [notice, setNotice] = useState("");
  const [me, setMe] = useState<Me | null>(null);
  const [view, setView] = useState<View>("dashboard");
  const [openId, setOpenId] = useState<number | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const toastT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [askOut, setAskOut] = useState(false);

  const toast = useCallback((s: string) => {
    setToastMsg(s);
    if (toastT.current) clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastMsg(""), 2800);
  }, []);

  const loadMe = useCallback(async () => {
    const d = await call<Me>("/admin/me");
    setMe(d);
    return d;
  }, []);

  const boot = useCallback(async () => {
    try {
      const st = await call<{ installed: boolean; setupOpen: boolean; migrated?: boolean }>("/admin/status");
      if (st.migrated === false) return setPhase("unmigrated");
      if (!st.installed) return setPhase(st.setupOpen ? "setup" : "closed");
      try {
        await loadMe();
        setPhase("in");
      } catch {
        setPhase("login");
      }
    } catch (x) {
      setOffline(msgOf(x));
      setPhase("offline");
    }
  }, [loadMe]);

  const loadStats = useCallback(() => {
    call<Stats>("/admin/stats").then(setStats, () => undefined);
  }, []);

  useEffect(() => {
    boot();
  }, [boot]);

  // The API ended the session (idle, revoked, switched off…): back to sign-in, with the reason.
  useEffect(() => {
    const onOut = (e: Event) => {
      setMe(null);
      setStats(null);
      setNotice(String((e as CustomEvent).detail || "Please sign in again."));
      setPhase("login");
    };
    window.addEventListener(SIGNED_OUT, onOut);
    return () => window.removeEventListener(SIGNED_OUT, onOut);
  }, []);

  const ready = phase === "in" && !!me && !me.admin.must_change_password;
  useEffect(() => {
    if (!ready) return;
    loadStats();
    const t = setInterval(loadStats, 60000);
    return () => clearInterval(t);
  }, [ready, loadStats]);

  // The open section lives in the URL hash (#enquiries…), so a refresh stays put.
  useEffect(() => {
    const h = window.location.hash.slice(1) as View;
    if (VIEWS.includes(h)) setView(h);
  }, []);
  const go = (v: View) => {
    setOpenId(null);
    setView(v);
    window.history.replaceState(null, "", `#${v}`);
    window.scrollTo({ top: 0 });
  };

  // The browser tab names the open section.
  useEffect(() => {
    const t = view === "account" ? "My account" : NAV.flatMap((g) => g.items).find((i) => i.v === view)?.label;
    document.title = phase === "in" && t ? `${t} · Meriity admin` : "Meriity admin";
  }, [view, phase]);

  const logout = async () => {
    setAskOut(false);
    await call("/admin/logout", { method: "POST" }).catch(() => undefined);
    setMe(null);
    setStats(null);
    setNotice("");
    setPhase("login");
  };

  let body: ReactNode = null;
  if (phase === "loading") body = <div className="ad-auth" />;
  else if (phase === "offline")
    body = (
      <Notice
        title="Can't reach the API"
        sub={`${offline} Check that the site's api folder is uploaded and the Laravel app (meriity-api) is installed with its .env.`}
        action={
          <Btn className="full" arrow onClick={() => (setPhase("loading"), boot())}>
            Try again
          </Btn>
        }
      />
    );
  else if (phase === "unmigrated") body = <Notice title="The database isn't set up yet" sub="Run php artisan migrate in meriity-api on the server (over SSH), then reload this page." />;
  else if (phase === "closed") body = <Notice title="Setup is switched off" sub="No admin account exists yet and the setup key is empty. Set MERIITY_SETUP_KEY in meriity-api/.env on the server, then reload this page." />;
  else if (phase === "setup") body = <Setup onDone={boot} />;
  else if (phase === "login") body = <Login notice={notice} onDone={() => (setNotice(""), boot())} />;
  else if (me && me.admin.must_change_password) body = <ForcePassword name={me.admin.name} onDone={() => loadMe().then(() => toast("Password saved. Welcome!"))} onSignOut={() => setAskOut(true)} />;
  else if (me) {
    const box = INBOXES.find((b) => b.key === view);
    const allowed = (perm?: string) => !perm || can(me, perm);
    const current = NAV.flatMap((g) => g.items).find((i) => i.v === view);
    const safeView: View = view === "account" ? "account" : current && allowed(current.perm) ? view : "dashboard";
    const badge = (v: View) => (v === "enquiries" ? stats?.enquiries?.new : v === "applications" ? stats?.applications?.new : v === "downloads" ? stats?.downloads?.new : 0) || 0;
    const roleLabel = me.roles.find((r) => r.key === me.admin.role)?.label ?? me.admin.role;
    const counts = (k: InboxKey) => (k === "enquiries" ? stats?.enquiries?.byStatus : k === "applications" ? stats?.applications?.byStatus : undefined);

    body = (
      <div className="ad-shell">
        <aside className="ad-side">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/brand/meriity-logo.png" alt="Meriity" width={374} height={126} />
          <nav className="ad-nav" aria-label="Admin">
            {NAV.map((g) => {
              const items = g.items.filter((i) => allowed(i.perm));
              if (!items.length) return null;
              return (
                <div key={g.group} style={{ display: "contents" }}>
                  <p>{g.group}</p>
                  {items.map((i) => (
                    <button key={i.v} aria-current={safeView === i.v ? "page" : undefined} onClick={() => go(i.v)}>
                      <Icon name={i.icon} />
                      {i.label}
                      {badge(i.v) ? <span className="n">{badge(i.v)}</span> : null}
                    </button>
                  ))}
                </div>
              );
            })}
            {/* Before 30 Nov (late) phones had a "Sign out" item at the end of the nav; it now lives in the profile menu.
            <button className="ad-mob-out" onClick={logout}><Icon name="out" /> Sign out</button> */}
          </nav>
          <ProfileMenu me={me} roleLabel={roleLabel} current={safeView} go={go} onSignOut={() => setAskOut(true)} />
          {/* Before 30 Nov (late): name and role, with "Security" and "Sign out" text buttons always showing under it.
          <div className="ad-me">
          <div className="who">
          <Avatar name={me.admin.name} coral />
          <span>
          <b>{me.admin.name}</b>
          <small>
          {roleLabel} · {me.admin.two_factor ? "two-step on" : "two-step off"}
          </small>
          </span>
          </div>
          <div className="row">
          <button onClick={() => go("security")}>Security</button>
          <button className="out" onClick={logout}>
          Sign out
          </button>
          </div>
          </div>
          */}
        </aside>
        <main className="ad-main">
          {!me.admin.two_factor && (me.admin.role === "owner" || me.admin.role === "admin") && safeView !== "security" ? (
            <div className="ad-banner">
              <span>
                <b>Protect your account.</b> As {me.admin.role === "owner" ? "an owner" : "an admin"}, turn on two-step sign-in so a leaked password isn&apos;t enough to get in.
              </span>
              <Btn className="sm dark" onClick={() => go("security")} arrow>
                Set it up
              </Btn>
            </div>
          ) : null}
          {safeView === "dashboard" ? (
            <Dashboard
              me={me}
              stats={stats}
              go={go}
              open={(v, id) => {
                go(v);
                setOpenId(id);
              }}
            />
          ) : safeView === "team" ? (
            <Team me={me} toast={toast} />
          ) : safeView === "activity" ? (
            <Activity />
          ) : safeView === "account" ? (
            <Account me={me} reload={loadMe} toast={toast} go={go} />
          ) : safeView === "security" ? (
            <Security me={me} reload={() => loadMe()} toast={toast} />
          ) : box ? (
            <InboxView key={box.key} me={me} box={box} counts={counts(box.key)} openId={openId} setOpenId={setOpenId} toast={toast} refreshCounts={loadStats} />
          ) : null}
        </main>
      </div>
    );
  }

  return (
    <div className="ad" data-lenis-prevent>
      <style dangerouslySetInnerHTML={{ __html: ADMIN_CSS }} />
      {body}
      {askOut ? (
        <Modal title="Sign out?" sub="You'll need your password (and your two-step code, if it's on) to sign back in." onClose={() => setAskOut(false)}>
          <div className="row">
            <Btn className="ghost" onClick={() => setAskOut(false)}>
              Stay signed in
            </Btn>
            <Btn onClick={logout}>Sign out</Btn>
          </div>
        </Modal>
      ) : null}
      {toastMsg ? (
        <div className="ad-toast" role="status">
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}

/** The person at the foot of the sidebar (top right on phones); click to open My account, Security and Sign out. */
function ProfileMenu({ me, roleLabel, current, go, onSignOut }: { me: Me; roleLabel: string; current: View; go: (v: View) => void; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const items = () => Array.from(menu.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]") ?? []);
    items()[0]?.focus();
    if (menu.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.fromTo(menu.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: EASE });
    const down = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const l = items();
        const i = l.indexOf(document.activeElement as HTMLButtonElement);
        l[(i + (e.key === "ArrowDown" ? 1 : -1) + l.length) % l.length]?.focus();
      }
    };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const pick = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  return (
    <div className="ad-me" ref={root}>
      {open ? (
        <div className="ad-menu" role="menu" aria-label="Your account" ref={menu}>
          <div className="hd">
            <b>{me.admin.name}</b>
            <small>{me.admin.email}</small>
          </div>
          <button role="menuitem" aria-current={current === "account" ? "page" : undefined} onClick={() => pick(() => go("account"))}>
            <Icon name="user" size={18} /> My account
          </button>
          <button role="menuitem" aria-current={current === "security" ? "page" : undefined} onClick={() => pick(() => go("security"))}>
            <Icon name="security" size={18} /> Security
            {!me.admin.two_factor ? <span className="warn">Two-step off</span> : null}
          </button>
          <hr />
          <button role="menuitem" className="out" onClick={() => pick(onSignOut)}>
            <Icon name="out" size={18} /> Sign out
          </button>
        </div>
      ) : null}
      <button ref={btn} className="who" aria-haspopup="menu" aria-expanded={open} aria-label={`${me.admin.name}, account menu`} onClick={() => setOpen(!open)}>
        <Avatar name={me.admin.name} coral />
        <span className="txt">
          <b>{me.admin.name}</b>
          <small>
            {roleLabel} · {me.admin.two_factor ? "two-step on" : "two-step off"}
          </small>
        </span>
        <span className="chev">
          <Icon name="chev" size={16} />
        </span>
      </button>
    </div>
  );
}
