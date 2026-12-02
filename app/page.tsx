"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ReportView from "@/components/ReportView";
import { DEMO_CARS } from "@/lib/demo";
import { MAKES_MODELS } from "@/lib/kb/schedules";
import { reportLink } from "@/lib/share";
import type { Report } from "@/lib/types";

const STEPS = [
  "Reading the technician's notes",
  "Matching Hillcrest's service menu and prices",
  "Checking NHTSA safety recalls",
  "Writing plain English explanations",
];

export default function AdvisorPage() {
  const [sample, setSample] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [mileage, setMileage] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [toast, setToast] = useState("");
  const [origin, setOrigin] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOrigin(window.location.origin), []);

  const models = useMemo(() => MAKES_MODELS[make] ?? [], [make]);
  const link = report && origin ? reportLink(origin, report) : "";

  function loadSample(id: string) {
    const d = DEMO_CARS.find((c) => c.id === id);
    if (!d) return;
    setSample(id);
    setCustomerName(d.customerName);
    setYear(String(d.year));
    setMake(d.make);
    setModel(d.model);
    setMileage(d.mileage.toLocaleString("en-US"));
    setNotes(d.notes);
    setError("");
  }

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }

  async function copy(text: string, msg: string) {
    try {
      await navigator.clipboard.writeText(text);
      flash(msg);
    } catch {
      flash("Copy is blocked in this browser. Select the text instead.");
    }
  }

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError("");
    setReport(null);
    setBusy(true);
    setStep(0);
    timers.current.forEach(clearTimeout);
    timers.current = [1100, 2300, 3600].map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    if (window.innerWidth < 960) setTimeout(() => stageRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ customerName, year, make, model, mileage, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setReport(data.report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      timers.current.forEach(clearTimeout);
      setBusy(false);
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="wordmark" href="/">
            <img src="/icon.svg" alt="" />
            Plain Auto Talk
          </a>
          <div className="topbar-shop">
            Pilot shop <strong>Hillcrest Auto Care</strong>, Dallas
          </div>
        </div>
      </header>

      <main className="workspace">
        <form className="panel form-panel" onSubmit={generate}>
          <h1>New customer report</h1>
          <p className="lede">Paste what the technician wrote. Plain Auto Talk explains it so your customer can decide.</p>

          <div className="samples">
            <div className="samples-label">Load a sample car</div>
            <div className="sample-row">
              {DEMO_CARS.map((d) => (
                <button key={d.id} type="button" className="sample-btn" aria-pressed={sample === d.id} onClick={() => loadSample(d.id)}>
                  <span className="s-car">
                    {d.year} {d.model}
                  </span>
                  <span className="s-who">{d.customerName}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="fields">
            <div className="field full">
              <label htmlFor="name">Customer first name</label>
              <input id="name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Sarah" maxLength={40} />
            </div>
            <div className="field">
              <label htmlFor="year">Year</label>
              <input id="year" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="2018" required />
            </div>
            <div className="field">
              <label htmlFor="mileage">Mileage</label>
              <input id="mileage" inputMode="numeric" value={mileage} onChange={(e) => setMileage(e.target.value)} placeholder="84,210" required />
            </div>
            <div className="field">
              <label htmlFor="make">Make</label>
              <input id="make" list="makes" value={make} onChange={(e) => setMake(e.target.value)} placeholder="Toyota" required maxLength={30} />
              <datalist id="makes">
                {Object.keys(MAKES_MODELS).map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </div>
            <div className="field">
              <label htmlFor="model">Model</label>
              <input id="model" list="models" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Camry" required maxLength={40} />
              <datalist id="models">
                {models.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
            </div>
            <div className="field full">
              <label htmlFor="notes">Technician notes</label>
              <textarea
                id="notes"
                className="notes"
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setSample(null);
                }}
                placeholder="LF/RF pads 2mm, rotors scored. CV boot torn. coolant brown…"
                maxLength={1500}
                required
              />
              <div className="counter">{notes.length} / 1,500</div>
            </div>
          </div>

          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Writing report…" : "Write customer report"}
          </button>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </form>

        <section className="stage" ref={stageRef} aria-live="polite">
          {!busy && !report && (
            <div className="empty">
              <h2>Your technician writes this. Your customer reads that.</h2>
              <p>
                Plain Auto Talk turns shop shorthand into a clear report with Hillcrest&apos;s real prices, an urgency rating for every item, open
                safety recalls, and a place for the customer to ask questions.
              </p>
              <div className="translate">
                <div className="from">LF/RF pads 2mm, rotors scored below min spec</div>
                <div className="arrow" aria-hidden>
                  ⟶
                </div>
                <div className="to">
                  <strong>Front brake pads are almost gone</strong>
                  Fix now. Stopping takes longer and metal will soon grind on metal.
                </div>
              </div>
            </div>
          )}

          {busy && (
            <div className="progress">
              <h2>Writing {customerName ? `${customerName}'s` : "the"} report</h2>
              <ol className="steps">
                {STEPS.map((s, i) => (
                  <li key={s} className={i < step ? "done" : i === step ? "active" : ""}>
                    <span className="dot" aria-hidden />
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {report && !busy && (
            <div className="result">
              <div className="result-side">
                <div className="actions">
                  <a className="btn solid" href={link} target="_blank" rel="noreferrer">
                    Open customer view
                  </a>
                  <button type="button" className="btn" onClick={() => copy(`${report.sms} ${link}`, "Text message copied")}>
                    Copy text message
                  </button>
                  <button type="button" className="btn" onClick={() => copy(link, "Link copied")}>
                    Copy link
                  </button>
                </div>

                {report.mode === "sample" && (
                  <p className="notice">The AI service did not answer, so this is the saved write up for this sample car.</p>
                )}

                <div className="side-card">
                  <h3>Text message to {report.customerName}</h3>
                  <div className="sms">
                    {report.sms}
                    <span className="sms-link">{origin.replace(/^https?:\/\//, "")}/report/…</span>
                  </div>
                </div>

                <div className="side-card">
                  <h3>Where the answers came from</h3>
                  <ul className="ground-list">
                    <li>
                      <span className="g-num">{report.grounding.menuItemsUsed.length}</span>
                      <span>Hillcrest menu items, priced from the shop menu, not by the AI</span>
                    </li>
                    <li>
                      <span className="g-num">{report.grounding.menuItemsRetrieved}</span>
                      <span>Shop approved explanations retrieved from the knowledge base</span>
                    </li>
                    <li>
                      <span className="g-num">{report.recallStatus === "found" ? report.recalls.length : 0}</span>
                      <span>{report.grounding.recallsChecked ? "Recalls from the NHTSA database" : "Recall check unavailable right now"}</span>
                    </li>
                    <li>
                      <span className="g-num">{report.upcoming.length}</span>
                      <span>Upcoming items from the {report.grounding.schedule}</span>
                    </li>
                  </ul>
                </div>

                <div className="side-card">
                  <h3>Original technician notes</h3>
                  <div className="tech-notes-echo">{notes}</div>
                </div>
              </div>

              <div className="phone" aria-label="Customer view preview">
                <div className="phone-screen">
                  <ReportView report={report} />
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="foot">
        Plain Auto Talk pilot. Hillcrest Auto Care is a fictional shop. Prices, explanations and policies come from its knowledge base, and
        recalls come from NHTSA.
      </footer>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
