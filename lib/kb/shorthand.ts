// Technician shorthand, expanded before retrieval so "LF otr loose" finds "outer tie rod".
export const SHORTHAND: Record<string, string> = {
  lf: "left front", rf: "right front", lr: "left rear", rr: "right rear",
  fr: "front", rr_: "rear", pass: "passenger", drvr: "driver", ds: "driver side", ps: "passenger side",
  eaf: "engine air filter", caf: "cabin air filter", batt: "battery", serp: "serpentine belt",
  diff: "differential fluid", trans: "transmission fluid", atf: "transmission fluid",
  cv: "cv axle boot", otr: "outer tie rod", itr: "inner tie rod", bj: "ball joint",
  o2: "oxygen sensor", ac: "air conditioning refrigerant", "a/c": "air conditioning refrigerant",
  cel: "check engine light diagnosis", mil: "check engine light", lof: "oil change", tpms: "tire pressure sensor",
  wp: "water pump", vcg: "valve cover gasket", tb: "timing belt throttle body", cca: "battery cold cranking amps",
  bf: "brake fluid", pcm: "engine computer", dtc: "code diagnosis", rot: "rotation",
};
