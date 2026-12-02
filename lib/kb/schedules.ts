// Typical maintenance intervals by model, used to show "coming up" items.
// Pilot data: intervals are typical normal-driving values compiled for the pilot shop.
// The report always tells the customer to confirm against the owner's manual.

export interface ScheduleItem {
  code: string; // service code from services.ts
  every: number; // miles
}

const GENERIC: ScheduleItem[] = [
  { code: "OIL-SYN", every: 7500 },
  { code: "TIRE-ROT", every: 6000 },
  { code: "ENG-AIR", every: 30000 },
  { code: "CAB-AIR", every: 20000 },
  { code: "BRK-FLUID", every: 45000 },
  { code: "COOL-FLUSH", every: 100000 },
  { code: "SPARK", every: 100000 },
];

export const SCHEDULES: Record<string, ScheduleItem[]> = {
  "toyota|camry": [
    { code: "OIL-SYN", every: 10000 },
    { code: "TIRE-ROT", every: 5000 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 30000 },
    { code: "SPARK", every: 120000 },
    { code: "COOL-FLUSH", every: 100000 },
  ],
  "toyota|rav4": [
    { code: "OIL-SYN", every: 10000 },
    { code: "TIRE-ROT", every: 5000 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 30000 },
    { code: "SPARK", every: 120000 },
    { code: "COOL-FLUSH", every: 100000 },
  ],
  "honda|civic": [
    { code: "OIL-SYN", every: 7500 },
    { code: "TIRE-ROT", every: 7500 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 15000 },
    { code: "BRK-FLUID", every: 45000 },
    { code: "TRANS-FLUID", every: 30000 },
    { code: "SPARK", every: 105000 },
    { code: "COOL-FLUSH", every: 100000 },
  ],
  "honda|cr-v": [
    { code: "OIL-SYN", every: 7500 },
    { code: "TIRE-ROT", every: 7500 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 15000 },
    { code: "BRK-FLUID", every: 45000 },
    { code: "TRANS-FLUID", every: 30000 },
    { code: "SPARK", every: 105000 },
    { code: "COOL-FLUSH", every: 100000 },
  ],
  "ford|f-150": [
    { code: "OIL-SYN", every: 7500 },
    { code: "TIRE-ROT", every: 7500 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 20000 },
    { code: "SPARK", every: 100000 },
    { code: "COOL-FLUSH", every: 100000 },
    { code: "DIFF-FLUID", every: 150000 },
    { code: "TC-FLUID", every: 150000 },
  ],
  "chevrolet|silverado 1500": [
    { code: "OIL-SYN", every: 7500 },
    { code: "TIRE-ROT", every: 7500 },
    { code: "ENG-AIR", every: 45000 },
    { code: "CAB-AIR", every: 22500 },
    { code: "SPARK", every: 97500 },
    { code: "TRANS-FLUID", every: 97500 },
    { code: "COOL-FLUSH", every: 150000 },
  ],
  "nissan|altima": [
    { code: "OIL-SYN", every: 7500 },
    { code: "TIRE-ROT", every: 7500 },
    { code: "ENG-AIR", every: 30000 },
    { code: "CAB-AIR", every: 15000 },
    { code: "SPARK", every: 105000 },
    { code: "COOL-FLUSH", every: 105000 },
  ],
};

export const MAKES_MODELS: Record<string, string[]> = {
  Toyota: ["Camry", "RAV4", "Corolla", "Tacoma", "Highlander"],
  Honda: ["Civic", "CR-V", "Accord", "Pilot"],
  Ford: ["F-150", "Explorer", "Escape", "Mustang"],
  Chevrolet: ["Silverado 1500", "Equinox", "Malibu", "Tahoe"],
  Nissan: ["Altima", "Rogue", "Sentra"],
  Jeep: ["Grand Cherokee", "Wrangler"],
  Hyundai: ["Elantra", "Tucson"],
};

export interface DueItem {
  code: string;
  every: number;
  milestone: number;
  status: "recently passed" | "coming up";
  milesAway: number;
}

export function scheduleFor(make: string, model: string): { items: ScheduleItem[]; exact: boolean } {
  const key = `${make.trim().toLowerCase()}|${model.trim().toLowerCase()}`;
  const items = SCHEDULES[key];
  return items ? { items, exact: true } : { items: GENERIC, exact: false };
}

// Items whose interval milestone was passed in the last 3,000 miles or comes up in the next 4,000.
export function dueItems(make: string, model: string, mileage: number): { due: DueItem[]; exact: boolean } {
  const { items, exact } = scheduleFor(make, model);
  const due: DueItem[] = [];
  for (const it of items) {
    const passed = Math.floor(mileage / it.every) * it.every;
    const next = passed + it.every;
    if (passed > 0 && mileage - passed <= 3000) {
      due.push({ code: it.code, every: it.every, milestone: passed, status: "recently passed", milesAway: mileage - passed });
    } else if (next - mileage <= 4000) {
      due.push({ code: it.code, every: it.every, milestone: next, status: "coming up", milesAway: next - mileage });
    }
  }
  return { due, exact };
}
