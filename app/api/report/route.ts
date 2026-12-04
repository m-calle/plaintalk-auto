import { buildReport } from "@/lib/report";
import { allow, clientKey } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 60;

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(req: Request) {
  if (!allow(`report:${clientKey(req)}`, 60, 10 * 60_000)) {
    return bad("Too many reports from this device. Wait a few minutes and try again.", 429);
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("The request could not be read.");
  }
  const notes = String(body.notes ?? "").trim();
  const customerName = String(body.customerName ?? "").trim().slice(0, 40) || "there";
  const year = Number(body.year);
  const make = String(body.make ?? "").trim().slice(0, 30);
  const model = String(body.model ?? "").trim().slice(0, 40);
  const mileage = Number(String(body.mileage ?? "").replace(/[^0-9]/g, ""));

  if (notes.length < 8) return bad("Add the technician's notes first.");
  if (notes.length > 1500) return bad("Technician notes are limited to 1,500 characters.");
  if (!make || !model) return bad("Add the vehicle make and model.");
  if (!Number.isFinite(year) || year < 1990 || year > 2027) return bad("Enter a model year between 1990 and 2027.");
  if (!Number.isFinite(mileage) || mileage < 0 || mileage > 500000) return bad("Enter the mileage as a number.");

  try {
    const report = await buildReport({ customerName, vehicle: { year, make, model, mileage }, notes });
    if (report.findings.length === 0) {
      return bad("No repair findings were found in those notes. Paste what the technician found on the car.", 422);
    }
    return Response.json({ report });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    console.error("report error", msg);
    if (msg === "NO_KEY") return bad("The AI service is not configured yet. Use one of the sample cars.", 503);
    return bad("The AI service did not respond. Try again in a moment, or load a sample car.", 502);
  }
}
