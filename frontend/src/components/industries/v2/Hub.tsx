"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import BlurReveal from "@/components/motion/BlurReveal";
import { gsap, EASE, ScrollTrigger } from "@/lib/gsap";
import { type D, Count, pad, Head, Shell, useV2Motion } from "./shared";

/**
 * /industries hub (27 Nov). On the site's design system, with its own concept: an industry index.
 * Hero · the index (big type rows; the hovered / focused row drives a sticky preview with that industry's photo,
 * promise, what trust is won on and its headline result) · results by industry (one proof figure per industry) ·
 * the journey matrix (how each industry's clients decide, stage by stage, lit column by column) · also working with.
 * Content comes from content/home.ts (names, promises, photos) and each industry page's own content file.
 */
export type HubItem = { name: string; body: string; href: string; wins: string[]; photo: string; thumb: string; page: D };
export type HubData = {
  kicker: string;
  title: string[];
  intro: string;
  items: HubItem[];
  also: { lead: string; rest: string; link: { label: string; href: string } };
};

const STAGES = ["Find", "Check", "Choose", "Stay & refer"];

const CSS = `
/* Hero */
.hb-hero { position: relative; overflow: hidden; padding: clamp(130px, 18vh, 180px) 0 72px; background: radial-gradient(70% 70% at 90% 0%, #1C2A4A 0%, rgba(28,42,74,0) 60%), #0E0E10; color: #fff; }
.hb-crumbs { display: flex; gap: 10px; margin-bottom: 24px; font-size: 14px; color: #9E9AAA; }
.hb-crumbs a { color: #D6D3E0; text-decoration: none; }
/* .hb .hb-h1 { margin: 0; max-width: 15ch; font-size: clamp(2.6rem, 6.4vw, 6rem); ... }  (four lines on desktop before 1 Dec)
   Now three lines on laptops and desktops ("Built for businesses / where trust decides / the sale."), as the testers asked. */
.hb .hb-h1 { margin: 0; max-width: 19ch; font-size: clamp(2.6rem, 5.4vw, 4.9rem); line-height: .98; font-weight: 900; letter-spacing: -.045em; }
.hb-h1 .red { color: #EC565D; }
@media (max-width: 1000px) { .hb-br { display: none; } }
@media (min-width: 1001px) { .hb .hb-h1 { max-width: none; } }
.hb-hero-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; align-items: end; }
.hb-intro { margin: 0; max-width: 44ch; font-size: 19px; line-height: 1.6; color: #C9C6D1; }
.hb-strip { display: flex; gap: 10px; margin-top: 48px; overflow: hidden; }
.hb-strip a { position: relative; flex: 1 1 0; min-width: 0; height: clamp(120px, 16vw, 200px); border-radius: 18px; overflow: hidden; transition: flex-grow .7s cubic-bezier(.16,1,.3,1); }
.hb-strip img { width: 100%; height: 100%; object-fit: cover; display: block; filter: saturate(.85); transition: transform 1s cubic-bezier(.16,1,.3,1); }
.hb-strip span { position: absolute; left: 14px; bottom: 12px; font-size: 13px; font-weight: 800; color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,.6); white-space: nowrap; }
.hb-strip a::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(14,14,16,.75)); }
.hb-strip span { z-index: 1; }
@media (hover: hover) { .hb-strip a:hover { flex-grow: 2.4; } .hb-strip a:hover img { transform: scale(1.06); } }
@media (max-width: 760px) { .hb-strip { display: none; } }
@media (min-width: 1001px) { .hb-hero-row { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 48px; } } /* was 1.4fr / 1fr, gap 64px */

/* The index */
.hb-ix { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.hb-list { list-style: none; margin: 0; padding: 0; border-top: 2px solid #111; counter-reset: ix; }
.hb-list a { position: relative; isolation: isolate; display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 4px 16px; align-items: center; padding: 22px 10px;
  border-bottom: 1px solid #DEDCE3; color: #111; text-decoration: none; }
.hb-list a::before { content: ""; position: absolute; inset: 4px 0; z-index: -1; border-radius: 16px; background: #0E0E10; opacity: 0; transform: scaleY(.6);
  transition: opacity .45s cubic-bezier(.16,1,.3,1), transform .55s cubic-bezier(.16,1,.3,1); }
.hb-list .n { font-size: 14px; font-weight: 800; color: #C4323A; transition: color .4s; }
.hb-list b { font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(28px, 3.6vw, 54px); line-height: 1; font-weight: 900; letter-spacing: -.045em;
  transition: color .4s, transform .6s cubic-bezier(.16,1,.3,1); }
.hb-list .go { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 1.5px solid #DEDCE3; font-size: 18px;
  transition: background-color .4s, border-color .4s, color .4s, transform .6s cubic-bezier(.16,1,.3,1); }
.hb-list small { grid-column: 2; font-size: 15px; color: #5A5664; transition: color .4s; }
.hb-list a.on { color: #fff; }
.hb-list a.on::before { opacity: 1; transform: none; }
.hb-list a.on .n { color: #FF8A8E; }
.hb-list a.on b { transform: translateX(10px); }
.hb-list a.on small { color: #C9C6D1; }
.hb-list a.on .go { background: #D03C44; border-color: #D03C44; color: #fff; transform: rotate(-45deg); }
.hb-list .m-ph { grid-column: 1 / -1; display: block; margin-top: 12px; border-radius: 16px; overflow: hidden; aspect-ratio: 16 / 9; }
.hb-list .m-ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-pv { display: none; }
@media (min-width: 1001px) {
  .hb-ix { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); gap: 56px; align-items: start; }
  .hb-list .m-ph { display: none; }
  .hb-pv { display: block; position: sticky; top: 110px; }
}
.hb-card { position: relative; border-radius: 28px; overflow: hidden; background: #0E0E10; color: #fff; }
.hb-ph { position: relative; aspect-ratio: 4 / 3; overflow: hidden; }
.hb-ph img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.08);
  transition: opacity .7s cubic-bezier(.16,1,.3,1), transform 1.2s cubic-bezier(.16,1,.3,1); }
.hb-ph img.on { opacity: 1; transform: none; }
.hb-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,14,16,0) 50%, #0E0E10 100%); }
.hb-kpi { position: absolute; left: 20px; top: 20px; z-index: 1; padding: 14px 16px; border-radius: 16px; background: rgba(14,14,16,.72); -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.14); }
.hb-kpi b { display: block; font-size: 34px; line-height: 1; font-weight: 900; letter-spacing: -.04em; color: #FF8A8E; }
.hb-kpi span { display: block; margin-top: 4px; font-size: 12.5px; color: #D6D3E0; }
.hb-body { position: relative; padding: 4px 28px 28px; }
.hb-body h3 { margin: 0 0 8px; font-size: 30px; line-height: 1.05; font-weight: 900; letter-spacing: -.03em; }
.hb-body p { margin: 0; font-size: 17px; line-height: 1.55; color: #C9C6D1; }
.hb-wins { margin-top: 18px; padding-top: 16px; border-top: 1px solid #26262C; }
.hb-wins > span { display: block; margin-bottom: 10px; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.hb-wins div { display: flex; flex-wrap: wrap; gap: 8px; }
.hb-wins i { padding: 6px 12px; border-radius: 999px; background: rgba(255,255,255,.08); font-style: normal; font-size: 13.5px; font-weight: 600; }
.hb-swap { animation: hb-in .6s cubic-bezier(.16,1,.3,1); }
@keyframes hb-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

/* Results by industry */
.hb-res { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; border-radius: 26px; overflow: hidden; background: #2A2A30; }
.hb-res a { display: flex; flex-direction: column; gap: 10px; padding: 28px 24px; background: #141417; color: #fff; text-decoration: none; transition: background-color .4s; }
.hb-res a:hover { background: #1C1C21; }
.hb-res .k { font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #FF8A8E; }
.hb-res b { font-size: clamp(44px, 4.6vw, 68px); line-height: .9; font-weight: 900; letter-spacing: -.05em; }
.hb-res p { margin: 0; font-size: 15px; line-height: 1.45; color: #C9C6D1; }
.hb-res em { margin-top: auto; padding-top: 10px; font-style: normal; font-size: 14px; font-weight: 700; color: #8F8C99; transition: color .3s; }
.hb-res a:hover em { color: #FF8A8E; }
@media (min-width: 641px) { .hb-res { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1100px) { .hb-res { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* Journey matrix */
.hb-mx-wrap { overflow-x: auto; border-radius: 24px; background: #fff; scrollbar-width: thin; }
.hb-mx { width: 100%; min-width: 860px; border-collapse: separate; border-spacing: 0; }
.hb-mx th, .hb-mx td { padding: 16px 18px; text-align: left; vertical-align: top; border-bottom: 1px solid #ECEAF0; }
.hb-mx thead th { position: relative; padding-top: 22px; padding-bottom: 18px; font-size: 12px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #8F8C99; }
.hb-mx thead th .n { display: block; margin-bottom: 6px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 26px; letter-spacing: -.03em; color: #111; }
.hb-mx thead th.c.lit .n { color: #EC565D; }
.hb-mx tbody th { width: 220px; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: 18px; font-weight: 900; letter-spacing: -.02em; }
.hb-mx tbody th a { color: #111; text-decoration: none; }
.hb-mx tbody th a:hover { color: #C4323A; }
.hb-mx td { font-size: 15px; line-height: 1.4; color: #5A5664; transition: background-color .5s, color .5s; }
.hb-mx td b { display: block; margin-bottom: 2px; font-size: 16px; color: #111; transition: color .5s; }
.hb-mx td.lit { background: #FDECEC; }
.hb-mx td.lit b { color: #C4323A; }
.hb-mx tbody tr:last-child > * { border-bottom: 0; }

/* Also working with */
.hb-also { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; align-items: center; padding: 40px 32px; border-radius: 28px; background: #D03C44; color: #fff; }
.hb-also p { margin: 0; font-family: var(--font-display-face), 'Inter Tight', sans-serif; font-size: clamp(24px, 2.6vw, 36px); line-height: 1.15; font-weight: 800; letter-spacing: -.02em; }
.hb-also p span { color: #FFE3E4; font-weight: 600; }
.hb-also a { justify-self: start; display: inline-flex; align-items: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 10px; background: #0E0E10; color: #fff; font-weight: 700;
  text-decoration: none; white-space: nowrap; transition: background-color .3s; }
.hb-also a:hover { background: #26262C; }
@media (min-width: 1001px) { .hb-also { grid-template-columns: minmax(0, 1fr) auto; padding: 48px 56px; gap: 48px; } }
`;

