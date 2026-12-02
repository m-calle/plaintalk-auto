// Checks that retrieval surfaces the right menu item for realistic technician notes.
import { retrieve } from "../lib/retrieve";

const cases: [string, string][] = [
  ["LF/RF pads 2mm", "BRK-PAD-F"],
  ["rotors scored below min spec", "BRK-ROT-F"],
  ["RF inner CV boot torn slinging grease", "CV-AXLE"],
  ["coolant brown, recommend flush", "COOL-FLUSH"],
  ["eng air filter dirty", "ENG-AIR"],
  ["rear tires 4/32", "TIRE-REPL"],
  ["wipers streaking", "WIPER"],
  ["batt tested 410 CCA rated 650 FAIL", "BATT"],
  ["serp belt cracked 8+ per inch", "BELT-SERP"],
  ["LF outer tie rod loose", "STR-TIE"],
  ["will need align after", "ALIGN"],
  ["valve cover gasket pass side minor seep", "VALVE-GASKET"],
  ["rear diff fluid dark", "DIFF-FLUID"],
  ["cabin filter full of leaves", "CAB-AIR"],
  ["CEL on, P0420 stored, need diag", "DIAG-CEL"],
  ["rear shocks leaking", "SUS-SHOCK-R"],
  ["AC vent temp 58F low on refrigerant leak check w dye", "AC-RECHARGE"],
  ["brake fluid 3% moisture", "BRK-FLUID"],
  ["front sway bar links clunk", "SUS-SWAY"],
  ["nail in LR tire slow leak", "TIRE-PATCH"],
  ["growling noise from RF hub at 40mph", "WHL-BRG"],
  ["upper rad hose swollen soft", "HOSE-RAD"],
  ["oil 2 qts low overdue 3k", "OIL-SYN"],
  ["cyl 3 misfire P0303 coil", "IGN-COIL"],
  ["timing belt overdue at 105k", "TIMING-BELT"],
  ["LF caliper sticking pulls on braking", "BRK-CAL"],
  ["driver low beam out", "BULB"],
  ["battery terminals green corrosion", "BATT-TERM"],
  ["trans fluid dark burnt smell", "TRANS-FLUID"],
  ["front struts leaking bouncy", "SUS-STRUT-F"],
];

let top1 = 0, top5 = 0;
for (const [note, want] of cases) {
  const got = retrieve(note).map((r) => r.service.code);
  if (got[0] === want) top1++;
  if (got.slice(0, 5).includes(want)) top5++;
  else console.log(`MISS  "${note}" -> ${got.slice(0, 5).join(", ")} (wanted ${want})`);
}
console.log(`top1 ${top1}/${cases.length}  top5 ${top5}/${cases.length}`);
