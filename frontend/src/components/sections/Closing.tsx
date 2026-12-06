"use client";
import { Fragment, useRef, useState } from "react";
import { closing, footer } from "@/content/home";
import { api, ApiError } from "@/lib/api";
import { RULES, useFormCheck, type Rules } from "@/lib/forms";
import FieldError, { Req } from "@/components/ui/FieldError";
import FormThanks, { firstName } from "@/components/ui/FormThanks";
import { gsap, useGSAP, EASE, REDUCED } from "@/lib/gsap";
import BlurReveal from "@/components/motion/BlurReveal";
import Marquee from "@/components/motion/Marquee";

// "See your business the way your next client does." with the design from meriity-homepage.html:
// a navy rounded card with a service marquee, heading + lead on the left, the Growth Assessment form
// on the right, and Visit / Talk / Follow along the bottom. Our motion on top: the card opens from a
// clipped inset, the heading blurs in, the form fields rise in. The form still posts to our API.
// The previous version is kept in ClosingOld.tsx. Styles live here so they apply even if the global CSS is stale.
const CSS = `
.ct { background: #fff; padding: 24px 12px; }
.ct-card { position: relative; max-width: 1400px; margin: 0 auto; background: #14305E; color: #fff; border-radius: 32px; overflow: hidden; }
.ct-marquee { padding: 22px 0; border-bottom: 1px solid rgba(255,255,255,.14); white-space: nowrap; }
.ct-mi { display: inline-flex; align-items: center; gap: 28px; padding-right: 28px; }
.ct-item { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: -.3px; color: #8EA2C6; }
.ct-item.hl { color: #fff; font-weight: 800; }
.ct-item.hl em { font-style: normal; color: #EC565D; }
.ct-mi svg { flex: none; }
.ct-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 56px; padding: 56px 24px 48px; }
.ct .ct-title { margin: 0; font-size: 52px; line-height: .95; font-weight: 900; letter-spacing: -2px; color: #fff; }
.ct-title .ct-red { color: #EC565D; }
.ct-kicker { margin: 0 0 14px; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #FF8A8E; }
.ct-lead { margin: 28px 0 0; font-size: 20px; line-height: 1.6; font-weight: 500; color: #C7CFE0; }
.ct-form h3 { margin: 0 0 24px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 36px; line-height: 1.05; font-weight: 900; letter-spacing: -1.2px; color: #fff; }
.ct-fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.ct-fields label { display: flex; flex-direction: column; gap: 8px; font-size: 14px; font-weight: 600; color: #C7CFE0; }
.ct-fields .wide { grid-column: 1 / -1; }
.ct-fields input, .ct-fields textarea { font: inherit; font-size: 17px; font-weight: 400; color: #fff; background: #1C3D73; border: 1.5px solid #34558C;
  border-radius: 14px; padding: 18px 20px; transition: border-color .3s, box-shadow .3s, background-color .3s; }
.ct-fields input::placeholder, .ct-fields textarea::placeholder { color: #8EA2C6; }
.ct-fields input:hover, .ct-fields textarea:hover { border-color: #4A6CA6; }
.ct-fields input:focus, .ct-fields textarea:focus { outline: none; border-color: #EC565D; box-shadow: 0 0 0 3px rgba(236,86,93,.25); }
.ct-fields [aria-invalid="true"] { border-color: #EC565D; }
.ct-fields textarea { min-height: 140px; resize: vertical; }
.ct-err { font-size: 13px; font-weight: 500; color: #FF8A8E; }
.ct-btn { margin-top: 20px; width: 100%; display: inline-flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 62px; padding: 0 28px;
  border: 0; border-radius: 10px; cursor: pointer; background: #D03C44; color: #fff; font-family: var(--font-display-face), 'Inter Tight', sans-serif;
  font-size: 20px; font-weight: 700; transition: background-color .3s; }
.ct-btn:hover { background: #B8323A; }
.ct-btn:disabled { opacity: .7; cursor: progress; }
.ct-btn .ct-arrow { transition: transform .5s cubic-bezier(.16,1,.3,1); }
.ct-btn:hover .ct-arrow { transform: translateX(6px); }
.ct-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.ct-status { margin: 14px 0 0; font-size: 15px; color: #C7CFE0; min-height: 1px; }
.ct-status.bad { color: #FF8A8E; }
.ct-visit { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; padding: 40px 24px 64px; border-top: 1px solid rgba(255,255,255,.14); }
.ct-visit h4 { margin: 0 0 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 20px; font-weight: 700; color: #fff; }
.ct-visit p, .ct-visit a { margin: 0; font-size: 18px; line-height: 1.6; color: #C7CFE0; }
.ct-visit a { text-decoration: none; transition: color .3s; }
.ct-visit a:hover { color: #fff; text-decoration: underline; text-decoration-color: #EC565D; text-underline-offset: 4px; }
@media (min-width: 761px) {
  .ct { padding: 24px; }
  .ct-item { font-size: 26px; }
  .ct-fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ct-visit { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 40px 64px 64px; }
  .ct-grid { padding: 80px 64px 56px; }
  .ct .ct-title { font-size: 92px; letter-spacing: -4px; }
}
@media (max-width: 760px) { .ct-item { font-size: 20px; } }
@media (min-width: 1101px) { .ct-grid { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 64px; } }
`;

