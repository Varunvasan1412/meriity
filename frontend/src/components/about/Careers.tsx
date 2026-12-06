"use client";
import { useCallback, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE } from "@/lib/gsap";
import { api, ApiError } from "@/lib/api";
import { RULES, rule, useFormCheck, type Rules } from "@/lib/forms";
import FieldError, { Req } from "@/components/ui/FieldError";
import FormThanks, { firstName } from "@/components/ui/FormThanks";
import Turnstile, { TURNSTILE_FIELD, type TurnstileHandle } from "@/components/ui/Turnstile";
import Dialog, { DIALOG_CSS } from "@/components/ui/Dialog";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { TOPIC_CSS, HeadRow } from "@/components/insights/InsightTopic";
import { PAGE_CSS, PageHeroCopy } from "./Culture";
import { careers as C } from "@/content/careers";

/**
 * Careers (/careers), 28 Nov: the client's meriity-careers.html, section for section with its layout, alignment and
 * spacing (values from its CSS, including its navy "blue accents" overrides): hero + photo, our culture, work you'll
 * be part of (navy), why you'll love it here, open roles with an Apply dialog, talent network (dark).
 * Applications and talent-network introductions go to the team through the site's contact API. That API takes JSON
 * only, so the CV file can't travel with it: the form sends the file's name and asks the applicant to keep it ready.
 * Site touches: blur-reveal headings, GSAP entrances, cursor spotlight instead of the HTML's hover lifts and bars.
 */
