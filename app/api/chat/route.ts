import { answer } from "@/lib/chat";
import { allow, clientKey } from "@/lib/ratelimit";
import type { ChatTurn, Report } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: Request) {
  if (!allow(`chat:${clientKey(req)}`, 150, 10 * 60_000)) {
    return Response.json({ error: "Too many questions from this device. Try again in a few minutes." }, { status: 429 });
  }
  let body: { report?: Report; messages?: ChatTurn[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "The request could not be read." }, { status: 400 });
  }
  const report = body.report;
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!report || !Array.isArray(report.findings) || !report.vehicle) {
    return Response.json({ error: "This link is missing its report." }, { status: 400 });
  }
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user" || !String(last.content).trim()) {
    return Response.json({ error: "Type a question first." }, { status: 400 });
  }
  if (String(last.content).length > 500) {
    return Response.json({ error: "Questions are limited to 500 characters." }, { status: 400 });
  }
  try {
    const reply = await answer(report, messages);
    return Response.json({ reply });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    console.error("chat error", msg);
    return Response.json(
      { error: "The assistant is unavailable right now. Call Hillcrest Auto Care at (214) 555-0142." },
      { status: msg === "NO_KEY" ? 503 : 502 },
    );
  }
}