const Mark = () => (
  <svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true">
    <path d="M2 11 13 4l11 7M2 18l11-7 11 7" fill="none" stroke="#EC565D" strokeWidth="3" />
  </svg>
);

type Status = { ok: boolean; msg: string } | null;
type Field = { label: string; placeholder: string };
/** Other pages (About) pass their own copy; anything left out falls back to the home page's. */
export type ClosingCopy = {
  kicker?: string;
  title: string[];
  body: string;
  formTitle: string;
  submit: string;
  fields: {
    name: Field;
    email: Field;
    /** Optional since the E-commerce page (its HTML asks for the store URL instead of a business name). */
    company?: Field;
    message: Field;
    phone?: Field;
    website?: Field;
    /** One more free-text field for a page's own question (CRM page: "Current CRM"). Sent at the top of the message as "prefix: answer". */
    extra?: Field & { name: string; prefix: string };
    /** Hidden fields a page fills in itself (Growth Framework: the stage picked in "Find your starting point"). Sent as "prefix: value". */
    hidden?: { name: string; id?: string; prefix: string }[];
  };
  /** Marquee and Visit / Talk / Follow: on for the home page, off unless asked for on other pages. */
  showMarquee?: boolean;
  showVisit?: boolean;
  source?: string;
};

/** The thank-you message for each page's form (1 Dec): written for the service or page it was sent from. */
function thanksFor(source?: string) {
  const named: Record<string, string> = {
    "CRM & AI Automation": "Thanks for your interest in CRM & AI automation. One of our automation specialists will review your details and get back to you shortly.",
    "Growth Framework": "Thanks for your interest in the Meriity Growth Framework. One of our growth experts will review your details and get back to you shortly.",
    "Law Firms": "Thanks for your interest. One of our growth experts who works with law firms will review your details and get back to you shortly.",
    "About page": "Thanks for getting in touch with Meriity. One of our team will read your message and get back to you shortly.",
  };
  if (source && named[source]) return named[source];
  if (source && source !== "Contact form") return `Thanks for your interest in ${source}. One of our experts will review your details and get back to you shortly.`;
  return "Thanks for your interest in a Growth Assessment. One of our growth experts will review your details and get back to you shortly.";
}