const CSS = `
.cr .it-h1 { font-size: clamp(46px, 5.6vw, 84px); }
@media (min-width: 1001px) and (max-height: 820px) { .cr .it-h1 { font-size: clamp(44px, 4.8vw, 68px); } .cr-facts { margin-top: 24px; padding-top: 18px; } }
.cr .pg-hero-grid { align-items: center; }
@media (min-width: 1101px) { .cr .pg-hero-grid { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); } }
.cr-facts { display: flex; flex-wrap: wrap; gap: 10px 28px; margin-top: 36px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,.14); }
.cr-facts span { display: block; margin-bottom: 4px; font-size: 14px; color: #9E9AAA; }
.cr-facts a { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 22px; font-weight: 800; color: #fff; text-decoration: none; background: linear-gradient(#EC565D, #EC565D) left bottom / 0 2px no-repeat;
  transition: background-size .6s cubic-bezier(.16,1,.3,1); }
.cr-facts a:hover { background-size: 100% 2px; }
.cr-photo { position: relative; min-height: 220px; border-radius: 26px; overflow: hidden; background: #17171B; }
.cr-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
@media (min-width: 761px) { .cr-photo { min-height: 300px; } }
@media (min-width: 1101px) { .cr-photo { min-height: 460px; } }
@media (min-width: 1101px) and (max-height: 820px) { .cr-photo { min-height: 0; height: calc(100svh - 230px); } .cr .it-lead { margin: 18px 0 24px; font-size: 18px; } .cr .it-crumbs { margin-bottom: 18px; } }

.cr-statement { margin: 0 0 44px; max-width: 1100px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(26px, 2.6vw, 38px); line-height: 1.25; font-weight: 700;
  letter-spacing: -.8px; color: #111; }
.cr-statement span { color: #C4323A; }
.cr-cul-w { position: relative; }
.cr-rule { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #14305E; transform-origin: left; z-index: 1; }
.cr-cul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.cr-cul li { padding-top: 22px; }
.cr-cul h3 { margin: 0 0 8px; font-size: 22px; font-weight: 800; letter-spacing: -.4px; color: #14305E; }
.cr-cul p { margin: 0; font-size: 16px; line-height: 1.55; color: #5A5664; }
@media (max-width: 760px) { .cr-cul { gap: 0; } .cr-cul li { padding: 22px 0; border-bottom: 1px solid #E4E2E8; } }
@media (min-width: 761px) { .cr-cul { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1101px) { .cr-cul { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

.cr-wk-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.cr-wk { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 26px; border-radius: 22px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14);
  color: #fff; text-decoration: none; overflow: hidden; transition: border-color .4s; }
.cr-wk:hover { border-color: rgba(255,255,255,.32); }
.cr-wk .tag { font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #FF8A8E; }
.cr-wk .n { margin-top: 18px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 56px; line-height: 1; font-weight: 900; letter-spacing: -2px; color: #EC565D; }
.cr-wk .l { font-size: 15px; color: #C7CFE0; }
.cr-wk .c { margin-top: auto; padding-top: 16px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 800; }
.cr-wk em { font-style: normal; font-size: 14px; font-weight: 700; color: #fff; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 4px; }
@media (min-width: 761px) { .cr-wk-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cr-wk { min-height: 250px; } }
@media (min-width: 1101px) { .cr-wk-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.cr-inno { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; align-items: stretch; margin-top: 20px; padding: 22px; border-radius: 22px; background: rgba(255,255,255,.06);
  border: 1px solid rgba(255,255,255,.14); }
.cr-inno p { margin: 0; align-self: center; font-size: 13px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #FF8A8E; }
.cr-inno a { display: block; padding: 14px 0 6px; border-top: 1px solid rgba(255,255,255,.16); color: #fff; text-decoration: none; }
.cr-inno a b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; margin-bottom: 4px; transition: color .3s; }
.cr-inno a span { font-size: 14px; line-height: 1.5; color: #C7CFE0; }
.cr-inno a:hover b { color: #FF8A8E; }
@media (min-width: 1101px) { .cr-inno { grid-template-columns: 200px repeat(3, minmax(0, 1fr)); } .cr-inno a { padding: 6px 18px; border-top: 0; border-left: 1px solid rgba(255,255,255,.16); } }
.cr-all { display: inline-block; margin-top: 32px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 700; color: #fff; text-decoration: underline;
  text-underline-offset: 6px; text-decoration-thickness: 2px; }

/* Perks, option C (28 Nov, client's pick after the emoji cards, the hairline panel and the photo cards):
   the headline stays pinned on the left while the six perks stream past on the right, offset left and right.
   Each row slides in from its own side; hovering fills it with navy from the bottom (as on the Growth Score rows). */
.cr-pk { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: start; }
.cr-pk-head .it-h2 { margin: 0; font-size: clamp(40px, 4.4vw, 64px); }
.cr-pk-head .lead { margin: 22px 0 0; max-width: 420px; font-size: 20px; line-height: 1.6; font-weight: 500; color: #5A5664; }
.cr-pk-count { display: flex; align-items: center; gap: 14px; margin-top: 36px; font-size: 13px; font-weight: 800; letter-spacing: 1.6px; color: #C4323A; }
.cr-pk-count i { position: relative; display: block; width: 120px; height: 2px; background: #DCDAE0; border-radius: 2px; overflow: hidden; }
.cr-pk-count i b { position: absolute; inset: 0; background: #EC565D; transform: scaleX(0); transform-origin: left; }
.cr-perks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.cr-perks li { position: relative; isolation: isolate; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 6px 22px; align-items: start; padding: 26px 24px; border-radius: 22px;
  background: #fff; border: 1px solid #E4E2E8; overflow: hidden; transition: border-color .5s; }
.cr-perks li::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #093160; transform: scaleY(0); transform-origin: bottom; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.cr-perks .ic { grid-row: span 2; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; border: 1.5px solid #D9DEE8; color: #14305E; background: #fff;
  transition: background-color .5s, border-color .5s, color .5s, transform .6s cubic-bezier(.16,1,.3,1); }
.cr-perks .ic svg { width: 24px; height: 24px; }
.cr-perks .hd { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; }
.cr-perks h3 { margin: 0; font-size: clamp(22px, 2vw, 28px); line-height: 1.12; font-weight: 800; letter-spacing: -.6px; transition: color .5s; }
.cr-perks .no { flex: none; font-size: 13px; font-weight: 800; letter-spacing: 1.6px; color: #C4323A; transition: color .5s; }
.cr-perks p { margin: 0; max-width: 46ch; font-size: 16px; line-height: 1.55; color: #5A5664; transition: color .5s; }
@media (hover: hover) {
  .cr-perks li:hover { border-color: #093160; }
  .cr-perks li:hover::before { transform: scaleY(1); }
  .cr-perks li:hover .ic { background: #D03C44; border-color: #D03C44; color: #fff; transform: rotate(-8deg); }
  .cr-perks li:hover h3 { color: #fff; }
  .cr-perks li:hover .no { color: rgba(255,255,255,.6); }
  .cr-perks li:hover p { color: rgba(255,255,255,.78); }
}
@media (min-width: 761px) { .cr-perks li { padding: 30px 32px; } }
@media (min-width: 1101px) {
  .cr-pk { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); gap: 72px; }
  .cr-pk-head { position: sticky; top: 130px; }
  .cr-perks { gap: 18px; }
  .cr-perks li { width: 86%; }
  .cr-perks li:nth-child(even) { margin-left: 14%; }
}
@media (max-width: 1100px) { .cr-pk-count { display: none; } }

.cr-count { font-size: 15px; color: #5A5664; }
.cr-count b { color: #111; }
.cr-jobs-w { position: relative; }
.cr-jobs { list-style: none; margin: 0; padding: 0; }
.cr-job { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px 32px; align-items: center; padding: 26px 8px; border-bottom: 1px solid #E4E2E8; border-radius: 4px; transition: background-color .3s; }
.cr-job:hover { background: #F2F2F3; }
.cr-job h3 { margin: 0 0 6px; font-size: 24px; font-weight: 800; letter-spacing: -.5px; }
.cr-job p { margin: 0; max-width: 640px; font-size: 16px; line-height: 1.5; color: #5A5664; }
.cr-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.cr-tags span { padding: 6px 12px; border-radius: 999px; background: #fff; border: 1px solid #E4E2E8; font-size: 13px; font-weight: 600; color: #3A3641; }
.cr-job .gm-btn { justify-self: start; min-height: 48px; font-size: 16px; border: 0; cursor: pointer; background: #14305E; color: #fff; }
.cr-job .gm-btn:hover { background: #1C3D73; }
@media (min-width: 761px) { .cr-job { grid-template-columns: minmax(0, 1fr) auto auto; } }

.cr-talent { background: #0E0E10; color: #fff; padding: 68px 0; }
.cr-talent-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.cr-talent .it-h2 { color: #fff; }
.cr-talent .it-row { grid-template-columns: minmax(0, 1fr); margin-bottom: 0; }
.cr-talent .gm-eyebrow { color: #FF8A8E; }
.cr-talent .lead { margin: 20px 0 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #C9C6D1; }
.cr-tform { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 22px; border-radius: 24px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.14); }
.cr-tform label { display: grid; gap: 6px; font-size: 14px; font-weight: 600; color: #C9C6D1; }
.cr-tform input, .cr-tform select { min-width: 0; width: 100%; box-sizing: border-box; min-height: 50px; padding: 0 14px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,.2);
  background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: 16px; }
.cr-tform input:focus, .cr-tform select:focus { outline: 3px solid rgba(236,86,93,.35); border-color: #EC565D; }
.cr-tform select option { color: #111; }
.cr-tform input[type=file] { padding: 12px 14px; min-height: 0; }
.cr-tform .gm-btn { width: 100%; margin-top: 6px; border: 0; cursor: pointer; font-size: 17px; }
.cr-tform .gm-btn:disabled { opacity: .6; cursor: default; }
.cr-tok { margin: 0; padding: 24px; border-radius: 18px; background: rgba(127,212,154,.12); color: #9FE0B3; font-weight: 600; }
.cr-terr { margin: 0; color: #FF8A8E; font-size: 14px; }
@media (min-width: 761px) {
  .cr-talent { padding: 104px 0; }
  .cr-tform { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); padding: 32px; }
  .cr-tform .wide, .cr-tform .gm-btn, .cr-terr { grid-column: span 2; }
}
@media (min-width: 1101px) { .cr-talent-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; } }
`;

