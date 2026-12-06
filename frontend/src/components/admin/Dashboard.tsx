"use client";
import { useRef } from "react";
import BlurReveal from "@/components/motion/BlurReveal";
import { ago, greeting, toDate, type InboxKey, type Me, type Row, type Stats, type View } from "./api";
import { Avatar, Btn, CountUp, Mark, Pill, Spark, statusLabel, useEntrance } from "./ui";

const CARDS: { v: InboxKey; k: string; sub: (n: number) => string }[] = [
  { v: "enquiries", k: "Enquiries", sub: (n) => `${n} this week` },
  { v: "applications", k: "Applications", sub: (n) => `${n} this week` },
  { v: "subscribers", k: "Subscribers", sub: (n) => `${n} joined this week` }, // "· N unsubscribed" is added below (1 Dec)
  { v: "downloads", k: "Guide requests", sub: (n) => `${n} this week` },
];

export default function Dashboard({ me, stats, go, open }: { me: Me; stats: Stats | null; go: (v: View) => void; open: (v: InboxKey, id: number) => void }) {
  const scope = useRef<HTMLDivElement>(null);
  useEntrance(scope, [!!stats]);
  const first = me.admin.name.split(" ")[0];

  if (!stats) return <p className="ad-empty">Loading…</p>;

  const newE = stats.enquiries?.new ?? 0;
  const newA = stats.applications?.new ?? 0;
  const waiting = [newE ? `${newE} new enquir${newE === 1 ? "y" : "ies"}` : "", newA ? `${newA} new application${newA === 1 ? "" : "s"}` : ""].filter(Boolean);

  // Everything that came in, per day, over the last 14 days.
  const total = stats.days.map((_, i) =>
    (["enquiries", "applications", "subscribers", "downloads"] as const).reduce((sum, k) => sum + (stats[k]?.series[i] ?? 0), 0),
  );
  const max = Math.max(1, ...total);
  const day = (s: string) => toDate(s + " 00:00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short", timeZone: "UTC" });

  const breakdown = (rec: Record<string, number> | undefined, order: string[]) => {
    const rows = Object.entries(rec ?? {}).sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
    const top = Math.max(1, ...rows.map(([, n]) => n));
    return { rows, top };
  };

  return (
    <div ref={scope}>
      <section className="ad-hero" data-in>
        <Mark />
        <div>
          <p className="eyebrow light">{new Date().toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long" })}</p>
          <BlurReveal as="h1" className="disp" immediate>
            <span>
              {greeting()}, <span className="red">{first}.</span>
            </span>
          </BlurReveal>
          <p>{waiting.length ? `${waiting.join(" and ")} waiting for a reply.` : "You're all caught up. Nothing new is waiting."}</p>
          <div className="acts">
            {stats.enquiries ? (
              <Btn arrow onClick={() => go("enquiries")}>
                Open enquiries
              </Btn>
            ) : null}
            {stats.applications ? (
              <Btn className="light" onClick={() => go("applications")}>
                Applications
              </Btn>
            ) : null}
          </div>
        </div>
        <div className="ad-hero-chart">
          <small>Last 14 days · everything that came in</small>
          <div className="ad-bars">
            {total.map((n, i) => (
              <span key={stats.days[i]} className={i === total.length - 1 ? "today" : undefined} style={{ height: `${Math.max(3, (n / max) * 100)}%` }}>
                <em>
                  {n} · {day(stats.days[i]!)}
                </em>
              </span>
            ))}
          </div>
          <div className="ad-bars-x">
            <span>{day(stats.days[0]!)}</span>
            <span>Today</span>
          </div>
        </div>
      </section>

      <div className="ad-stats">
        {CARDS.filter((c) => stats[c.v]).map((c) => {
          const b = stats[c.v]!;
          return (
            <button key={c.v} className="ad-stat rise" onClick={() => go(c.v)} data-in>
              <span className="top">
                <small>{c.k}</small>
                {b.new ? <span className="flag">{b.new} new</span> : null}
              </span>
              <CountUp value={b.total} />
              <span className="sub">{c.sub(b.week)}{c.v === "subscribers" && stats.subscribers?.left ? ` · ${stats.subscribers.left} unsubscribed` : ""}</span>
              <Spark data={b.series} />
            </button>
          );
        })}
      </div>

      <div className="ad-grid three">
        {stats.enquiries ? (
          <Bars title="Enquiries by status" go={() => go("enquiries")} {...breakdown(stats.enquiries.byStatus, ["new", "in_progress", "closed", "spam"])} />
        ) : null}
        {stats.enquiries ? (
          <Bars
            title="Enquiries by form"
            go={() => go("enquiries")}
            rows={Object.entries(stats.enquiries.bySource).map(([k, n]) => [k || "Contact form", n] as [string, number])}
            top={Math.max(1, ...Object.values(stats.enquiries.bySource))}
            raw
          />
        ) : null}
        {stats.applications ? (
          <Bars title="Hiring pipeline" go={() => go("applications")} {...breakdown(stats.applications.byStatus, ["new", "reviewing", "shortlisted", "interview", "hired", "rejected"])} />
        ) : null}
      </div>

      <div className="ad-grid two">
        {stats.recent.enquiries ? <Recent title="Latest enquiries" rows={stats.recent.enquiries} kind="enquiries" go={go} open={open} /> : null}
        {stats.recent.applications ? <Recent title="Latest applications" rows={stats.recent.applications} kind="applications" go={go} open={open} /> : null}
      </div>
    </div>
  );
}

function Bars({ title, rows, top, go, raw }: { title: string; rows: [string, number][]; top: number; go: () => void; raw?: boolean }) {
  return (
    <section className="ad-panel" data-in>
      <header>
        <h2>{title}</h2>
        <button className="ad-link" onClick={go}>
          View →
        </button>
      </header>
      {rows.length ? (
        <ul className="ad-hbars">
          {rows.map(([k, n]) => (
            <li key={k} className={k === "new" ? "hot" : undefined}>
              <span>{raw ? k : statusLabel(k)}</span>
              <b>{n}</b>
              <span className="track">
                <i style={{ width: `${(n / top) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ad-empty">Nothing yet.</p>
      )}
    </section>
  );
}

function Recent({ title, rows, kind, go, open }: { title: string; rows: Row[]; kind: InboxKey; go: (v: View) => void; open: (v: InboxKey, id: number) => void }) {
  return (
    <section className="ad-panel" data-in>
      <header>
        <h2>{title}</h2>
        <button className="ad-link" onClick={() => go(kind)}>
          View all →
        </button>
      </header>
      {rows.length ? (
        <ul className="ad-list">
          {rows.map((r) => (
            <li key={String(r.id)}>
              <button className="rise" onClick={() => open(kind, Number(r.id))}>
                <Avatar name={r.name} sm coral={r.status === "new"} />
                <b>{r.name}</b>
                <Pill s={String(r.status)} />
                <small>
                  {kind === "enquiries" ? r.company || r.source || r.email : r.kind === "talent" ? "Talent network" : r.role} · {ago(r.created_at)}
                </small>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ad-empty">
          <b>Nothing yet</b>New entries from the website will show up here.
        </p>
      )}
    </section>
  );
}
