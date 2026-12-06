"use client";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { gsap, EASE } from "@/lib/gsap";
import { Shell, useScope, useV2Motion } from "@/components/industries/v2/shared";
import { TOPIC_CSS } from "@/components/insights/InsightTopic";
import { PAGE_CSS, PageHeroCopy } from "@/components/about/Culture";
import { legalDocs, legalShared as L, type LegalBlock, type LegalDoc } from "@/content/legal";

/**
 * Legal pages (30 Nov): Terms & Conditions (/terms), Privacy Policy (/privacy) and Cookie Policy (/cookie-policy),
 * redesigned in the site's theme with the live pages' wording. Same parts as the other inner pages: dark hero with
 * drifting light, crumbs, blur-in headline and an "at a glance" card, the three policies as tabs along its foot;
 * then numbered sections beside a sticky "On this page" list that follows your place, a thin coral reading bar, a
 * navy contact card and the other two policies (navy rising fill on hover).
 */
const CSS = `
.lg .it-h1 { font-size: clamp(48px, min(6.6vw, 11.5vh), 112px); }
.lg .pg-hero { isolation: isolate; overflow: hidden; }
.lg .pg-hero-grid { align-items: center; }
.lg .it-lead { font-size: 19px; }
@media (min-width: 1001px) and (max-height: 820px) { .lg .it-lead { font-size: 17.5px; margin: 18px 0 24px; } }

/* at a glance */
.lg-facts { position: relative; isolation: isolate; padding: 28px; border-radius: 26px; background: linear-gradient(160deg, #1A3A6E 0%, #14305E 55%, #10264B 100%); color: #fff;
  box-shadow: 0 70px 120px -60px rgba(8,20,45,.95), inset 0 1px 0 rgba(255,255,255,.08); overflow: hidden; }
.lg-facts .cu-mark { position: absolute; right: -18px; bottom: -26px; width: 170px; color: rgba(255,255,255,.06); z-index: -1; }
.lg-facts small { display: block; margin-bottom: 14px; font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #FF8A8E; }
.lg-facts dl { margin: 0; }
.lg-facts dl div { display: grid; grid-template-columns: minmax(0, 130px) minmax(0, 1fr); gap: 16px; padding: 14px 0; border-top: 1px solid rgba(255,255,255,.12); }
.lg-facts dt { font-size: 14px; color: #AEB8CF; }
.lg-facts dd { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 17px; font-weight: 700; color: #fff; }
.lg-facts dd a { color: inherit; text-decoration: none; background: linear-gradient(#FF8A8E, #FF8A8E) 0 100% / 0 1.5px no-repeat; transition: background-size .5s cubic-bezier(.16,1,.3,1); }
.lg-facts dd a:hover { background-size: 100% 1.5px; }
.lg-q { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; margin-top: 10px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.12); }
.lg-q span { font-size: 14px; color: #AEB8CF; }
.lg-q a { font-weight: 800; color: #FF8A8E; text-decoration: none; }
.lg-q a:hover { color: #fff; }
@media (min-width: 761px) { .lg-facts { padding: 34px; } }

/* body + contents */
.lg-wrap { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; justify-content: center; padding-top: 56px; padding-bottom: 80px; }
.lg-toc { display: none; }
@media (min-width: 761px) { .lg-wrap { padding-top: 88px; padding-bottom: 112px; } }
@media (min-width: 1101px) {
  .lg-wrap { grid-template-columns: 280px minmax(0, 780px); gap: 80px; }
  .lg-toc { display: block; position: sticky; top: 110px; align-self: start; max-height: calc(100vh - 140px); overflow-y: auto; scrollbar-width: none; }
  .lg-toc::-webkit-scrollbar { display: none; }
}
.lg-toc p { margin: 0 0 12px; font-size: 13px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase; color: #C4323A; }
.lg-toc ol { list-style: none; margin: 0; padding: 0; border-left: 2px solid #E4E2E8; }
.lg-toc a { display: grid; grid-template-columns: 30px minmax(0, 1fr); padding: 7px 0 7px 16px; margin-left: -2px; border-left: 2px solid transparent; font-size: 14.5px; line-height: 1.4;
  color: #5A5664; text-decoration: none; transition: color .3s, border-color .3s; }
.lg-toc a i { font-style: normal; font-weight: 800; color: #A9A5B3; transition: color .3s; }
.lg-toc a:hover { color: #111; }
.lg-toc a.on { color: #111; font-weight: 700; border-left-color: #EC565D; }
.lg-toc a.on i { color: #C4323A; }

.lg-doc { min-width: 0; }
.lg-intro { margin: 0 0 8px; padding: 22px 24px; border-radius: 16px; background: #F2F2F3; border-left: 4px solid #EC565D; font-size: 17px; line-height: 1.6; color: #2B2833; }
.lg-sec { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; padding: 36px 0; border-bottom: 1px solid #E4E2E8; scroll-margin-top: 100px; }
.lg-sec:first-of-type { padding-top: 0; }
.lg-no { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 14px; font-weight: 800; letter-spacing: 1.6px; color: #C4323A; }
.lg-sec h2 { margin: 0 0 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; line-height: 1.12; font-weight: 900; letter-spacing: -.03em; color: #111; }
.lg-sec p { margin: 0 0 14px; font-size: 17px; line-height: 1.75; color: #2B2833; }
.lg-sec p:last-child { margin-bottom: 0; }
.lg-sec a { color: #C4323A; font-weight: 700; text-decoration: none; background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1.5px no-repeat; }
.lg-sec a:hover { color: #14305E; }
.lg-sec strong { color: #111; }
.lg-ul { list-style: none; margin: 4px 0 14px; padding: 0; }
.lg-ul:last-child { margin-bottom: 0; }
.lg-ul li { position: relative; padding: 9px 0 9px 30px; font-size: 17px; line-height: 1.6; color: #2B2833; }
.lg-ul li + li { border-top: 1px dashed #E4E2E8; }
.lg-ul li::before { content: ""; position: absolute; left: 4px; top: 18px; width: 9px; height: 9px; border-right: 2.5px solid #EC565D; border-top: 2.5px solid #EC565D; transform: rotate(45deg); }
.lg-note { margin: 6px 0 0; padding: 14px 18px; border-radius: 12px; background: #FFF1F1; font-size: 15.5px; line-height: 1.55; color: #5A2A2D; }
.lg-note b { color: #C4323A; }
.lg-cards { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; margin-top: 6px; }
.lg-cards li { list-style: none; position: relative; isolation: isolate; overflow: hidden; padding: 24px; border-radius: 18px; background: #F2F2F3; }
.lg-cards li::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #093160; transform: scaleY(0); transform-origin: bottom; transition: transform .7s cubic-bezier(.16,1,.3,1); }
.lg-cards .n { font-size: 13px; font-weight: 800; letter-spacing: 1.4px; color: #C4323A; transition: color .5s; }
.lg-cards b { display: block; margin: 8px 0 8px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 19px; line-height: 1.2; color: #111; transition: color .5s; }
.lg-cards p { margin: 0; font-size: 15.5px; line-height: 1.6; color: #5A5664; transition: color .5s; }
.lg-cards .tools { margin-top: 14px; padding-top: 12px; border-top: 1px solid #E4E2E8; font-size: 13.5px; color: #5A5664; transition: color .5s, border-color .5s; }
.lg-cards .tools span { display: block; margin-bottom: 2px; font-size: 11.5px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #C4323A; transition: color .5s; }
@media (hover: hover) {
  .lg-cards li:hover::before { transform: scaleY(1); }
  .lg-cards li:hover b { color: #fff; }
  .lg-cards li:hover p, .lg-cards li:hover .tools { color: #C7CFE0; }
  .lg-cards li:hover .tools { border-color: rgba(255,255,255,.16); }
  .lg-cards li:hover .n, .lg-cards li:hover .tools span { color: #FF8A8E; }
}
@media (min-width: 761px) {
  .lg-sec { grid-template-columns: 64px minmax(0, 1fr); gap: 0 12px; padding: 44px 0; }
  .lg-no { padding-top: 7px; font-size: 15px; }
  .lg-sec h2 { font-size: 32px; margin-bottom: 14px; }
  .lg-sec p, .lg-ul li { font-size: 18px; }
  .lg-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* contact card */
.lg-contact { margin-top: 48px; padding: 30px; border-radius: 24px; background: #14305E; color: #fff; scroll-margin-top: 100px; position: relative; isolation: isolate; overflow: hidden; }
.lg-contact .cu-mark { position: absolute; right: -20px; top: -30px; width: 200px; color: rgba(255,255,255,.05); z-index: -1; }
.lg-contact .lg-no { color: #FF8A8E; }
.lg-contact h2 { margin: 8px 0 10px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 30px; line-height: 1.1; font-weight: 900; letter-spacing: -.03em; }
.lg-contact > p { margin: 0 0 22px; max-width: 560px; font-size: 17px; line-height: 1.6; color: #C7CFE0; }
.lg-contact dl { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 32px; margin: 0 0 26px; }
.lg-contact dl div { padding: 12px 0; border-top: 1px solid rgba(255,255,255,.14); }
.lg-contact dt { font-size: 12.5px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: #AEB8CF; }
.lg-contact dd { margin: 4px 0 0; font-size: 17px; font-weight: 600; }
.lg-contact dd a { color: #fff; text-decoration: none; }
.lg-contact dd a:hover { color: #FF8A8E; }
@media (min-width: 761px) { .lg-contact { padding: 44px; } .lg-contact h2 { font-size: 40px; } .lg-contact dl { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* other policies */
.lg-others { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.lg-others a { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 150px; padding: 28px 30px;
  border-radius: 22px; background: #fff; color: #111; text-decoration: none; }
.lg-others a::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #093160; transform: scaleY(0); transform-origin: bottom; transition: transform .7s cubic-bezier(.16,1,.3,1); }
.lg-others small { display: block; margin-bottom: 8px; font-size: 12.5px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #C4323A; transition: color .5s; }
.lg-others b { display: block; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(26px, 2.6vw, 38px); line-height: 1.05; font-weight: 900; letter-spacing: -.035em; transition: color .5s; }
.lg-others .arr { flex: none; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 50%; border: 1.5px solid #D6D3DD; font-size: 20px;
  transition: border-color .5s, color .5s, transform .7s cubic-bezier(.16,1,.3,1); }
@media (hover: hover) {
  .lg-others a:hover::before { transform: scaleY(1); }
  .lg-others a:hover b { color: #fff; }
  .lg-others a:hover small { color: #FF8A8E; }
  .lg-others a:hover .arr { color: #fff; border-color: rgba(255,255,255,.4); transform: translateX(6px); }
}
@media (min-width: 761px) { .lg-others { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; } .lg-others a { min-height: 190px; padding: 36px 40px; } }

.lg-progress { position: fixed; left: 0; top: 0; z-index: 150; height: 3px; width: 100%; background: #EC565D; transform: scaleX(0); transform-origin: left; pointer-events: none; }
`;