/** Line icons for the perks (stroke paths draw in on scroll). */
const PERK_ICONS: Record<string, ReactNode> = {
  growth: (
    <>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  learn: (
    <>
      <path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5z" />
      <path d="M6 11.5V16c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.5" />
      <path d="M22 9.5V15" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </>
  ),
  home: (
    <>
      <path d="M3 11 12 4l9 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  tools: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 10.5h4v3h-4z" />
      <path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />
    </>
  ),
  celebrate: (
    <>
      <path d="M4 20l4.5-11.5 7 7L4 20z" />
      <path d="M14 4.5c.6 1.6-.2 2.7-1.5 3.3M19.5 10c-1.6-.6-2.7.2-3.3 1.5M16 3v1.5M21 8h-1.5M18.5 5.5l1-1" />
    </>
  ),
};

/* Form reader for the old contact-API version below (unused since 30 Nov).
type Fields = Record<string, string>;
const read = (form: HTMLFormElement): Fields => {
  const fd = new FormData(form);
  const out: Fields = {};
  fd.forEach((v, k) => {
    out[k] = typeof v === "string" ? v.trim() : v.name ? v.name : "";
  });
  return out;
};
*/

/* Before 30 Nov: sent through the contact API as one message, with only the CV's file name.
/** Sends an application or introduction through the contact API (no file upload: the CV's file name goes along). *\/
function useSend(kind: string) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const send = async (e: FormEvent<HTMLFormElement>, lines: (f: Fields) => (string | false)[]) => {
    e.preventDefault();
    const f = read(e.currentTarget);
    setBusy(true);
    setErr("");
    try {
      await api.submitContact({ name: f.name, email: f.email, phone: f.phone || undefined, message: [`[Careers: ${kind}]`, ...lines(f)].filter(Boolean).join("\n") });
      setDone(true);
    } catch {
      setErr("That didn't go through. Please try again in a moment, or email careers@meriity.com.");
    } finally {
      setBusy(false);
    }
  };
  return { busy, done, err, send };
}

*/

// What each Careers form checks before sending (30 Nov, lib/forms.ts): the same rules as the API.
const APPLY_RULES: Rules = {
  name: RULES.name,
  email: RULES.email,
  phone: RULES.phone,
  location: RULES.place,
  linkedin: RULES.linkedin,
  cv: [rule.cv(true)],
  note: RULES.note,
  [TURNSTILE_FIELD]: [rule.captcha()], // 30 Nov (late): the "are you human?" check
};
const TALENT_RULES: Rules = { name: RULES.name, email: RULES.email, linkedin: RULES.linkedin, cv: [rule.cv(false)], [TURNSTILE_FIELD]: [rule.captcha()] };

/** Sends an application or talent-network introduction to /api/applications, with the CV file itself. */
function useSend(kind: "application" | "talent", role?: string) {
  const [busy, setBusy] = useState(false);
  // const [done, setDone] = useState(false);  (1 Dec: now also remembers the first name, for the thank-you heading)
  const [done, setDone] = useState<null | { first: string }>(null);
  const [err, setErr] = useState("");
  const v = useFormCheck(kind === "talent" ? TALENT_RULES : APPLY_RULES);
  const captcha = useRef<TurnstileHandle>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!v.check(e.currentTarget)) {
      setErr("Please fix the highlighted fields.");
      return;
    }
    const fd = new FormData(e.currentTarget);
    fd.set("kind", kind);
    if (role) fd.set("role", role);
    const cv = fd.get("cv");
    if (cv instanceof File && !cv.name) fd.delete("cv"); // no file chosen
    setBusy(true);
    setErr("");
    try {
      await api.apply(fd);
      setDone({ first: firstName(String(fd.get("name") || "")) });
    } catch (x) {
      // const first = x instanceof ApiError && x.errors ? Object.values(x.errors)[0]?.[0] : "";
      captcha.current?.reset(); // a check can only be used once: get a fresh one for the next try
      if (v.fromServer(x)) setErr("Please check the highlighted fields.");
      else setErr((x instanceof ApiError && x.status < 500 && x.status > 0 ? x.message : "") || "That didn't go through. Please try again in a moment, or email careers@meriity.com.");
    } finally {
      setBusy(false);
    }
  };
  /** The check, placed just above the send button. */
  const human = (theme: "light" | "dark") => (
    <div className="wide" ref={wrap}>
      <Turnstile ref={captcha} theme={theme} onChange={() => v.recheck(TURNSTILE_FIELD, wrap.current?.closest("form"))} />
      <FieldError v={v} name={TURNSTILE_FIELD} />
    </div>
  );
  return { busy, done, err, send, v, human };
}