export default function Closing({ copy }: { copy?: ClosingCopy }) {
  const scope = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>(null);
  // const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  // 1 Dec: after sending, the form gives way to a "thank you" panel (who sent it, for the heading).
  const [sent, setSent] = useState<null | { first: string }>(null);
  // Home page: marquee, phone field and Visit / Talk / Follow. About page: none of those, a Website field instead.
  const cc: ClosingCopy = copy ?? { ...closing, showMarquee: true, showVisit: true };
  const f = cc.fields;
  // 30 Nov: checked in the browser before sending (lib/forms.ts), the same rules as the API.
  const rules: Rules = {
    name: RULES.name,
    email: RULES.email,
    ...(f.company ? { company: RULES.company } : {}),
    ...(f.phone ? { phone: RULES.phone } : {}),
    ...(f.website ? { website: RULES.website } : {}),
    ...(f.extra ? { [f.extra.name]: RULES.short } : {}),
    message: RULES.message,
  };
  const v = useFormCheck(rules);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`not ${REDUCED}`, () => {
        const once = (trigger: string, start = "top 85%") => ({ trigger, start, toggleActions: "play none none none" as const });
        gsap.from(".ct-card", { clipPath: "inset(10% 5% 10% 5% round 48px)", duration: 1.6, ease: EASE, scrollTrigger: once(".ct-card") });
        gsap.from(".ct-lead", { y: 30, opacity: 0, duration: 1.1, ease: EASE, scrollTrigger: once(".ct-grid") });
        gsap.from(".ct-form > *, .ct-fields > *", { y: 30, opacity: 0, duration: 1, ease: EASE, stagger: 0.06, scrollTrigger: once(".ct-form") });
        gsap.from(".ct-visit > div", { y: 24, opacity: 0, duration: 1, ease: EASE, stagger: 0.1, scrollTrigger: once(".ct-visit", "top 92%") });
      });
    },
    { scope },
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!v.check(form)) {
      setStatus({ ok: false, msg: "Please fix the highlighted fields." });
      return;
    }
    const fd = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setLoading(true);
    setStatus(null);
    try {
      /* Before 30 Nov the API had no website/source fields, so they travelled at the top of the message:
      const res = await api.submitContact({
        name: fd.name,
        email: fd.email,
        message: [
          cc.source ? `[${cc.source}]` : "",
          fd.website ? `Website: ${fd.website}` : "",
          f.extra && fd[f.extra.name] ? `${f.extra.prefix}: ${fd[f.extra.name]}` : "",
          ...(f.hidden ?? []).map((h) => (fd[h.name] ? `${h.prefix}: ${fd[h.name]}` : "")),
          fd.message,
        ]
          .filter(Boolean)
          .join("\n"),
        phone: fd.phone || undefined,
        company: fd.company || undefined,
      }); */
      // Now each goes in its own field; the page's extra and hidden answers travel as labelled "meta".
      const meta: Record<string, string> = {};
      if (f.extra && fd[f.extra.name]) meta[f.extra.prefix] = fd[f.extra.name];
      for (const h of f.hidden ?? []) if (fd[h.name]) meta[h.prefix] = fd[h.name];
      const res = await api.submitContact({
        name: fd.name,
        email: fd.email,
        message: fd.message || undefined,
        phone: fd.phone || undefined,
        company: fd.company || undefined,
        website: fd.website || undefined,
        source: cc.source || "Contact form",
        meta: Object.keys(meta).length ? meta : undefined,
        _hp: fd._hp || undefined,
      });
      // setStatus({ ok: true, msg: res.message });  (one small grey line under the button before 1 Dec)
      void res;
      setSent({ first: firstName(fd.name) });
      form.reset();
      v.reset();
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        // setErrors(Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v[0]])));
        v.fromServer(err);
        setStatus({ ok: false, msg: "Please check the highlighted fields." });
      } else if (err instanceof ApiError && err.status === 429) {
        setStatus({ ok: false, msg: err.message });
      } else {
        setStatus({ ok: false, msg: `We couldn't send that just now. Try again, or email ${footer.email.label}.` });
      }
    } finally {
      setLoading(false);
    }
  }

  /* Before 30 Nov (server errors only):
  const err = (k: string) => (errors[k] ? <span id={`ct-${k}-err`} className="ct-err">{errors[k]}</span> : null);
  const inv = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `ct-${k}-err` : undefined }); */

  return (
    <section id="contact" ref={scope} aria-labelledby="contact-title" className="ct">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ct-card">
        {!cc.showMarquee ? null : (
        <Marquee duration={45} className="ct-marquee">
          <span className="ct-mi">
            <span className="ct-item hl">
              {closing.marqueeLead.lead} <em>{closing.marqueeLead.accent}</em>
            </span>
            <Mark />
            {closing.marquee.map((m) => (
              <Fragment key={m}>
                <span className="ct-item">{m}</span>
                <Mark />
              </Fragment>
            ))}
          </span>
        </Marquee>
        )}

        <div className="ct-grid">
          <div>
            {cc.kicker ? <p className="ct-kicker">{cc.kicker}</p> : null}
            <BlurReveal as="h2" className="ct-title display">
              <span id="contact-title">
                {cc.title[0]} <span className="ct-red">{cc.title[1]}</span>
              </span>
            </BlurReveal>
            <p className="ct-lead">{cc.body}</p>
          </div>

          {sent ? (
            <div className="ct-form">
              <h3>{cc.formTitle}</h3>
              <FormThanks tone="dark" title={sent.first ? `Thank you, ${sent.first}!` : "Thank you!"} body={thanksFor(cc.source)}>
                <button type="button" onClick={() => setSent(null)}>
                  Send another message →
                </button>
              </FormThanks>
            </div>
          ) : (
          <form className="ct-form" onSubmit={onSubmit} noValidate aria-describedby="ct-status">
              <h3>{cc.formTitle}</h3>
              <div className="ct-fields">
                <label>
                  <span className="fv-lbl">{f.name.label} <Req /></span>
                  <input type="text" required maxLength={80} autoComplete="name" placeholder={f.name.placeholder} {...v.field("name")} />
                  <FieldError v={v} name="name" />
                </label>
                <label>
                  <span className="fv-lbl">{f.email.label} <Req /></span>
                  <input type="email" required maxLength={190} autoComplete="email" inputMode="email" placeholder={f.email.placeholder} {...v.field("email")} />
                  <FieldError v={v} name="email" />
                </label>
                {f.company ? (
                  <label>
                    {f.company.label}
                    <input type="text" maxLength={120} autoComplete="organization" placeholder={f.company.placeholder} {...v.field("company")} />
                    <FieldError v={v} name="company" />
                  </label>
                ) : null}
                {f.phone ? (
                  <label>
                    {f.phone.label}
                    <input type="tel" maxLength={25} autoComplete="tel" inputMode="tel" placeholder={f.phone.placeholder} {...v.field("phone")} />
                    <FieldError v={v} name="phone" />
                  </label>
                ) : null}
                {f.website ? (
                  <label>
                    {f.website.label}
                    <input type="text" inputMode="url" maxLength={200} autoComplete="url" placeholder={f.website.placeholder} {...v.field("website")} />
                    <FieldError v={v} name="website" />
                  </label>
                ) : null}
                {f.extra ? (
                  <label>
                    {f.extra.label}
                    <input type="text" maxLength={500} placeholder={f.extra.placeholder} {...v.field(f.extra.name)} />
                    <FieldError v={v} name={f.extra.name} />
                  </label>
                ) : null}
                <label className="wide">
                  <span className="fv-lbl">{f.message.label} <Req /></span>
                  <textarea required maxLength={2000} placeholder={f.message.placeholder} {...v.field("message")} />
                  <FieldError v={v} name="message" />
                </label>
              </div>
              {(f.hidden ?? []).map((h) => (
                <input key={h.name} type="hidden" name={h.name} id={h.id} defaultValue="" />
              ))}
              {/* Spam trap: hidden from people, bots fill it in and the API quietly drops the message. */}
              <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <button className="ct-btn" type="submit" disabled={loading}>
                {loading ? "Sending…" : cc.submit}
                <span className="ct-arrow" aria-hidden="true">→</span>
              </button>
              <p id="ct-status" role="status" className={`ct-status${status && !status.ok ? " bad" : ""}`}>
                {status?.msg}
              </p>
            </form>
          )}
        </div>

        {!cc.showVisit ? null : (
        <div className="ct-visit">
          <div>
            <h4>Visit</h4>
            <p>
              {footer.address[0]}
              <br />
              {footer.address[1]}, {closing.visitCountry}
            </p>
          </div>
          <div>
            <h4>Talk</h4>
            <p>
              <a href={footer.phone.href}>{footer.phone.label}</a>
              <br />
              <a href={footer.email.href}>{footer.email.label}</a>
            </p>
          </div>
          <div>
            <h4>Follow</h4>
            <p>
              {footer.socials.map((s, i) => (
                <Fragment key={s.label}>
                  {i > 0 ? " · " : null}
                  <a href={s.href}>{s.label}</a>
                </Fragment>
              ))}
            </p>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
