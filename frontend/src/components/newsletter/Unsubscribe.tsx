"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, EASE } from "@/lib/gsap";
import { apiBase, ApiError } from "@/lib/api";

/**
 * /unsubscribe/?e=…&t=… (1 Dec). Shows who the link is for, asks (optionally) why they're leaving, then records the
 * unsubscribe; the admin's Subscribers list then shows "Unsubscribed: Yes", when, and the reason.
 * The link's code (t) is checked by the API against the email, so nobody can unsubscribe someone else.
 */

const REASONS = ["Too many emails", "Not relevant to my business", "I never signed up", "I read it elsewhere"];

const CSS = `
.us { position: relative; isolation: isolate; overflow: hidden; min-height: 100vh; min-height: 100svh; display: grid; place-items: center; padding: 140px 20px 80px;
  background: radial-gradient(90% 70% at 85% 0%, #1C3D73 0%, #14305E 40%, #0E0E10 100%); color: #fff; }
.us::before, .us::after { content: ""; position: absolute; z-index: -1; border-radius: 50%; filter: blur(70px); opacity: .55; }
.us::before { width: 420px; height: 420px; left: -120px; top: 20%; background: #EC565D; opacity: .18; animation: us-drift 18s ease-in-out infinite alternate; }
.us::after { width: 520px; height: 520px; right: -160px; bottom: -120px; background: #2E5AA8; opacity: .3; animation: us-drift 22s ease-in-out infinite alternate-reverse; }
@keyframes us-drift { to { transform: translate(60px, -40px) scale(1.08); } }
@media (prefers-reduced-motion: reduce) { .us::before, .us::after { animation: none; } }
.us-card { width: 100%; max-width: 560px; padding: 34px 28px; border-radius: 28px; background: #fff; color: #111; box-shadow: 0 70px 120px -60px rgba(0,0,0,.9); }
.us-k { margin: 0 0 12px; font-size: 12.5px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: #C4323A; }
.us-card h1 { margin: 0 0 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-weight: 900; letter-spacing: -.04em; line-height: 1; font-size: clamp(32px, 3.4vw, 44px); }
.us-card p { margin: 0 0 18px; color: #5A5664; line-height: 1.6; font-size: 16px; }
.us-card p b { color: #111; overflow-wrap: anywhere; } /* was word-break: break-all, which split emails mid-word */
.us-card fieldset { margin: 0 0 20px; padding: 0; border: 0; }
.us-card legend { margin-bottom: 10px; font-size: 14px; font-weight: 700; color: #2B2833; }
.us-opts { display: grid; gap: 8px; }
.us-opts label { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px; border: 1.5px solid #E4E2E8; font-size: 15px; cursor: pointer; transition: border-color .25s, background .25s; }
.us-opts label:hover { border-color: #B9B5C3; }
.us-opts label:has(input:checked) { border-color: #14305E; background: #EEF2F9; }
.us-opts input[type=radio] { accent-color: #14305E; }
.us-other { width: 100%; box-sizing: border-box; min-height: 48px; margin-top: 8px; padding: 0 14px; border-radius: 12px; border: 1.5px solid #D6D3DD; font: inherit; font-size: 15px; }
.us-other:focus { outline: 3px solid rgba(208,60,68,.25); border-color: #D03C44; }
.us-acts { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.us-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 24px; border-radius: 999px; border: 0; cursor: pointer;
  background: #D03C44; color: #fff; font: inherit; font-weight: 800; font-size: 16px; text-decoration: none; transition: background .3s; }
.us-btn:hover { background: #B42A31; }
.us-btn:disabled { opacity: .6; cursor: default; }
.us-btn.ghost { background: #fff; color: #111; border: 1.5px solid #D6D3DD; }
.us-btn.ghost:hover { border-color: #111; }
.us-btn .arr { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.us-btn:hover .arr { transform: translateX(4px); }
.us-err { margin: 14px 0 0 !important; color: #B42A31 !important; font-weight: 600; font-size: 14.5px !important; }
.us-ok { display: grid; place-items: center; width: 52px; height: 52px; margin-bottom: 18px; border-radius: 14px; background: #E2F5E9; color: #17643A; }
@media (min-width: 761px) { .us-card { padding: 42px 40px; } }
`;

type State = { phase: "loading" | "ask" | "done" | "already" | "bad"; email?: string; name?: string | null; msg?: string };