/** Spam trap (hidden from people). */
const Trap = () => (
  <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
);

function ApplyForm({ role }: { role: string }) {
  const F = C.fields;
  const { busy, done, err, send, v, human } = useSend("application", role);
  return (
    <>
      <p className="gm-eyebrow">{C.modal.k}</p>
      <h2>
        {C.modal.k}: {role}
      </h2>
      <p>{C.modal.body}</p>
      {done ? (
        /* <p className="dg-ok" role="status">{C.modal.ok}</p>  (before 1 Dec) */
        <FormThanks
          title={done.first ? `Application received, ${done.first}!` : "Application received!"}
          body={`Thanks for your interest in the ${role} role at Meriity. Our team reads every application, and one of us will get back to you shortly.`}
        />
      ) : (
        <form className="dg-form two" onSubmit={send} noValidate>
          <Trap />
          <label>
            <span className="fv-lbl">{F.name} <Req /></span>
            <input type="text" autoComplete="name" required maxLength={80} {...v.field("name")} />
            <FieldError v={v} name="name" />
          </label>
          <label>
            <span className="fv-lbl">{F.email} <Req /></span>
            <input type="email" autoComplete="email" inputMode="email" required maxLength={190} {...v.field("email")} />
            <FieldError v={v} name="email" />
          </label>
          <label>
            {F.phone}
            <input type="tel" autoComplete="tel" inputMode="tel" maxLength={25} {...v.field("phone")} />
            <FieldError v={v} name="phone" />
          </label>
          <label>
            {F.location}
            <input type="text" autoComplete="address-level2" maxLength={80} {...v.field("location")} />
            <FieldError v={v} name="location" />
          </label>
          <label className="wide">
            {F.linkedin}
            <input type="text" inputMode="url" placeholder={F.linkedinPh} maxLength={300} {...v.field("linkedin")} />
            <FieldError v={v} name="linkedin" />
          </label>
          <label className="wide">
            <span className="fv-lbl">{F.cv} <Req /></span>
            <input type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required {...v.field("cv")} />
            <FieldError v={v} name="cv" />
          </label>
          <label className="wide">
            {F.note}
            <textarea maxLength={2000} {...v.field("note")} />
            <FieldError v={v} name="note" />
          </label>
          {human("light")}
          <button className="gm-btn red" type="submit" disabled={busy}>
            {busy ? "…" : C.modal.submit}
            <span className="gm-arr" aria-hidden="true">
              →
            </span>
          </button>
          {err ? (
            <p className="dg-err wide" role="alert">
              {err}
            </p>
          ) : null}
        </form>
      )}
    </>
  );
}

