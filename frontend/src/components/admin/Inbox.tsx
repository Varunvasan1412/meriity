"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, EASE } from "@/lib/gsap";
import { ago, call, can, fileUrl, kb, metaOf, msgOf, when, type InboxKey, type Me, type Row } from "./api";

/** One item of each inbox, for labels like "Enquiry · #3". */
const ONE: Record<InboxKey, string> = { enquiries: "Enquiry", applications: "Application", downloads: "Guide request", subscribers: "Subscriber" };
import { Avatar, Btn, CopyBtn, Field, Icon, Mark, Modal, Pager, Pill, statusLabel, useEntrance } from "./ui";

type Col = { k: string; label: string; render?: (r: Row) => ReactNode; cls?: string };
export type InboxDef = { key: InboxKey; title: string; eyebrow: string; lead: string; filter: { k: string; label: string }; cols: Col[]; notes: boolean };

const person = (r: Row) => (
  <span className="who">
    <Avatar name={r.name ?? r.first_name ?? r.email} sm coral={r.status === "new"} />
    <span>
      <b>{r.name ?? r.first_name ?? r.email}</b>
      <small>{r.name || r.first_name ? r.email : ""}</small>
    </span>
  </span>
);
const received = (r: Row) => <span title={when(r.created_at)}>{ago(r.created_at)}</span>;

export const INBOXES: InboxDef[] = [
  {
    key: "enquiries",
    eyebrow: "Inbox",
    title: "Enquiries",
    lead: "Book a Growth Call and contact forms from every page of the site.",
    filter: { k: "source", label: "All forms" },
    notes: true,
    cols: [
      { k: "name", label: "From", render: person },
      { k: "company", label: "Business", render: (r) => r.company || r.website || "—" },
      { k: "message", label: "Message", render: (r) => <span className="ad-clip">{r.message || "—"}</span> },
      { k: "source", label: "Form", render: (r) => r.source || "—" },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: received },
    ],
  },
  {
    key: "applications",
    eyebrow: "Careers",
    title: "Applications",
    lead: "Applications for open roles and talent network introductions, with CVs.",
    filter: { k: "role", label: "All roles" },
    notes: true,
    cols: [
      { k: "name", label: "Applicant", render: person },
      { k: "role", label: "Role", render: (r) => (r.kind === "talent" ? <>Talent network{r.area ? <small>{r.area}</small> : null}</> : r.role || "—") },
      { k: "location", label: "Location", render: (r) => r.location || "—" },
      { k: "cv_name", label: "CV", render: (r) => (r.cv_name ? <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="file" size={16} /> Attached</span> : "—") },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: received },
    ],
  },
  {
    key: "downloads",
    eyebrow: "Guides & Playbooks",
    title: "Guide requests",
    lead: "People who asked for a guide. Email it, then mark the request sent.",
    filter: { k: "resource", label: "All guides" },
    notes: false,
    cols: [
      { k: "name", label: "From", render: person },
      { k: "resource", label: "Guide", render: (r) => <b style={{ fontWeight: 700 }}>{r.resource}</b> },
      { k: "company", label: "Business", render: (r) => r.company || "—" },
      { k: "subscribed", label: "Growth Notes", render: (r) => (Number(r.subscribed) ? "Subscribed" : "—") },
      { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> },
      { k: "created_at", label: "Received", render: received },
    ],
  },
  {
    key: "subscribers",
    eyebrow: "Growth Notes",
    title: "Subscribers",
    lead: "Everyone signed up to the Growth Notes newsletter.",
    filter: { k: "source", label: "All sources" },
    notes: false,
    cols: [
      { k: "email", label: "Subscriber", render: person },
      { k: "source", label: "Source", render: (r) => r.source || "—" },
      { k: "page", label: "Signed up on", render: (r) => r.page || "—" },
      // { k: "status", label: "Status", render: (r) => <Pill s={String(r.status)} /> }, (before 1 Dec)
      // 1 Dec, the client's ask: a plain Yes / No column, so it's easy to see who unsubscribed (and when).
      {
        k: "status",
        label: "Unsubscribed",
        render: (r) =>
          r.status === "unsubscribed" ? (
            <span className="ad-yn yes" title={r.unsubscribe_reason ? `Reason: ${r.unsubscribe_reason}` : undefined}>
              Yes
              {r.unsubscribed_at ? <small>{ago(r.unsubscribed_at)}</small> : null}
            </span>
          ) : (
            <span className="ad-yn">No</span>
          ),
      },
      { k: "created_at", label: "Joined", render: received },
    ],
  },
];

