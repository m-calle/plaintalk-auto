import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from "lz-string";
import type { Report } from "./types";

// The whole report travels inside the link's # fragment, so no database or login is needed.
export function reportLink(origin: string, report: Report): string {
  return `${origin}/report#${compressToEncodedURIComponent(JSON.stringify(report))}`;
}

export function readReportFromHash(hash: string): Report | null {
  try {
    const raw = decompressFromEncodedURIComponent(hash.replace(/^#/, ""));
    if (!raw) return null;
    const r = JSON.parse(raw) as Report;
    if (!r || !Array.isArray(r.findings) || !r.vehicle) return null;
    return r;
  } catch {
    return null;
  }
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