const Mark = () => (
  <svg className="cu-mark" viewBox="0 0 120 110" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 52 60 14l50 38" />
    <path d="M10 92 60 54l50 38" />
  </svg>
);

const no = (i: number) => String(i + 1).padStart(2, "0");

/** Paragraph text: **bold** and [label](href) links. */
function Rich({ t }: { t: string }) {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index));
    if (m[1]) out.push(<strong key={m.index}>{m[1]}</strong>);
    else out.push(<Link key={m.index} href={m[3]}>{m[2]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return <>{out}</>;
}

function Block({ b }: { b: LegalBlock }) {
  if ("p" in b) return <p><Rich t={b.p} /></p>;
  if ("note" in b)
    return (
      <p className="lg-note">
        <b>Note:</b> {b.note}
      </p>
    );
  if ("ul" in b)
    return (
      <ul className="lg-ul">
        {b.ul.map((li) => (
          <li key={li}><Rich t={li} /></li>
        ))}
      </ul>
    );
  return (
    <ul className="lg-cards">
      {b.cards.map((c, i) => (
        <li key={c.title}>
          <span className="n">{no(i)}</span>
          <b>{c.title}</b>
          <p>{c.body}</p>
          {c.tools ? (
            <div className="tools">
              <span>Tools used</span>
              {c.tools}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const scope = useScope();
  const toc = [...doc.sections.map((s) => ({ id: s.id, label: s.title })), { id: doc.contact.id, label: doc.contact.title }];
  const others = legalDocs.filter((d) => d.slug !== doc.slug);
  const [on, setOn] = useState(-1);
  const bar = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLElement>(null);

  // Reading bar + "On this page" highlight.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = body.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const p = Math.min(1, Math.max(0, (h * 0.2 - r.top) / (r.height - h * 0.6)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      let cur = 0;
      toc.forEach((t, i) => {
        const s = document.getElementById(t.id);
        if (s && s.getBoundingClientRect().top < 180) cur = i;
      });
      setOn(r.top < 180 ? cur : -1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useV2Motion(scope, (once) => {
    gsap.from(".it-crumbs, .pg-hero .gm-eyebrow, .it-lead, .pg-ctas", { y: 22, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2, clearProps: "transform,opacity" });
    const f = gsap.timeline({ delay: 0.45 });
    f.from(".lg-facts", { y: 60, opacity: 0, duration: 1.3, ease: EASE, clearProps: "transform,opacity" })
      .from(".lg-facts dl div, .lg-q", { x: 24, opacity: 0, duration: 0.9, ease: EASE, stagger: 0.07, clearProps: "transform,opacity" }, 0.35)
      .from(".lg-facts .cu-mark", { y: 40, opacity: 0, duration: 1.4, ease: EASE }, 0.4);
    gsap.from(".lg .it-tabs a", { y: 14, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.06, delay: 0.7, clearProps: "transform,opacity" });
    gsap.from(".lg-toc", { y: 24, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".lg-wrap", "top 80%") });
    gsap.utils.toArray<HTMLElement>(".lg-sec, .lg-intro").forEach((el) =>
      gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(el, "top 90%") }),
    );
    gsap.from(".lg-contact", { y: 50, opacity: 0, duration: 1.2, ease: EASE, clearProps: "transform,opacity", scrollTrigger: once(".lg-contact", "top 88%") });
    gsap.from(".lg-contact dl div", { y: 16, opacity: 0, duration: 0.8, ease: EASE, stagger: 0.06, delay: 0.3, clearProps: "transform,opacity", scrollTrigger: once(".lg-contact", "top 88%") });
  });

  return (
    <Shell scope={scope} css={TOPIC_CSS + PAGE_CSS + CSS} cls="it lg">
      <div className="lg-progress" ref={bar} aria-hidden="true" />

      {/* HERO */}
      <header className="it-hero pg-hero" id="top" aria-labelledby="pg-title">
        <div className="cu-bg v2-loop" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="gm-wrap">
          <div className="it-hero-copy">
            <div className="pg-hero-grid">
              <PageHeroCopy
                crumbs={L.crumbs}
                here={doc.tab}
                eyebrow={L.eyebrow}
                title={doc.title}
                lead={doc.lead}
                primary={{ label: "Read the policy", href: `#${doc.sections[0].id}` }}
                secondary={{ label: "Ask us a question", href: `#${doc.contact.id}` }}
              />
              <aside className="lg-facts" aria-label={L.factsK}>
                <Mark />
                <small>{L.factsK}</small>
                <dl>
                  {doc.facts.map((f) => (
                    <div key={f.k}>
                      <dt>{f.k}</dt>
                      <dd>{f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{f.v}</a> : f.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="lg-q">
                  <span>{L.questions.k}</span>
                  <a href={L.questions.href}>{L.questions.label}</a>
                </div>
              </aside>
            </div>
          </div>
          <nav className="it-tabs" aria-label="Legal">
            {legalDocs.map((d) => (
              <Link key={d.slug} href={d.href} aria-current={d.slug === doc.slug ? "page" : undefined}>
                {d.tab}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* BODY */}
      <div className="gm-wrap lg-wrap">
        <aside className="lg-toc" aria-label={L.tocK}>
          <p>{L.tocK}</p>
          <ol>
            {toc.map((t, i) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className={on === i ? "on" : undefined}>
                  <i>{no(i)}</i>
                  <span>{t.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="lg-doc" ref={body} aria-label={doc.tab}>
          {doc.intro?.map((p) => (
            <p className="lg-intro" key={p}>
              {p}
            </p>
          ))}
          {doc.intro ? <div style={{ height: 36 }} aria-hidden="true" /> : null}
          {doc.sections.map((s, i) => (
            <section className="lg-sec" id={s.id} key={s.id} aria-labelledby={`${s.id}-h`}>
              <span className="lg-no" aria-hidden="true">{no(i)}</span>
              <div>
                <h2 id={`${s.id}-h`}>{s.title}</h2>
                {s.blocks.map((b, j) => (
                  <Fragment key={j}>
                    <Block b={b} />
                  </Fragment>
                ))}
              </div>
            </section>
          ))}

          <section className="lg-contact" id={doc.contact.id} aria-labelledby="lg-contact-h">
            <Mark />
            <span className="lg-no">{no(doc.sections.length)}</span>
            <h2 id="lg-contact-h">{doc.contact.title}</h2>
            <p>{doc.contact.body}</p>
            <dl>
              {doc.contact.lines.map((l) => (
                <div key={l.k}>
                  <dt>{l.k}</dt>
                  <dd>{l.href ? <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.v}</a> : l.v}</dd>
                </div>
              ))}
            </dl>
            <a className="gm-btn red" href="mailto:info@meriity.com">
              Email us
              <span className="gm-arr" aria-hidden="true">
                →
              </span>
            </a>
          </section>
        </article>
      </div>

      {/* OTHER POLICIES */}
      <section className="pg-sec grey" aria-labelledby="lg-others-h">
        <div className="gm-wrap">
          <div className="it-row">
            <div>
              <p className="gm-eyebrow">{L.others.eyebrow}</p>
              <h2 className="it-h2 display" id="lg-others-h">
                {L.others.title[0]} <span className="red">{L.others.title[1]}</span>
              </h2>
            </div>
          </div>
          <div className="lg-others" data-rise="40">
            {others.map((d) => (
              <Link key={d.slug} href={d.href}>
                <span>
                  <small>{L.eyebrow}</small>
                  <b>{d.tab}</b>
                </span>
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