export function InboxView({ me, box, counts, openId, setOpenId, toast, refreshCounts }: {
  me: Me;
  box: InboxDef;
  counts?: Record<string, number>;
  openId: number | null;
  setOpenId: (id: number | null) => void;
  toast: (s: string) => void;
  refreshCounts: () => void;
}) {
  const scope = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [dq, setDq] = useState("");
  const [status, setStatus] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: Row[]; total: number; per: number } | null>(null);
  const [facets, setFacets] = useState<{ statuses: string[]; filters: Record<string, string[]> } | null>(null);
  const [err, setErr] = useState("");
  const [tick, setTick] = useState(0);
  useEntrance(scope, [box.key]);

  useEffect(() => {
    const t = setTimeout(() => setDq(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);

  const params = useMemo(() => {
    const p = new URLSearchParams();
    if (dq) p.set("q", dq);
    if (status) p.set("status", status);
    if (filter) p.set(box.filter.k, filter);
    return p;
  }, [dq, status, filter, box.filter.k]);

  useEffect(() => {
    call<{ statuses: string[]; filters: Record<string, string[]> }>(`/admin/${box.key}/facets`).then(setFacets, () => undefined);
  }, [box.key, tick]);

  useEffect(() => setPage(1), [params]);

  useEffect(() => {
    let live = true;
    const p = new URLSearchParams(params);
    p.set("page", String(page));
    call<{ items: Row[]; total: number; per: number }>(`/admin/${box.key}?${p}`).then(
      (d) => {
        if (!live) return;
        setData(d);
        setErr("");
      },
      (x) => live && setErr(msgOf(x)),
    );
    return () => {
      live = false;
    };
  }, [box.key, params, page, tick]);

  // Rows rise in when a page of results arrives.
  useEffect(() => {
    const rows = scope.current?.querySelectorAll(".ad-table tbody tr");
    if (!rows?.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(rows, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE, stagger: 0.025, clearProps: "transform,opacity" });
  }, [data]);

  const changed = () => {
    setTick((t) => t + 1);
    refreshCounts();
  };

  return (
    <div ref={scope}>
      <div className="ad-head" data-in>
        <div>
          <p className="eyebrow">{box.eyebrow}</p>
          <h1 className="disp">{box.title}</h1>
          <p className="lead">{box.lead}</p>
        </div>
        {can(me, `${box.key}.export`) ? (
          <div className="acts">
            <a className="ad-btn ghost" href={fileUrl(`/admin/${box.key}/export?${params}`)}>
              <Icon name="downloads" size={18} /> Export CSV
            </a>
          </div>
        ) : null}
      </div>

      <div className="ad-tabs" role="group" aria-label="Status" data-in>
        {["", ...(facets?.statuses ?? [])].map((s) => (
          <button key={s || "all"} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s ? statusLabel(s) : "All"}
            {s && counts?.[s] ? <i>{counts[s]}</i> : null}
          </button>
        ))}
      </div>
      <div className="ad-tools" data-in>
        <label className="ad-search">
          <Icon name="search" />
          <input type="search" placeholder="Search name, email, text…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </label>
        {facets?.filters[box.filter.k]?.length ? (
          <select className="ad-select" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label={box.filter.label}>
            <option value="">{box.filter.label}</option>
            {facets.filters[box.filter.k]!.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ) : null}
      </div>

      {err ? <p className="ad-msg">{err}</p> : null}
      <div className="ad-table-w" data-lenis-prevent data-in>
        <table className="ad-table">
          <thead>
            <tr>
              {box.cols.map((c) => (
                <th key={c.k}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.items.map((r) => (
              <tr key={String(r.id)} className={r.status === "new" ? "unread" : undefined} onClick={() => setOpenId(Number(r.id))} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpenId(Number(r.id))}>
                {box.cols.map((c, i) => (
                  <td key={c.k} className={c.cls}>
                    {i === 0 && r.status === "new" ? <span className="ad-dot" aria-label="New" /> : null}
                    {c.render ? c.render(r) : String(r[c.k] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {data && !data.items.length ? (
          <p className="ad-empty">
            <b>{dq || status || filter ? "Nothing matches" : "Nothing here yet"}</b>
            {dq || status || filter ? "Try a different search or filter." : "New entries from the website will appear here."}
          </p>
        ) : null}
        {!data && !err ? <p className="ad-empty">Loading…</p> : null}
      </div>
      {/* Before 30 Nov (late): "N in total · page x of y" with ← Newer / Older → buttons. */}
      {data ? <Pager page={page} per={data.per} total={data.total} onPage={(n) => (setPage(n), window.scrollTo({ top: 0, behavior: "smooth" }))} noun={data.total === 1 ? box.title.toLowerCase().replace(/s$/, "") : box.title.toLowerCase()} /> : null}
      {openId !== null ? <Detail me={me} box={box} id={openId} statuses={facets?.statuses ?? []} close={() => setOpenId(null)} changed={changed} toast={toast} /> : null}
    </div>
  );
}

function Detail({ me, box, id, statuses, close, changed, toast }: { me: Me; box: InboxDef; id: number; statuses: string[]; close: () => void; changed: () => void; toast: (s: string) => void }) {
  const [r, setR] = useState<Row | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);
  const [askLeave, setAskLeave] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const canEdit = can(me, `${box.key}.edit`);
  const canDelete = can(me, `${box.key}.delete`);
  const canCv = can(me, "applications.cv");

  useEffect(() => {
    if (panel.current) gsap.fromTo(panel.current, { xPercent: 12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.6, ease: EASE });
    if (scrim.current) gsap.fromTo(scrim.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
  }, []);

  useEffect(() => {
    setR(null);
    call<{ item: Row }>(`/admin/${box.key}/${id}`).then(
      (d) => {
        setR(d.item);
        setNote(String(d.item.admin_note ?? ""));
      },
      (x) => setErr(msgOf(x)),
    );
  }, [box.key, id]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && !confirmDel && !askLeave && leave();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  // An internal note that was typed but not saved: ask before the drawer closes and loses it.
  const dirty = box.notes && !!r && canEdit && note !== String(r.admin_note ?? "");
  function leave() {
    if (dirty) setAskLeave(true);
    else close();
  }

  const patch = async (body: Record<string, string>, msg: string) => {
    setBusy(true);
    setErr("");
    try {
      const d = await call<{ item: Row }>(`/admin/${box.key}/${id}`, { method: "PATCH", json: body });
      setR(d.item);
      changed();
      toast(msg);
      return true;
    } catch (x) {
      setErr(msgOf(x));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    setBusy(true);
    try {
      await call(`/admin/${box.key}/${id}`, { method: "DELETE" });
      changed();
      toast("Deleted");
      close();
    } catch (x) {
      setErr(msgOf(x));
      setBusy(false);
      setConfirmDel(false);
    }
  };

  const fields: [string, ReactNode][] = r
    ? (
        [
          ["Email", r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : null],
          ["Phone", r.phone ? <a href={`tel:${String(r.phone).replace(/\s/g, "")}`}>{r.phone}</a> : null],
          ["Business", r.company],
          ["Website", r.website ? <a href={String(r.website).startsWith("http") ? String(r.website) : `https://${r.website}`} target="_blank" rel="noopener noreferrer">{r.website}</a> : null],
          ["Role", r.kind === "talent" ? "Talent network" : r.role],
          ["Area", r.area],
          ["Location", r.location],
          ["LinkedIn", r.linkedin ? <a href={String(r.linkedin)} target="_blank" rel="noopener noreferrer">{String(r.linkedin).replace(/^https?:\/\/(www\.)?/, "")}</a> : null],
          ["Guide", r.resource],
          ["Growth Notes", r.subscribed !== undefined ? (Number(r.subscribed) ? "Subscribed" : "No") : null],
          ["First name", r.first_name],
          ["Unsubscribed", box.key === "subscribers" ? (r.status === "unsubscribed" ? `Yes${r.unsubscribed_at ? `, ${when(r.unsubscribed_at)}` : ""}` : "No") : null],
          ["Reason given", r.unsubscribe_reason],
          [
            "Unsubscribe link",
            r.unsubscribe_url ? (
              <span className="ad-urlrow">
                <code>{String(r.unsubscribe_url).replace(/^https?:\/\//, "")}</code>
                <CopyBtn text={String(r.unsubscribe_url)} />
              </span>
            ) : null,
          ],
          ["Form", r.source],
          ["Page", r.page],
          ...metaOf(r.meta).map(([k, v]) => [k, v] as [string, ReactNode]),
          ["Received", when(r.created_at)],
          ["Updated", r.updated_at && r.updated_at !== r.created_at ? when(r.updated_at) : null],
        ] as [string, ReactNode][]
      ).filter(([, v]) => v !== null && v !== undefined && v !== "")
    : [];
  const subject = box.key === "applications" ? "Your application to Meriity" : box.key === "downloads" ? `Your guide: ${r?.resource ?? ""}` : "Thanks for getting in touch with Meriity";
  const who = r ? String(r.name ?? r.first_name ?? r.email) : "Loading…";

  return (
    <>
      <div className="ad-scrim" ref={scrim} onClick={leave} />
      <aside className="ad-drawer" ref={panel} role="dialog" aria-modal="true" aria-label={who} data-lenis-prevent>
        <div className="ad-dh">
          <Mark />
          <div className="row">
            <p className="eyebrow light">
              {ONE[box.key]} · #{id}
            </p>
            <button className="ad-x" onClick={leave} aria-label="Close">
              ×
            </button>
          </div>
          <h2 className="disp">{who}</h2>
          {r ? <p>{[r.company || r.role || r.resource, r.created_at ? `received ${ago(r.created_at)}` : ""].filter(Boolean).join(" · ")}</p> : null}
          {r ? <Pill s={String(r.status)} /> : null}
        </div>
        <div className="ad-db">
          {err ? <p className="ad-msg" style={{ marginTop: 0, marginBottom: 18 }}>{err}</p> : null}
          {r ? (
            <>
              <div className="ad-acts">
                {r.email ? (
                  <a className="ad-btn" href={`mailto:${r.email}?subject=${encodeURIComponent(subject)}`}>
                    Reply by email <span className="arr" aria-hidden="true">→</span>
                  </a>
                ) : null}
                {box.key === "applications" && r.cv_name && canCv ? (
                  <>
                    <a className="ad-btn ghost" href={fileUrl(`/admin/applications/${id}/cv?inline=1`)} target="_blank" rel="noopener">
                      <Icon name="file" size={18} /> Open CV
                    </a>
                    <a className="ad-btn ghost" href={fileUrl(`/admin/applications/${id}/cv`)}>
                      Download ({kb(r.cv_size)})
                    </a>
                  </>
                ) : null}
              </div>

              {r.message || r.note ? (
                <>
                  <p className="ad-sec">{box.key === "applications" ? "Their note" : "Message"}</p>
                  <p className="ad-quote">{String(r.message ?? r.note)}</p>
                </>
              ) : null}

              <p className="ad-sec">Details</p>
              <dl className="ad-dl">
                {fields.map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="ad-sec">Status{canEdit ? "" : " · view only"}</p>
              <div className="ad-status">
                {statuses.map((s) => (
                  <button key={s} aria-pressed={r.status === s} disabled={busy || !canEdit} onClick={() => r.status !== s && patch({ status: s }, `Marked ${statusLabel(s).toLowerCase()}`)}>
                    {statusLabel(s)}
                  </button>
                ))}
              </div>

              {box.notes ? (
                <>
                  <p className="ad-sec">Internal note</p>
                  {canEdit ? (
                    <>
                      <Field label="Only the Meriity team sees this">
                        <textarea value={note} maxLength={5000} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Called Tuesday, proposal going out Friday." />
                      </Field>
                      <Btn className="ghost sm" disabled={busy || note === String(r.admin_note ?? "")} onClick={() => patch({ admin_note: note }, "Note saved")}>
                        Save note
                      </Btn>
                    </>
                  ) : (
                    <p className="ad-quote">{String(r.admin_note || "No note yet.")}</p>
                  )}
                </>
              ) : null}
            </>
          ) : null}
        </div>
        <div className="ad-df">
          {canDelete ? (
            <Btn className="danger sm" onClick={() => setConfirmDel(true)} disabled={busy || !r}>
              <Icon name="trash" size={16} /> Delete
            </Btn>
          ) : (
            <span />
          )}
          <Btn className="ghost sm" onClick={leave}>
            Close
          </Btn>
        </div>
      </aside>
      {askLeave ? (
        <Modal title="Save your note?" sub="You've typed an internal note that isn't saved yet." onClose={() => setAskLeave(false)}>
          <div className="row">
            <Btn className="ghost" onClick={close}>
              Discard
            </Btn>
            <Btn
              disabled={busy}
              onClick={async () => {
                if (await patch({ admin_note: note }, "Note saved")) close();
                else setAskLeave(false);
              }}
            >
              Save and close
            </Btn>
          </div>
        </Modal>
      ) : null}
      {confirmDel ? (
        <Modal title="Delete for good?" sub={`${who}'s ${ONE[box.key].toLowerCase()}${box.key === "applications" ? " and their CV" : ""} will be removed. This can't be undone.`} onClose={() => setConfirmDel(false)}>
          <div className="row">
            <Btn className="ghost" onClick={() => setConfirmDel(false)}>
              Keep it
            </Btn>
            <Btn onClick={remove} disabled={busy}>
              Delete
            </Btn>
          </div>
        </Modal>
      ) : null}
    </>
  );
}
