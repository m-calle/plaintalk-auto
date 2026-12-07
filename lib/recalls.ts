// Open safety recall lookup from NHTSA's free public API (no key required).

export interface RawRecall {
  campaign: string;
  component: string;
  summary: string;
  date?: string;
}

export async function fetchRecalls(
  year: number,
  make: string,
  model: string,
): Promise<{ status: "found" | "none" | "unavailable"; recalls: RawRecall[] }> {
  const url = `https://api.nhtsa.gov/recalls/recallsByVehicle?make=${encodeURIComponent(make)}&model=${encodeURIComponent(
    model,
  )}&modelYear=${year}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: "application/json" } });
    if (!res.ok) return { status: "unavailable", recalls: [] };
    const data = (await res.json()) as { results?: Record<string, string>[] };
    const results = data.results ?? [];
    if (results.length === 0) return { status: "none", recalls: [] };
    const recalls = results
      .map((r) => ({
        campaign: r.NHTSACampaignNumber ?? "",
        component: r.Component ?? "",
        summary: `${r.Summary ?? ""} ${r.Consequence ?? ""}`.replace(/\s+/g, " ").slice(0, 700),
        date: r.ReportReceivedDate,
      }))
      .slice(0, 4);
    return { status: "found", recalls };
  } catch {
    return { status: "unavailable", recalls: [] };
  } finally {
    clearTimeout(timer);
  }
}