function TalentForm() {
  const F = C.fields;
  const T = C.talent;
  const { busy, done, err, send, v, human } = useSend("talent");
  if (done)
    return (
      /* <p className="cr-tok" role="status">{T.ok}</p>  (before 1 Dec) */
      <FormThanks
        tone="dark"
        title={done.first ? `Thanks for introducing yourself, ${done.first}!` : "Thanks for introducing yourself!"}
        body="You're now part of the Meriity talent network. When a role fits your experience, one of our team will get in touch with you."
      />
    );
  return (
    <form className="cr-tform" onSubmit={send} noValidate>
      <Trap />
      <label>
        <span className="fv-lbl">{F.name} <Req /></span>
        <input type="text" autoComplete="name" required maxLength={80} {...v.field("name")} />
        <FieldError v={v} name="name" />
      </label>
      <label>
        <span className="fv-lbl">{F.email} <Req /></span>
        <input type="email" autoComplete="email" inputMode="email" required maxLength={190} {...v.field("email")} />
        <FieldError v={v} name="email" />
      </label>
      <label>
        {F.area}
        <select name="area">
          {T.areas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <label>
        {F.based}
        <select name="location">
          {T.locations.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        {F.linkedin}
        <input type="text" inputMode="url" placeholder={F.linkedinPh} maxLength={300} {...v.field("linkedin")} />
        <FieldError v={v} name="linkedin" />
      </label>
      <label className="wide">
        {F.cv}
        <input type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" {...v.field("cv")} />
        <FieldError v={v} name="cv" />
      </label>
      {human("dark")}
      <button className="gm-btn red" type="submit" disabled={busy}>
        {busy ? "…" : T.submit}
        <span className="gm-arr" aria-hidden="true">
          →
        </span>
      </button>
      {err ? (
        <p className="cr-terr" role="alert">
          {err}
        </p>
      ) : null}
    </form>
  );
}

export default function Careers() {
  const scope = useScope();
  const H = C.hero;
  const [role, setRole] = useState<string | null>(null);
  const close = useCallback(() => setRole(null), []);

  useV2Motion(scope, (once) => {
    gsap.from(".it-crumbs, .pg-hero .gm-eyebrow, .it-lead, .pg-ctas, .cr-facts", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2, clearProps: "transform,opacity" });
    // Photo: opens upward from its base while the image settles.
    gsap.fromTo(".cr-photo", { clipPath: "inset(30% 0% 0% 0% round 26px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 26px)", opacity: 1, duration: 1.5, ease: EASE, delay: 0.35, clearProps: "clipPath,opacity" });
    gsap.from(".cr-photo img", { scale: 1.15, duration: 1.9, ease: EASE, delay: 0.35 });
    // Purpose statement rises into place.
    gsap.from(".cr-statement", { y: 30, opacity: 0, duration: 1.1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".cr-statement", "top 85%") });
    const c = gsap.timeline({ scrollTrigger: once(".cr-cul", "top 85%") });
    c.from(".cr-cul-w .cr-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(".cr-cul li", { y: 30, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.1, clearProps: "transform,opacity" }, 0.3);
    gsap.from(".cr-wk", { y: 50, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.1, clearProps: "transform,opacity", scrollTrigger: once(".cr-wk-grid", "top 85%") });
    gsap.from(".cr-inno > *", { y: 20, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.08, clearProps: "transform,opacity", scrollTrigger: once(".cr-inno", "top 90%") });
    // Perks: each row slides in from its own side as it reaches the screen and its icon draws itself; the counter
    // beside the pinned headline follows your progress down the list.
    gsap.utils.toArray<SVGElement>(".cr-perks .ic svg > *").forEach((el) => el.setAttribute("pathLength", "1"));
    gsap.utils.toArray<HTMLElement>(".cr-perks li").forEach((li, i) => {
      const t = gsap.timeline({ scrollTrigger: once(li, "top 88%") });
      t.from(li, { x: i % 2 ? 70 : -70, opacity: 0, duration: 1.1, ease: EASE, clearProps: "transform,opacity" })
        .from(li.querySelector(".ic"), { scale: 0.5, rotate: -30, duration: 0.9, ease: "back.out(2)", clearProps: "transform" }, 0.2)
        .fromTo(li.querySelectorAll(".ic svg > *"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, ease: "power2.inOut", stagger: 0.05, clearProps: "strokeDasharray,strokeDashoffset" }, 0.3)
        .from(li.querySelectorAll(".hd, p"), { y: 14, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.06, clearProps: "transform,opacity" }, 0.25);
    });
    const list = document.querySelector<HTMLElement>(".cr-perks");
    const cur = document.querySelector<HTMLElement>(".cr-pk-count .cur");
    const n = C.perks.items.length;
    if (list && cur)
      gsap.to(".cr-pk-count i b", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: list,
          start: "top 60%",
          end: "bottom 60%",
          scrub: 0.6,
          onUpdate: (st) => {
            cur.textContent = String(Math.min(n, Math.floor(st.progress * n) + 1)).padStart(2, "0");
          },
        },
      });
    const j = gsap.timeline({ scrollTrigger: once(".cr-jobs", "top 85%") });
    j.from(".cr-jobs-w .cr-rule", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(".cr-job", { y: 26, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.09, clearProps: "transform,opacity" }, 0.3);
    gsap.from(".cr-tform, .cr-tok", { y: 50, opacity: 0, duration: 1.2, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".cr-talent-grid", "top 80%") });
  });

  const [s0, s1, s2] = C.culture.statement;

  return (
    <Shell scope={scope} css={TOPIC_CSS + PAGE_CSS + CSS + DIALOG_CSS} cls="it cr">
      {/* HERO */}
      <header className="it-hero pg-hero" id="top" aria-labelledby="pg-title">
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <div className="pg-hero-grid">
              <PageHeroCopy crumbs={H.crumbs} here={H.here} eyebrow={H.eyebrow} title={H.title} lead={H.lead} primary={H.primary} secondary={H.secondary}>
                <div className="cr-facts">
                  <div>
                    <span>{H.fact.k}</span>
                    <a href={`mailto:${H.fact.email}`}>{H.fact.email}</a>
                  </div>
                </div>
              </PageHeroCopy>
              <div className="cr-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={H.image} alt={H.imageAlt} fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OUR CULTURE */}
      <section className="pg-sec" id="culture" aria-labelledby="cr-cul-title">
        <div className="gm-wrap">
          <HeadRow id="cr-cul-title" eyebrow={C.culture.eyebrow} title={C.culture.title} aside={<p className="lead">{C.culture.lead}</p>} />
          <p className="cr-statement">
            {s0} <span>{s1}</span>
            {s2}
          </p>
          <div className="cr-cul-w">
            <span className="cr-rule" aria-hidden="true" />
            <ul className="cr-cul">
              {C.culture.items.map((c) => (
                <li key={c.title}>
                  <h3 className="display">{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WORK YOU'LL BE PART OF */}
      <section className="pg-sec navy" aria-labelledby="cr-work-title">
        <div className="gm-wrap">
          <HeadRow id="cr-work-title" eyebrow={C.work.eyebrow} title={C.work.title} aside={<p className="lead">{C.work.lead}</p>} />
          <div className="cr-wk-grid">
            {C.work.cases.map((w) => (
              <Link key={w.c} className="cr-wk sl sl-dark" href={w.href}>
                <span className="tag">{w.tag}</span>
                <b className="n">{w.n}</b>
                <span className="l">{w.l}</span>
                <span className="c">{w.c}</span>
                <em>{C.work.caseCta}</em>
              </Link>
            ))}
          </div>
          <div className="cr-inno">
            <p>{C.work.innoK}</p>
            {C.work.inno.map((x) => (
              <a key={x.title} href={x.href} {...(x.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <b>{x.title}</b>
                <span>{x.body}</span>
              </a>
            ))}
          </div>
          <Link className="cr-all" href={C.work.all.href}>
            {C.work.all.label}
          </Link>
        </div>
      </section>

      {/* WHY YOU'LL LOVE IT HERE: pinned headline, perks streaming past (option C) */}
      <section className="pg-sec grey" aria-labelledby="cr-perk-title">
        <div className="gm-wrap cr-pk">
          <div className="cr-pk-head">
            <p className="gm-eyebrow">{C.perks.eyebrow}</p>
            <BlurReveal as="h2" className="it-h2 display">
              <span id="cr-perk-title">
                {C.perks.title[0]} <span className="red">{C.perks.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="lead">{C.perks.lead}</p>
            <div className="cr-pk-count" aria-hidden="true">
              <span className="cur">01</span>
              <i>
                <b />
              </i>
              <span>{String(C.perks.items.length).padStart(2, "0")}</span>
            </div>
          </div>
          <ul className="cr-perks">
            {C.perks.items.map((p, i) => (
              <li key={p.title}>
                <span className="ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {PERK_ICONS[p.ic]}
                  </svg>
                </span>
                <div className="hd">
                  <h3 className="display">{p.title}</h3>
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="pg-sec" id="roles" aria-labelledby="cr-roles-title">
        <div className="gm-wrap">
          <HeadRow
            id="cr-roles-title"
            eyebrow={C.roles.eyebrow}
            title={C.roles.title}
            aside={
              <span className="cr-count">
                <b>{C.roles.items.length}</b> {C.roles.countLabel}
              </span>
            }
          />
          <div className="cr-jobs-w">
            <span className="cr-rule" aria-hidden="true" />
            <ul className="cr-jobs">
              {C.roles.items.map((r) => (
                <li key={r.id} className="cr-job" id={r.id}>
                  <div>
                    <h3 className="display">{r.title}</h3>
                    <p>{r.body}</p>
                  </div>
                  <div className="cr-tags">
                    {r.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <button className="gm-btn" type="button" onClick={() => setRole(r.title)}>
                    {C.roles.apply}
                    <span className="gm-arr" aria-hidden="true">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TALENT NETWORK */}
      <section className="cr-talent" id="talent" aria-labelledby="cr-tal-title">
        <div className="gm-wrap cr-talent-grid">
          <div>
            <HeadRow id="cr-tal-title" eyebrow={C.talent.eyebrow} title={C.talent.title} />
            <p className="lead">{C.talent.lead}</p>
          </div>
          <div>
            <TalentForm />
          </div>
        </div>
      </section>

      <Dialog open={!!role} onClose={close} label={role ?? C.modal.k} width={620}>
        {role ? <ApplyForm role={role} /> : null}
      </Dialog>
    </Shell>
  );
}
