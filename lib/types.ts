import type { Urgency } from "./kb/services";
export type { Urgency };

export interface Vehicle {
  year: number;
  make: string;
  model: string;
  mileage: number;
}

export interface Finding {
  code: string | null; // service menu code, or null when the advisor has to quote it
  quantity: number;
  title: string;
  techNote: string; // the technician's original words
  found: string;
  why: string;
  ifWait: string;
  urgency: Urgency;
  unitPrice: number | null;
  price: number | null;
  priceUnit?: string;
}

export interface RecallItem {
  campaign: string;
  component: string;
  plain: string;
  date?: string;
}

export interface UpcomingItem {
  code: string;
  name: string;
  status: "recently passed" | "coming up";
  milestone: number;
  milesAway: number;
  price: number;
}

export interface Report {
  id: string;
  createdAt: string;
  customerName: string;
  vehicle: Vehicle;
  summary: string;
  sms: string;
  findings: Finding[];
  recalls: RecallItem[];
  recallStatus: "found" | "none" | "unavailable";
  upcoming: UpcomingItem[];
  scheduleExact: boolean;
  totals: { now: number; soon: number; monitor: number };
  grounding: { menuItemsUsed: string[]; menuItemsRetrieved: number; schedule: string; recallsChecked: boolean };
  mode: "live" | "sample";
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}
