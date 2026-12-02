// Three preloaded sample cars for the live demo. Each has a saved backup write up that is only used
// if the AI service cannot be reached, so the demo never shows an empty screen.

import type { Urgency } from "./kb/services";

export interface DemoCar {
  id: string;
  label: string;
  customerName: string;
  year: number;
  make: string;
  model: string;
  mileage: number;
  notes: string;
  backup: {
    summary: string;
    sms: string;
    findings: {
      code: string | null;
      quantity: number;
      title: string;
      techNote: string;
      found: string;
      why: string;
      ifWait: string;
      urgency: Urgency;
    }[];
  };
}

export const DEMO_CARS: DemoCar[] = [
  {
    id: "camry",
    label: "2018 Toyota Camry",
    customerName: "Sarah",
    year: 2018,
    make: "Toyota",
    model: "Camry",
    mileage: 84210,
    notes:
      "LF/RF pads 2mm, rotors scored below min spec. RF inner CV boot torn slinging grease. coolant brown, recommend flush. eng air filter dirty. rear tires 4/32 rest 6/32, rotate. wipers streaking.",
    backup: {
      summary:
        "Your front brakes need attention now. A torn axle boot, old coolant and worn rear tires should be handled soon, and the rest are small items.",
      sms: "Hi Sarah, this is Dana at Hillcrest Auto Care. Your Camry's inspection is done. The front brakes need attention today, and a few other items can wait a bit. Everything is explained here with prices:",
      findings: [
        {
          code: "BRK-PAD-F", quantity: 1, title: "Front brake pads are almost gone", techNote: "LF/RF pads 2mm",
          found: "Your front brake pads are down to 2mm. New pads start around 10mm, and 3mm is the point where we replace them.",
          why: "The front brakes do most of the stopping. With this little material left, stopping takes longer and metal will soon grind on metal.",
          ifWait: "At 2mm the pads can wear through within a few weeks of normal driving, and then the repair gets bigger.",
          urgency: "now",
        },
        {
          code: "BRK-ROT-F", quantity: 1, title: "Front rotors are worn past their limit", techNote: "rotors scored below min spec",
          found: "The front rotors, the metal discs the pads squeeze, have grooves in them and are thinner than Toyota's minimum.",
          why: "Thin, scored rotors cannot absorb braking heat well, which causes vibration and weaker stops.",
          ifWait: "New pads on worn rotors usually bring back noise and vibration within a few months, so they should be replaced together.",
          urgency: "now",
        },
        {
          code: "CV-AXLE", quantity: 1, title: "Torn rubber boot on the front right axle", techNote: "RF inner CV boot torn slinging grease",
          found: "The rubber boot that protects the joint on your front right axle is torn, and grease is spraying out.",
          why: "Without the boot, dirt and water get into the joint and wear it out.",
          ifWait: "It usually starts clicking within weeks to months. If the joint fails, the car cannot move.",
          urgency: "soon",
        },
        {
          code: "COOL-FLUSH", quantity: 1, title: "Coolant is old and brown", techNote: "coolant brown, recommend flush",
          found: "Your coolant has turned brown, which means its corrosion protection is used up.",
          why: "Old coolant slowly corrodes the radiator and water pump from the inside.",
          ifWait: "Not an emergency, but leaks become more likely the longer it sits.",
          urgency: "soon",
        },
        {
          code: "TIRE-REPL", quantity: 2, title: "Rear tires are getting low", techNote: "rear tires 4/32",
          found: "Your rear tires have 4/32 of an inch of tread left. The fronts are fine at 6/32.",
          why: "Below 4/32, tires lose a lot of grip on wet roads.",
          ifWait: "Safe for now, but plan to replace them in the next month or two, before they reach 2/32.",
          urgency: "soon",
        },
        {
          code: "TIRE-ROT", quantity: 1, title: "Tire rotation", techNote: "rotate",
          found: "Your tires are due to be rotated so they wear evenly.",
          why: "Rotating tires helps them last longer.",
          ifWait: "No safety risk. Tires just wear out sooner.",
          urgency: "monitor",
        },
        {
          code: "ENG-AIR", quantity: 1, title: "Engine air filter is dirty", techNote: "eng air filter dirty",
          found: "The filter that cleans the air going into your engine is dirty.",
          why: "A clogged filter can slightly reduce power and fuel economy.",
          ifWait: "Never an emergency. It can be done at your next visit.",
          urgency: "monitor",
        },
        {
          code: "WIPER", quantity: 1, title: "Wiper blades are streaking", techNote: "wipers streaking",
          found: "Your wiper blades leave streaks on the windshield.",
          why: "Streaks make it hard to see in rain.",
          ifWait: "Cheap and quick. Worth doing before the next storm.",
          urgency: "soon",
        },
      ],
    },
  },
  {
    id: "f150",
    label: "2015 Ford F-150",
    customerName: "Marcus",
    year: 2015,
    make: "Ford",
    model: "F-150",
    mileage: 132400,
    notes:
      "batt tested 410 CCA rated 650 FAIL. serp belt cracked 8+ per inch. LF outer tie rod loose, will need align after. valve cover gasket pass side minor seep, monitor. rear diff fluid dark. cabin filter full of leaves.",
    backup: {
      summary:
        "Your battery failed its test, the drive belt is badly cracked, and a steering part is loose. Those three need attention now. The rest can be scheduled.",
      sms: "Hi Marcus, this is Dana at Hillcrest Auto Care. We finished looking over your F-150. Three items need attention now, including the battery and a loose steering part. Details and prices here:",
      findings: [
        {
          code: "BATT", quantity: 1, title: "Battery failed its test", techNote: "batt tested 410 CCA rated 650 FAIL",
          found: "Your battery is rated to deliver 650 cold cranking amps but tested at only 410.",
          why: "At that level it can fail to start the truck with no warning.",
          ifWait: "It will likely leave you stranded, often on the first cold morning.",
          urgency: "now",
        },
        {
          code: "BELT-SERP", quantity: 1, title: "Drive belt is badly cracked", techNote: "serp belt cracked 8+ per inch",
          found: "The main drive belt has more than 8 cracks per inch.",
          why: "This belt runs the alternator, water pump and AC. A cracked belt can snap without warning.",
          ifWait: "If it snaps, the truck overheats and stops charging, and has to be towed.",
          urgency: "now",
        },
        {
          code: "STR-TIE", quantity: 1, title: "Loose steering part on the front left", techNote: "LF outer tie rod loose",
          found: "The outer tie rod on the front left, which connects the steering to the wheel, has play in it.",
          why: "A loose tie rod causes sloppy steering and uneven tire wear.",
          ifWait: "If it fails completely, you lose steering on that wheel.",
          urgency: "now",
        },
        {
          code: "ALIGN", quantity: 1, title: "Wheel alignment after the steering repair", techNote: "will need align after",
          found: "After the tie rod is replaced, the wheels need to be realigned.",
          why: "Without an alignment, the truck can pull and wear tires quickly.",
          ifWait: "It should be done the same day as the tie rod.",
          urgency: "now",
        },
        {
          code: "DIFF-FLUID", quantity: 1, title: "Rear differential fluid is dark", techNote: "rear diff fluid dark",
          found: "The gear oil in your rear axle has turned dark.",
          why: "Old gear oil wears the gears, especially when towing.",
          ifWait: "Not urgent, but a worn differential costs thousands.",
          urgency: "soon",
        },
        {
          code: "CAB-AIR", quantity: 1, title: "Cabin air filter is full of leaves", techNote: "cabin filter full of leaves",
          found: "The filter for the air coming through your vents is clogged with leaves.",
          why: "It weakens the AC and heat and can cause a musty smell.",
          ifWait: "A comfort item only.",
          urgency: "soon",
        },
        {
          code: "VALVE-GASKET", quantity: 1, title: "Small oil seep on top of the engine", techNote: "valve cover gasket pass side minor seep, monitor",
          found: "The seal on top of the engine on the passenger side is seeping a small amount of oil.",
          why: "Seeps can grow into drips over time.",
          ifWait: "Our technician says to keep an eye on it. No repair needed today.",
          urgency: "monitor",
        },
      ],
    },
  },
  {
    id: "crv",
    label: "2017 Honda CR-V",
    customerName: "Priya",
    year: 2017,
    make: "Honda",
    model: "CR-V",
    mileage: 61900,
    notes:
      "CEL on, P0420 stored. upstream O2 looks lazy on graph, need diag before quoting cat. rear shocks leaking. AC vent temp 58F, low on refrigerant, leak check w dye. brake fluid 3% moisture. front sway bar links clunk.",
    backup: {
      summary:
        "Your check engine light needs a proper diagnosis before anyone replaces parts. Leaking rear shocks, the AC, brake fluid and sway bar links should be handled soon.",
      sms: "Hi Priya, this is Dana at Hillcrest Auto Care. Your CR-V's inspection is done. Nothing is an emergency, but the check engine light needs a diagnosis and a few items should be handled soon. Details and prices here:",
      findings: [
        {
          code: "DIAG-CEL", quantity: 1, title: "Check engine light needs a diagnosis", techNote: "CEL on, P0420 stored ... need diag before quoting cat",
          found: "Your check engine light is on with code P0420, which points to the exhaust cleaning system. An oxygen sensor looks slow.",
          why: "That code is often caused by a cheaper part than the catalytic converter. Testing first avoids paying for parts you do not need.",
          ifWait: "A steady light is not an emergency, but you cannot pass state inspection while it is on.",
          urgency: "soon",
        },
        {
          code: "SUS-SHOCK-R", quantity: 1, title: "Rear shocks are leaking", techNote: "rear shocks leaking",
          found: "Both rear shock absorbers are leaking fluid.",
          why: "Leaking shocks let the car bounce, which reduces grip and stability.",
          ifWait: "Handling gets gradually worse. Not a sudden failure.",
          urgency: "soon",
        },
        {
          code: "AC-RECHARGE", quantity: 1, title: "AC is low on refrigerant", techNote: "AC vent temp 58F, low on refrigerant, leak check w dye",
          found: "Your AC is blowing 58 degrees, which is warmer than it should be, because it is low on refrigerant.",
          why: "AC only runs low when there is a leak. We add dye to find it before refilling.",
          ifWait: "A comfort issue, not a safety one.",
          urgency: "soon",
        },
        {
          code: "BRK-FLUID", quantity: 1, title: "Brake fluid has absorbed moisture", techNote: "brake fluid 3% moisture",
          found: "Your brake fluid tested at 3% moisture, the level where Honda recommends replacing it.",
          why: "Water in brake fluid lowers its boiling point and corrodes brake parts from the inside.",
          ifWait: "Not an emergency, but repairs to brake parts cost far more than new fluid.",
          urgency: "soon",
        },
        {
          code: "SUS-SWAY", quantity: 1, title: "Clunking front sway bar links", techNote: "front sway bar links clunk",
          found: "The small links on the front anti roll bar are worn and clunk over bumps.",
          why: "They keep the car flat in turns.",
          ifWait: "Mostly a noise issue for now.",
          urgency: "monitor",
        },
      ],
    },
  },
];
