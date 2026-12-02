"use client";

import type { Finding, Report, Urgency } from "@/lib/types";
import { SHOP } from "@/lib/kb/shop";
import { money } from "@/lib/share";
import Chat from "./Chat";

const GROUPS: { key: Urgency; title: string; short: string; note: string }[] = [
  { key: "now", title: "Fix now", short: "Fix now", note: "Safety items or parts about to fail." },
  { key: "soon", title: "Plan for soon", short: "Soon", note: "Best handled in the next month or two." },
  { key: "monitor", title: "Keep an eye on", short: "Watch", note: "No repair needed today. We will check again next visit." },
];

function FindingTag({ f }: { f: Finding }) {
  return (
    <article className={`tag ${f.urgency}`}>
      <div className="tag-top">
        <h3>{f.title}</h3>
        <div>
          {f.price !== null ? (
            <div className="price">{money(f.price)}</div>
          ) : (
            <div className="price quote">Advisor will quote</div>
          )}
          {f.price !== null && f.quantity > 1 && <div className="price-unit">{f.quantity} × {money(f.unitPrice ?? 0)}</div>}
        </div>
      </div>
      <p className="found">{f.found}</p>
      <details>
        <summary>Why it matters and what happens if you wait</summary>
        <div className="more">
          <p>
            <b>Why it matters</b>
            {f.why}
          </p>
          <p>
            <b>If you wait</b>
            {f.ifWait}
          </p>
        </div>
      </details>
      <p className="tech">
        Technician&apos;s note: <q>{f.techNote}</q>
      </p>
    </article>
  );
}

export default function ReportView({ report, withChat = true }: { report: Report; withChat?: boolean }) {
  const v = report.vehicle;
  const counts = { now: 0, soon: 0, monitor: 0 } as Record<Urgency, number>;
  for (const f of report.findings) counts[f.urgency]++;

  return (
    <div className="report">
      <header className="r-head">
        <div className="r-shop">
          {SHOP.name}
          <small>{SHOP.city}</small>
        </div>
        <a className="r-call" href={SHOP.phoneHref}>
          Call the shop
        </a>
      </header>

      <div className="r-body">
        <section className="r-hello">
          <h1>Hi {report.customerName},</h1>
          <p>{report.summary}</p>
        </section>

        <div className="plate" aria-label={`${v.year} ${v.make} ${v.model}, ${v.mileage.toLocaleString("en-US")} miles`}>
          <div className="p-top">{v.make.toUpperCase()}</div>
          <div className="p-main">
            {v.year} {v.model.toUpperCase()}
          </div>
          <div className="p-bottom">{v.mileage.toLocaleString("en-US")} miles</div>
        </div>

        <nav className="tally" aria-label="Summary">
          {GROUPS.map((g) => (
            <a key={g.key} href={`#group-${g.key}`} className={`t-${g.key}`}>
              <div className="t-count">{counts[g.key]}</div>
              <div className="t-label">{g.short}</div>
              <div className="t-sum">{report.totals[g.key] ? money(report.totals[g.key]) : g.key === "monitor" ? "No cost today" : "None"}</div>
            </a>
          ))}
        </nav>

        {GROUPS.map((g) => {
          const items = report.findings.filter((f) => f.urgency === g.key);
          if (!items.length) return null;
          return (
            <section key={g.key} id={`group-${g.key}`} className={`group group-${g.key}`}>
              <h2>
                <span className="swatch" aria-hidden />
                {g.title}
              </h2>
              <p className="group-note">{g.note}</p>
              <div className="cards">
                {items.map((f, i) => (
                  <FindingTag key={`${f.code}-${i}`} f={f} />
                ))}
              </div>
            </section>
          );
        })}

        <section className="box">
          <h2>Safety recalls</h2>
          {report.recallStatus === "found" && report.recalls.length > 0 ? (
            <>
              <p className="muted" style={{ marginBottom: 10 }}>
                From the NHTSA government database for {v.year} {v.make} {v.model} models. Ask any {v.make} dealer whether these apply to
                your car.
              </p>
              {report.recalls.map((r) => (
                <div className="recall" key={r.campaign}>
                  <div className="rc-comp">{r.component.split(":")[0].toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}</div>
                  <p>{r.plain}</p>
                  <div className="rc-id">NHTSA campaign {r.campaign}</div>
                  <span className="recall-free">Free repair at a {v.make} dealer</span>
                </div>
              ))}
            </>
          ) : report.recallStatus === "none" ? (
            <p className="muted">
              NHTSA lists no recalls for {v.year} {v.make} {v.model} models.
            </p>
          ) : (
            <p className="muted">The government recall database did not respond. Your advisor will check it for you.</p>
          )}
        </section>

        {report.upcoming.length > 0 && (
          <section className="box">
            <h2>Coming up on your schedule</h2>
            <ul className="upcoming">
              {report.upcoming.map((u) => (
                <li key={u.code}>
                  <div>
                    {u.name}
                    <div className="u-when">
                      {u.status === "coming up"
                        ? `Due at ${u.milestone.toLocaleString("en-US")} miles, in about ${u.milesAway.toLocaleString("en-US")} miles`
                        : `Was due at ${u.milestone.toLocaleString("en-US")} miles`}
                    </div>
                  </div>
                  <div>{money(u.price)}</div>
                </li>
              ))}
            </ul>
            <p className="muted" style={{ marginTop: 8 }}>
              {report.scheduleExact ? `Typical ${v.make} intervals.` : "General intervals."} We do not have your full service history, so check
              your owner&apos;s manual or ask us.
            </p>
          </section>
        )}

        <section className="approve">
          <h2>Ready to decide?</h2>
          <p>
            Approve all, some or none of these. We never start work you have not approved. Call {SHOP.advisor} or reply to the text.
          </p>
          <a href={SHOP.phoneHref}>Call {SHOP.advisor} at {SHOP.phone}</a>
        </section>

        {withChat && <Chat report={report} />}

        <p className="fine">
          Prices include parts and labor at our posted rate of ${SHOP.laborRate} an hour. Sales tax and shop supplies (capped at $35) are added at
          checkout. Prices are good for 30 days. Explanations are written with AI from our technician&apos;s notes and our shop&apos;s service
          guide, and reviewed by your advisor. {SHOP.name} is a pilot shop for Plain Auto Talk.
        </p>
      </div>
    </div>
  );
}