export default function Hub({ data: h }: { data: HubData }) {
  const scope = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const cur = h.items[on];
  const kpi = (it: HubItem) => it.page.caseStudy.kpis[0];

  useV2Motion(scope, (once) => {
    gsap.from(".hb-hero .hb-crumbs, .hb-hero .gm-eyebrow, .hb-intro", { y: 20, opacity: 0, duration: 1, ease: EASE, stagger: 0.08, delay: 0.2 });
    gsap.from(".hb-strip a", { y: 60, opacity: 0, duration: 1.2, ease: EASE, stagger: 0.07, delay: 0.5, clearProps: "transform,opacity" });
    gsap.from(".hb-pv", { y: 50, opacity: 0, duration: 1.2, ease: EASE, scrollTrigger: once(".hb-ix") });
    // Matrix: the four stage columns light up in turn as the table scrolls through the view.
    const cols = STAGES.map((_, c) => Array.from(scope.current?.querySelectorAll(`.hb-mx .c${c}`) ?? []));
    let lit = -1;
    ScrollTrigger.create({
      trigger: ".hb-mx",
      start: "top 70%",
      end: "bottom 40%",
      onUpdate: (st) => {
        const c = Math.min(STAGES.length - 1, Math.floor(st.progress * STAGES.length));
        if (c === lit) return;
        cols.forEach((els, k) => els.forEach((e) => e.classList.toggle("lit", k === c)));
        lit = c;
      },
      onLeaveBack: () => {
        cols.flat().forEach((e) => e.classList.remove("lit"));
        lit = -1;
      },
    });
  });

  return (
    <Shell scope={scope} css={CSS} cls="hb">
      {/* Hero */}
      <header className="hb-hero" aria-labelledby="hb-title">
        <div className="gm-wrap">
          <nav className="hb-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Industries</span>
          </nav>
          <p className="gm-eyebrow light">{h.kicker}</p>
          <div className="hb-hero-row">
            <BlurReveal as="h1" className="hb-h1 display" immediate>
              {/* <span id="hb-title">
                {h.title[0]} <span className="red">{h.title[1]}</span> {h.title[2]}
              </span>
                  1 Dec (testers): exactly three lines from 1001px up, "Built for businesses / where trust / decides the sale.",
                  instead of letting the width decide (it gave four lines on wide screens, two on 1366). Phones wrap naturally. */}
              <span id="hb-title">
                {h.title[0].slice(0, h.title[0].lastIndexOf(" "))}
                <br className="hb-br" /> {h.title[0].slice(h.title[0].lastIndexOf(" ") + 1)} <span className="red">{h.title[1]}</span>
                <br className="hb-br" /> {h.title[2]}
              </span>
            </BlurReveal>
            <p className="hb-intro">{h.intro}</p>
          </div>
          <div className="hb-strip">
            {h.items.map((it) => (
              <a key={it.href} href={it.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.photo} alt={it.thumb} fetchPriority="high" />
                <span>{it.name}</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* The index */}
      <section className="gm-sec" aria-labelledby="hb-ix-title">
        <div className="gm-wrap">
          <Head id="hb-ix-title" eyebrow="The industry index" title={["Six industries.", "One question: who do they trust?"]} lead="Pick your industry to see how we win trust where your clients actually decide." />
          <div className="hb-ix">
            <ol className="hb-list">
              {h.items.map((it, i) => (
                <li key={it.href}>
                  <a href={it.href} className={on === i ? "on" : undefined} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                    <span className="n">{pad(i)}</span>
                    <b>{it.name}</b>
                    <span className="go" aria-hidden="true">
                      →
                    </span>
                    <small>{it.body}</small>
                    <span className="m-ph" aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={it.photo} alt="" loading="lazy" />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <aside className="hb-pv" aria-live="polite">
              <div className="hb-card">
                <div className="hb-ph">
                  {h.items.map((it, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={it.href} src={it.photo} alt={i === on ? it.thumb : ""} className={i === on ? "on" : undefined} loading="lazy" />
                  ))}
                  <div className="hb-kpi hb-swap" key={`k${on}`}>
                    <b>{kpi(cur).v}</b>
                    <span>{kpi(cur).k}</span>
                  </div>
                </div>
                <div className="hb-body hb-swap" key={`b${on}`}>
                  <h3 className="display">{cur.name}</h3>
                  <p>{cur.body}</p>
                  <div className="hb-wins">
                    <span>Trust is won on</span>
                    <div>
                      {cur.wins.map((w) => (
                        <i key={w}>{w}</i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Results by industry */}
      <section className="gm-sec dark" aria-labelledby="hb-r-title">
        <div className="gm-wrap">
          <Head id="hb-r-title" light eyebrow="Proof, by industry" title={["Different industries.", "Measured the same way."]} lead="One headline result from each industry's case study. Every figure is tracked, not guessed." />
          <div className="hb-res" data-rise="30">
            {h.items.map((it) => {
              const k = kpi(it);
              return (
                <a key={it.href} href={`${it.href}#case`}>
                  <span className="k">{it.name}</span>
                  <b>
                    <Count text={k.v} />
                  </b>
                  <p>
                    {k.k}
                    {k.d ? ` · ${k.d}` : ""}
                  </p>
                  <em>Read the case study →</em>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey matrix */}
      <section className="gm-sec grey" aria-labelledby="hb-m-title">
        <div className="gm-wrap">
          <Head id="hb-m-title" eyebrow="How clients decide" title={["Same four steps.", "Different in every industry."]} lead="Every client finds you, checks you, chooses you and comes back. What happens at each step is different, so we tune it per industry." />
          <div className="hb-mx-wrap">
            <table className="hb-mx">
              <thead>
                <tr>
                  <th scope="col">Industry</th>
                  {STAGES.map((st, c) => (
                    <th key={st} scope="col" className={`c c${c}`}>
                      <span className="n">{pad(c)}</span>
                      {st}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {h.items.map((it) => (
                  <tr key={it.href}>
                    <th scope="row">
                      <a href={it.href}>{it.name}</a>
                    </th>
                    {it.page.journey.stages.slice(0, 4).map((s, c) => (
                      <td key={s.title} className={`c${c}`}>
                        <b>{s.title}</b>
                        {s.body}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Also working with */}
      <section className="gm-sec" aria-label="Other industries">
        <div className="gm-wrap">
          <div className="hb-also">
            <p>
              {h.also.lead} <span>{h.also.rest}</span>
            </p>
            <a href={h.also.link.href}>
              {h.also.link.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