export default function Unsubscribe() {
  const card = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState<State>({ phase: "loading" });
  const [link, setLink] = useState<{ e: string; t: string } | null>(null);
  const [reason, setReason] = useState("");
  const [other, setOther] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const e = q.get("e") ?? "";
    const t = q.get("t") ?? "";
    if (!e || !t) {
      setSt({ phase: "bad", msg: "This page needs the unsubscribe link from a Growth Notes email. Open the link at the bottom of any issue, or email info@meriity.com and we'll take you off the list." });
      return;
    }
    setLink({ e, t });
    fetch(`${apiBase()}/unsubscribe?${new URLSearchParams({ e, t })}`, { headers: { Accept: "application/json" } })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) return setSt({ phase: "bad", msg: d.message ?? "This unsubscribe link isn't valid." });
        setSt({ phase: d.unsubscribed ? "already" : "ask", email: d.email, name: d.name });
      })
      .catch(() => setSt({ phase: "bad", msg: "We couldn't reach the server. Please try again in a moment." }));
  }, []);

  useEffect(() => {
    if (card.current && st.phase !== "loading" && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(card.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE });
  }, [st.phase]);

  const confirm = async () => {
    if (!link) return;
    setBusy(true);
    setErr("");
    try {
      const r = await fetch(`${apiBase()}/unsubscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...link, reason: reason === "Other" ? other.trim() || "Other" : reason || undefined }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new ApiError(d.message ?? "That didn't go through.", r.status);
      setSt((s) => ({ ...s, phase: "done", msg: d.message }));
    } catch (x) {
      setErr(x instanceof ApiError ? x.message : "That didn't go through. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="us" aria-labelledby="us-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="us-card" ref={card} style={st.phase === "loading" ? { opacity: 0 } : undefined}>
        <p className="us-k">Growth Notes</p>
        {st.phase === "ask" ? (
          <>
            <h1 id="us-title">Unsubscribe?</h1>
            <p>
              {st.name ? `${st.name}, we'll` : "We'll"} stop sending Growth Notes to <b>{st.email}</b>.
            </p>
            <fieldset>
              <legend>Mind telling us why? (optional)</legend>
              <div className="us-opts">
                {[...REASONS, "Other"].map((r) => (
                  <label key={r}>
                    <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} /> {r}
                  </label>
                ))}
              </div>
              {reason === "Other" ? <input className="us-other" maxLength={280} placeholder="Tell us a little more" aria-label="Your reason" value={other} onChange={(e) => setOther(e.target.value)} autoFocus /> : null}
            </fieldset>
            <div className="us-acts">
              <button className="us-btn" onClick={confirm} disabled={busy}>
                {busy ? "Unsubscribing…" : "Unsubscribe"} <span className="arr" aria-hidden="true">→</span>
              </button>
              <Link className="us-btn ghost" href="/insights/growth-notes/">
                Keep me subscribed
              </Link>
            </div>
            {err ? (
              <p className="us-err" role="alert">
                {err}
              </p>
            ) : null}
          </>
        ) : st.phase === "done" || st.phase === "already" ? (
          <>
            <span className="us-ok" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h1 id="us-title">{st.phase === "done" ? "You're unsubscribed" : "Already unsubscribed"}</h1>
            <p role="status">
              {st.phase === "done" ? st.msg : <>We&apos;re no longer sending Growth Notes to <b>{st.email}</b>.</>} Changed your mind? You can sign up again any time.
            </p>
            <div className="us-acts">
              <Link className="us-btn" href="/insights/growth-notes/">
                Growth Notes <span className="arr" aria-hidden="true">→</span>
              </Link>
              <Link className="us-btn ghost" href="/">
                Back to the site
              </Link>
            </div>
          </>
        ) : st.phase === "bad" ? (
          <>
            <h1 id="us-title">Link not recognised</h1>
            <p>{st.msg}</p>
            <div className="us-acts">
              <a className="us-btn" href="mailto:info@meriity.com?subject=Unsubscribe%20from%20Growth%20Notes">
                Email us <span className="arr" aria-hidden="true">→</span>
              </a>
              <Link className="us-btn ghost" href="/">
                Back to the site
              </Link>
            </div>
          </>
        ) : (
          <h1 id="us-title" className="sr-only">
            Unsubscribe
          </h1>
        )}
      </div>
    </section>
  );
}
