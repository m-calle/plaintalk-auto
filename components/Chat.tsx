"use client";

import { useRef, useState } from "react";
import type { ChatTurn, Report } from "@/lib/types";

const SUGGESTIONS = ["Which repair matters most?", "Can anything wait?", "Why does the top item cost that much?", "Is my car safe to drive?"];

export default function Chat({ report }: { report: Report }) {
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: ChatTurn[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ report, messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The assistant did not answer.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The assistant did not answer.");
      setMessages(messages);
      setInput(q);
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    }
  }

  return (
    <section className="chat" aria-label="Ask about your car">
      <h2>Ask about your car</h2>
      <p className="muted">Answers come from this report and {`Hillcrest's`} policies.</p>
      {messages.length === 0 && (
        <div className="chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => send(s)} disabled={busy}>
              {s}
            </button>
          ))}
        </div>
      )}
      {messages.length > 0 && (
        <div className="msgs" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.content}
            </div>
          ))}
          {busy && <div className="msg assistant typing">Checking your report…</div>}
        </div>
      )}
      <div ref={endRef} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="chat-q" className="sr-only" style={{ position: "absolute", left: -9999 }}>
          Your question
        </label>
        <input
          id="chat-q"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Can I wait on the brakes?"
          maxLength={500}
          autoComplete="off"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Ask
        </button>
      </form>
      {error && <p className="chat-error">{error}</p>}
    </section>
  );
}
