// Hillcrest Auto Care service menu and shop approved explanations.
// Price = parts + labor hours x shop labor rate. The AI never writes prices: it only picks a code,
// and the server looks the price up here.

import { SHOP } from "./shop";

export type Urgency = "now" | "soon" | "monitor";

export interface Service {
  code: string;
  name: string;
  category: string;
  unit?: string; // what the price covers, e.g. "front axle"
  parts: number;
  hours: number;
  aliases: string[]; // technician shorthand and synonyms, used for retrieval
  what: string; // what the part does, in plain words
  why: string; // why it matters
  wait: string; // what happens if the customer waits
  urgencyGuide: string; // how the shop decides between now, soon and monitor
}

export const SERVICES: Service[] = [
  // Brakes
  {
    code: "BRK-PAD-F", name: "Front brake pads", category: "Brakes", unit: "front axle", parts: 85, hours: 1.2,
    aliases: ["pads", "brake pads", "front pads", "lf pad", "rf pad", "fr pads", "2mm", "3mm", "pad thickness", "squeal", "brake noise"],
    what: "Brake pads are the friction material that squeezes the rotor to stop the car. The front brakes do about 70% of the stopping.",
    why: "Worn pads make stopping distances longer, and once the material is gone, metal grinds on metal and damages the rotors.",
    wait: "Below 3mm, pads can wear through in a few weeks of normal driving. Waiting usually turns a pad job into a pad and rotor job.",
    urgencyGuide: "now if 3mm or less, metal contact or grinding; soon at 4mm; monitor at 5mm or more",
  },
  {
    code: "BRK-PAD-R", name: "Rear brake pads", category: "Brakes", unit: "rear axle", parts: 75, hours: 1.2,
    aliases: ["rear pads", "lr pad", "rr pad", "rr pads", "rear brakes"],
    what: "Rear brake pads handle the smaller share of braking and keep the car stable when you stop hard.",
    why: "Worn rear pads reduce braking balance and can damage the rear rotors.",
    wait: "Below 3mm they can reach metal within weeks, which adds rotor cost.",
    urgencyGuide: "now if 3mm or less; soon at 4mm; monitor at 5mm or more",
  },
  {
    code: "BRK-ROT-F", name: "Front brake rotors (replace)", category: "Brakes", unit: "front axle, pair", parts: 160, hours: 0.6,
    aliases: ["rotors", "front rotors", "scored", "warped", "pulsation", "below spec", "min thickness", "discard", "grooved"],
    what: "Rotors are the metal discs the pads clamp onto. They have to be smooth and thick enough to absorb heat.",
    why: "Scored, warped or thin rotors cause vibration, noise and weaker braking, and they wear new pads out fast.",
    wait: "Putting new pads on bad rotors usually brings the noise and vibration back within a few months.",
    urgencyGuide: "now if below minimum thickness or paired with pad replacement; soon if pulsation only",
  },
  {
    code: "BRK-ROT-R", name: "Rear brake rotors (replace)", category: "Brakes", unit: "rear axle, pair", parts: 140, hours: 0.6,
    aliases: ["rear rotors", "rr rotors", "rear discs"],
    what: "The metal discs the rear pads clamp onto.",
    why: "Damaged rear rotors reduce braking smoothness and wear new pads quickly.",
    wait: "Often has to be done at the same time as rear pads to avoid repeat labor.",
    urgencyGuide: "now if below minimum thickness or paired with rear pad replacement",
  },
  {
    code: "BRK-FLUID", name: "Brake fluid exchange", category: "Brakes", parts: 25, hours: 0.8,
    aliases: ["brake fluid", "bf", "moisture", "3%", "flush brake", "fluid dark", "boiling point", "spongy pedal"],
    what: "Brake fluid carries the force of your foot to the brakes. It absorbs moisture from the air over time.",
    why: "Water in the fluid lowers its boiling point and corrodes the brake system from the inside.",
    wait: "Not an emergency, but at 3% moisture or more the pedal can feel soft under heavy braking, and repairs to calipers and ABS parts cost far more than a flush.",
    urgencyGuide: "soon if moisture 3% or more; monitor at 2%",
  },
  {
    code: "BRK-CAL", name: "Brake caliper replacement", category: "Brakes", unit: "one wheel", parts: 120, hours: 1.0,
    aliases: ["caliper", "sticking caliper", "seized caliper", "uneven pad wear", "pulls when braking", "leaking caliper"],
    what: "The caliper is the clamp that pushes the pads against the rotor.",
    why: "A sticking or leaking caliper makes the car pull, overheats the brake and wears pads unevenly.",
    wait: "A leaking caliper can lead to loss of braking on that wheel. A sticking one destroys new pads quickly.",
    urgencyGuide: "now if leaking or seized; soon if sticking slightly",
  },
  {
    code: "BRK-HOSE", name: "Brake hose replacement", category: "Brakes", unit: "one hose", parts: 35, hours: 0.8,
    aliases: ["brake hose", "brake line", "cracked hose", "bulging hose"],
    what: "Flexible rubber hoses carry brake fluid to each wheel.",
    why: "A cracked or bulging hose can burst under hard braking.",
    wait: "A failed hose means sudden loss of braking at that wheel.",
    urgencyGuide: "now if cracked, bulging or leaking",
  },
  // Tires and alignment
  {
    code: "TIRE-ROT", name: "Tire rotation and balance", category: "Tires", parts: 0, hours: 0.5,
    aliases: ["rotate", "rotation", "tire rotation", "balance", "uneven wear"],
    what: "Moving tires between positions so they wear evenly, and balancing them so they spin smoothly.",
    why: "Even wear makes a set of tires last thousands of miles longer.",
    wait: "Skipping rotations wears the front tires out early, which means buying tires sooner.",
    urgencyGuide: "monitor or soon; never urgent",
  },
  {
    code: "TIRE-REPL", name: "Tire replacement (mid range all season)", category: "Tires", unit: "per tire, installed", parts: 165, hours: 0.3,
    aliases: ["tires", "tread", "4/32", "3/32", "2/32", "worn tires", "cords", "sidewall", "bulge", "dry rot", "cracking"],
    what: "Tires are the only part of the car touching the road.",
    why: "Worn tread loses grip, especially in rain. At 2/32 of an inch, tires are legally worn out in most states.",
    wait: "At 4/32 tires still work but stop poorly in rain, so plan to replace soon. At 2/32 or with cords showing, replace now.",
    urgencyGuide: "now at 2/32 or less, cords, bulge; soon at 3 to 4/32; monitor at 5/32 or more",
  },
  {
    code: "TIRE-PATCH", name: "Flat tire repair (plug and patch)", category: "Tires", unit: "per tire", parts: 10, hours: 0.4,
    aliases: ["nail", "screw in tire", "slow leak", "puncture", "flat"],
    what: "Sealing a puncture in the tread from the inside.",
    why: "A slow leak leaves the tire underinflated, which wears it out and can cause a blowout.",
    wait: "Low pressure damages the tire structure. Punctures near the sidewall cannot be repaired.",
    urgencyGuide: "soon; now if losing air quickly",
  },
  {
    code: "ALIGN", name: "Four wheel alignment", category: "Tires", parts: 0, hours: 1.0,
    aliases: ["alignment", "align", "pulls", "pulling", "off center", "toe", "camber", "inner edge wear", "feathered"],
    what: "Adjusting the angles of the wheels so they point straight and sit flat on the road.",
    why: "Bad alignment wears tires unevenly and makes the car pull.",
    wait: "A misaligned car can ruin a new set of tires in a few thousand miles. Always needed after steering parts are replaced.",
    urgencyGuide: "soon; required after tie rod, control arm or strut replacement",
  },
  {
    code: "TPMS", name: "Tire pressure sensor replacement", category: "Tires", unit: "one sensor", parts: 55, hours: 0.5,
    aliases: ["tpms", "tire pressure light", "tpms sensor", "sensor dead"],
    what: "Sensors inside each wheel that warn you when a tire is low.",
    why: "With a dead sensor, the warning light stays on and you lose your low tire alert.",
    wait: "Safe to drive, but you will not be warned about a low tire.",
    urgencyGuide: "monitor or soon",
  },
  // Suspension and steering
  {
    code: "SUS-STRUT-F", name: "Front strut assemblies", category: "Suspension", unit: "pair, includes alignment check", parts: 340, hours: 2.5,
    aliases: ["front struts", "struts", "strut leaking", "bouncy", "nose dive", "strut mount"],
    what: "Struts hold up the front of the car and control bouncing.",
    why: "Worn struts make the car bounce and lean, lengthen stopping distance and wear tires unevenly.",
    wait: "Leaking struts get worse gradually. Handling and braking degrade the longer you wait.",
    urgencyGuide: "soon if leaking; monitor if just aging",
  },
  {
    code: "SUS-SHOCK-R", name: "Rear shock absorbers", category: "Suspension", unit: "pair", parts: 150, hours: 1.2,
    aliases: ["rear shocks", "shocks leaking", "shock absorber", "rear bounce"],
    what: "Shocks keep the rear tires pressed to the road over bumps.",
    why: "Leaking shocks let the car bounce, which reduces grip and stability.",
    wait: "Gets worse gradually. Affects handling and tire wear rather than causing a sudden failure.",
    urgencyGuide: "soon if leaking or bouncing; monitor if seeping",
  },
  {
    code: "SUS-SWAY", name: "Sway bar links", category: "Suspension", unit: "pair", parts: 70, hours: 0.8,
    aliases: ["sway bar link", "stabilizer link", "end links", "clunk", "knocking over bumps", "rattle"],
    what: "Small links that connect the anti roll bar to the suspension and keep the car flat in turns.",
    why: "Worn links cause clunking over bumps and more body lean.",
    wait: "Mostly a noise and comfort issue. A broken link reduces stability in sharp turns.",
    urgencyGuide: "soon if loose or broken; monitor if just noisy",
  },
  {
    code: "SUS-CTRL", name: "Control arm with bushings", category: "Suspension", unit: "one side", parts: 140, hours: 1.5,
    aliases: ["control arm", "lca", "uca", "bushing torn", "control arm bushing", "cracked bushing"],
    what: "Control arms connect the wheel to the car's frame through rubber bushings.",
    why: "Torn bushings let the wheel shift, causing wandering, clunks and tire wear.",
    wait: "Worsens over time and can affect steering control.",
    urgencyGuide: "soon if torn; now if separated",
  },
  {
    code: "SUS-BJ", name: "Ball joint replacement", category: "Suspension", unit: "one side", parts: 65, hours: 1.4,
    aliases: ["ball joint", "lower ball joint", "bj play", "bj loose"],
    what: "A ball joint is the pivot that lets the wheel steer and move up and down.",
    why: "A worn ball joint can separate, which lets the wheel fold under the car.",
    wait: "Play in a ball joint is a safety issue. A separated joint means losing control of the car.",
    urgencyGuide: "now if measurable play",
  },
  {
    code: "STR-TIE", name: "Outer tie rod end", category: "Steering", unit: "one side", parts: 45, hours: 1.0,
    aliases: ["tie rod", "otr", "outer tie rod", "tie rod loose", "steering play", "loose steering"],
    what: "Tie rods connect the steering rack to the wheels. They are what turns the wheels when you turn the steering wheel.",
    why: "A loose tie rod causes sloppy steering and uneven tire wear.",
    wait: "If it fails completely, you lose steering on that wheel. Needs an alignment afterward.",
    urgencyGuide: "now if loose with play; soon if boot torn only",
  },
  {
    code: "WHL-BRG", name: "Wheel bearing and hub", category: "Suspension", unit: "one wheel", parts: 160, hours: 1.3,
    aliases: ["wheel bearing", "hub bearing", "hub", "growl", "humming noise", "bearing noise", "roaring"],
    what: "The bearing lets the wheel spin smoothly on the axle.",
    why: "A worn bearing growls or hums at speed and gets hot.",
    wait: "Noise grows over weeks. A failed bearing can lock up or let the wheel wobble.",
    urgencyGuide: "soon if noisy; now if loose or grinding",
  },
  {
    code: "PS-FLUID", name: "Power steering fluid exchange", category: "Steering", parts: 20, hours: 0.6,
    aliases: ["power steering fluid", "ps fluid", "whine when turning", "ps dark"],
    what: "Fluid that makes the steering easy to turn (on cars with hydraulic steering).",
    why: "Old fluid wears the pump and seals.",
    wait: "Not urgent. Low or burnt fluid makes the pump whine and can lead to a pump replacement.",
    urgencyGuide: "monitor or soon",
  },
  // Drivetrain
  {
    code: "CV-AXLE", name: "CV axle replacement", category: "Drivetrain", unit: "one axle", parts: 120, hours: 1.4,
    aliases: ["cv axle", "cv", "axle", "clicking when turning", "cv joint", "cv boot torn", "boot torn", "slinging grease", "leaking grease", "inner boot", "outer boot"],
    what: "CV axles carry power from the transmission to the front wheels. A rubber boot packed with grease protects the joint at each end.",
    why: "Once a boot tears, grease slings out and dirt gets in, which wears out the joint.",
    wait: "A torn boot usually leads to clicking when turning within weeks to months. A broken axle leaves the car unable to move. Replacing the whole axle is usually cheaper than rebooting it.",
    urgencyGuide: "soon if boot torn; now if joint clicking or vibrating",
  },
  {
    code: "DIFF-FLUID", name: "Differential fluid service", category: "Drivetrain", unit: "one axle", parts: 45, hours: 0.6,
    aliases: ["diff fluid", "differential", "rear diff", "gear oil", "diff dark", "diff service"],
    what: "Gear oil that lubricates the gears that split power between the wheels (trucks and AWD vehicles).",
    why: "Old gear oil breaks down and lets the gears wear, especially when towing.",
    wait: "Not urgent, but a worn differential costs thousands, compared with under $150 for fluid.",
    urgencyGuide: "soon if dark or past interval; monitor otherwise",
  },
  {
    code: "TC-FLUID", name: "Transfer case fluid service", category: "Drivetrain", parts: 40, hours: 0.6,
    aliases: ["transfer case", "t case", "tc fluid", "4wd fluid"],
    what: "Fluid for the transfer case that sends power to the front wheels in 4WD and AWD vehicles.",
    why: "Old fluid wears the chain and gears inside.",
    wait: "Not urgent. Overdue fluid can lead to an expensive transfer case repair.",
    urgencyGuide: "monitor or soon",
  },
  {
    code: "TRANS-FLUID", name: "Transmission fluid exchange", category: "Drivetrain", parts: 95, hours: 1.0,
    aliases: ["trans fluid", "atf", "transmission fluid", "cvt fluid", "trans dark", "burnt smell", "slipping", "shift flare"],
    what: "Fluid that cools and lubricates the automatic transmission and lets it shift.",
    why: "Old fluid loses its protective properties and the transmission runs hotter.",
    wait: "Not an emergency, but transmission repairs cost $3,000 or more. Fluid that smells burnt or causes slipping needs a diagnosis first.",
    urgencyGuide: "soon if dark or past interval; monitor otherwise",
  },
  // Engine
  {
    code: "OIL-SYN", name: "Full synthetic oil and filter change", category: "Engine", unit: "up to 6 quarts", parts: 55, hours: 0.4,
    aliases: ["oil change", "lof", "oil", "oil dirty", "oil low", "overdue oil", "0w20", "5w30", "oil life"],
    what: "Fresh oil and a new filter. Oil keeps the engine's moving parts from grinding against each other.",
    why: "Old oil breaks down and leaves sludge, which wears the engine.",
    wait: "Running far past the interval or low on oil causes permanent engine wear.",
    urgencyGuide: "now if low or very overdue; soon if due; monitor otherwise",
  },
  {
    code: "ENG-AIR", name: "Engine air filter", category: "Engine", parts: 32, hours: 0.2,
    aliases: ["eng air filter", "engine air filter", "air filter", "eaf", "air filter dirty"],
    what: "The filter that cleans the air going into the engine.",
    why: "A clogged filter can slightly reduce power and fuel economy.",
    wait: "Never an emergency. Replace when visibly dirty or at the scheduled interval.",
    urgencyGuide: "monitor or soon; never now",
  },
  {
    code: "CAB-AIR", name: "Cabin air filter", category: "Engine", parts: 30, hours: 0.3,
    aliases: ["cabin filter", "cabin air filter", "caf", "leaves in filter", "musty smell", "weak airflow"],
    what: "The filter that cleans the air coming through your vents.",
    why: "A clogged filter weakens the AC and heat and can cause a musty smell.",
    wait: "Comfort and air quality only. Never an emergency.",
    urgencyGuide: "monitor or soon; never now",
  },
  {
    code: "SPARK", name: "Spark plugs", category: "Engine", unit: "4 cylinder; V6 and V8 cost more", parts: 60, hours: 1.0,
    aliases: ["spark plugs", "plugs", "misfire", "rough idle", "tune up"],
    what: "Spark plugs ignite the fuel in each cylinder.",
    why: "Worn plugs cause misfires, rough running and lower fuel economy.",
    wait: "Misfires can overheat and damage the catalytic converter, which costs far more than plugs.",
    urgencyGuide: "now if misfiring; soon if at interval",
  },
  {
    code: "IGN-COIL", name: "Ignition coil", category: "Engine", unit: "one coil", parts: 85, hours: 0.4,
    aliases: ["coil", "ignition coil", "coil pack", "p0301", "p0302", "p0303", "p0304", "cyl misfire"],
    what: "The coil sends high voltage to one spark plug.",
    why: "A failing coil causes a misfire on that cylinder: shaking, a flashing check engine light and lost power.",
    wait: "Driving with a misfire can ruin the catalytic converter.",
    urgencyGuide: "now if misfiring",
  },
  {
    code: "BELT-SERP", name: "Serpentine belt", category: "Engine", parts: 45, hours: 0.5,
    aliases: ["serp belt", "serpentine", "drive belt", "belt cracked", "belt squeal", "belt glazed", "cracks per inch"],
    what: "One rubber belt that drives the alternator, AC and often the water pump and power steering.",
    why: "A cracked belt can snap without warning.",
    wait: "If it snaps you lose charging, AC and often engine cooling, so the car must be towed. Several cracks per inch means replace now.",
    urgencyGuide: "now if many cracks, fraying or missing chunks; soon if minor cracks",
  },
  {
    code: "BELT-TENS", name: "Belt tensioner", category: "Engine", parts: 95, hours: 0.7,
    aliases: ["tensioner", "belt tensioner", "idler pulley", "pulley noise", "tensioner weak"],
    what: "A spring loaded pulley that keeps the serpentine belt tight.",
    why: "A weak tensioner lets the belt slip, squeal and wear out quickly.",
    wait: "A seized tensioner can shred the belt.",
    urgencyGuide: "soon; now if noisy or wobbling",
  },
  {
    code: "TIMING-BELT", name: "Timing belt and water pump kit", category: "Engine", parts: 320, hours: 4.5,
    aliases: ["timing belt", "tb", "t belt", "timing belt due"],
    what: "On engines that use one, the timing belt keeps the engine's internal parts moving in sync.",
    why: "Timing belts have a fixed lifespan. On many engines, a broken belt destroys the engine.",
    wait: "Past the interval, the belt can break without warning. Many engines need an engine rebuild after a failure.",
    urgencyGuide: "now if past interval on an interference engine; soon if near interval",
  },
  {
    code: "VALVE-GASKET", name: "Valve cover gasket", category: "Engine", unit: "one cover", parts: 55, hours: 1.6,
    aliases: ["valve cover gasket", "vcg", "valve cover leak", "oil seep", "oil leak top of engine", "pass side seep", "burning oil smell"],
    what: "The rubber seal on top of the engine that keeps oil in.",
    why: "A leaking gasket drips oil onto hot parts, which causes a burning smell and, in bad cases, a fire risk.",
    wait: "A light seep can be watched. An active drip onto the exhaust should be fixed soon.",
    urgencyGuide: "monitor if minor seep; soon if dripping; now if dripping on exhaust",
  },
  {
    code: "THROTTLE", name: "Throttle body cleaning", category: "Engine", parts: 12, hours: 0.5,
    aliases: ["throttle body", "tb dirty", "idle unstable", "carbon buildup"],
    what: "Cleaning the valve that controls how much air enters the engine.",
    why: "Buildup can cause a rough or unsteady idle.",
    wait: "Optional unless the idle is rough.",
    urgencyGuide: "monitor",
  },
  {
    code: "ENG-MOUNT", name: "Engine mount", category: "Engine", unit: "one mount", parts: 95, hours: 1.2,
    aliases: ["motor mount", "engine mount", "mount broken", "vibration at idle", "clunk on acceleration"],
    what: "Rubber mounts hold the engine in place and absorb vibration.",
    why: "A broken mount lets the engine rock, which causes vibration and clunks and strains hoses and wiring.",
    wait: "Worsens over time and can damage other mounts and the exhaust.",
    urgencyGuide: "soon",
  },
  // Cooling
  {
    code: "COOL-FLUSH", name: "Coolant exchange", category: "Cooling", parts: 45, hours: 0.8,
    aliases: ["coolant", "antifreeze", "coolant brown", "coolant rusty", "coolant dirty", "coolant flush", "ph", "cooling system service"],
    what: "Replacing the antifreeze that keeps the engine from overheating and protects it from corrosion.",
    why: "Old coolant loses its corrosion protection and starts eating the radiator, water pump and heater core from the inside.",
    wait: "Brown or rusty coolant is a sign corrosion has started. Not an emergency, but leaks and radiator damage get more likely each month.",
    urgencyGuide: "soon if brown, rusty or past interval; monitor otherwise",
  },
  {
    code: "RAD", name: "Radiator replacement", category: "Cooling", parts: 260, hours: 2.0,
    aliases: ["radiator", "rad leak", "radiator leaking", "cracked radiator", "tank cracked"],
    what: "The radiator releases engine heat into the air.",
    why: "A leaking radiator loses coolant and lets the engine overheat.",
    wait: "Overheating can warp the engine and cost thousands.",
    urgencyGuide: "now if leaking actively; soon if seeping",
  },
  {
    code: "WATER-PUMP", name: "Water pump", category: "Cooling", parts: 140, hours: 2.5,
    aliases: ["water pump", "wp", "wp leak", "weep hole", "pump leaking"],
    what: "The pump that circulates coolant through the engine.",
    why: "A leaking or failing pump causes overheating.",
    wait: "Overheating can cause major engine damage.",
    urgencyGuide: "now if leaking; soon if seeping",
  },
  {
    code: "THERMO", name: "Thermostat", category: "Cooling", parts: 45, hours: 1.0,
    aliases: ["thermostat", "stuck open", "stuck closed", "no heat", "runs cold", "temp gauge low", "p0128"],
    what: "A valve that controls engine temperature.",
    why: "Stuck open means weak heat and poor fuel economy; stuck closed means overheating.",
    wait: "Stuck closed is urgent. Stuck open is a comfort and fuel economy issue.",
    urgencyGuide: "now if overheating; soon if running cold",
  },
  {
    code: "HOSE-RAD", name: "Radiator hose", category: "Cooling", unit: "one hose", parts: 40, hours: 0.8,
    aliases: ["radiator hose", "upper hose", "lower hose", "hose soft", "hose swollen", "coolant hose"],
    what: "Rubber hoses carry coolant between the engine and the radiator.",
    why: "A soft or swollen hose can burst and dump all the coolant.",
    wait: "A burst hose means instant overheating.",
    urgencyGuide: "now if leaking or swollen; soon if soft",
  },
  // Electrical
  {
    code: "BATT", name: "Battery replacement", category: "Electrical", parts: 210, hours: 0.4,
    aliases: ["battery", "batt", "cca", "failed test", "weak battery", "slow crank", "battery test fail", "replace battery"],
    what: "The battery starts the car and powers electronics when the engine is off.",
    why: "When a battery tests well below its rated cold cranking amps (CCA), it can fail to start the car with no warning.",
    wait: "A failing battery often dies on the first cold morning. Texas heat also shortens battery life.",
    urgencyGuide: "now if failed test; soon if marginal",
  },
  {
    code: "BATT-TERM", name: "Battery terminal cleaning", category: "Electrical", parts: 8, hours: 0.3,
    aliases: ["corrosion", "terminals", "battery corrosion", "green crust"],
    what: "Cleaning corrosion off the battery cable connections.",
    why: "Corrosion causes hard starting and charging problems.",
    wait: "Minor, but it can leave you with a no start.",
    urgencyGuide: "monitor or soon",
  },
  {
    code: "ALT", name: "Alternator", category: "Electrical", parts: 280, hours: 1.5,
    aliases: ["alternator", "alt", "not charging", "charging low", "battery light", "13.1v"],
    what: "The alternator recharges the battery and powers the car while it runs.",
    why: "A failing alternator drains the battery until the car stalls.",
    wait: "The car will eventually stop running, often while driving.",
    urgencyGuide: "now if not charging",
  },
  {
    code: "STARTER", name: "Starter motor", category: "Electrical", parts: 220, hours: 1.4,
    aliases: ["starter", "click no start", "no crank", "starter grinding"],
    what: "The motor that turns the engine over when you start the car.",
    why: "A failing starter leaves you unable to start the car.",
    wait: "Symptoms usually get worse until it stops working.",
    urgencyGuide: "soon; now if intermittent no start",
  },
  {
    code: "BULB", name: "Headlight or brake light bulb", category: "Electrical", unit: "one bulb", parts: 18, hours: 0.3,
    aliases: ["bulb out", "headlight out", "brake light out", "tail light", "lamp out", "low beam"],
    what: "Replacing a burned out light bulb.",
    why: "A dead headlight or brake light makes you harder to see and can get you a ticket.",
    wait: "Quick fix. Best done right away.",
    urgencyGuide: "now for brake lights and headlights; soon for others",
  },
  {
    code: "WIPER", name: "Wiper blades", category: "Electrical", unit: "front pair", parts: 38, hours: 0.1,
    aliases: ["wipers", "wiper blades", "streaking", "chattering", "torn wiper"],
    what: "New rubber wiper blades.",
    why: "Streaking blades leave you unable to see clearly in rain.",
    wait: "Cheap and fast. Worth doing before the next storm.",
    urgencyGuide: "soon",
  },
  // HVAC
  {
    code: "AC-RECHARGE", name: "A/C leak test and recharge", category: "Climate", parts: 85, hours: 1.0,
    aliases: ["ac", "a/c", "ac warm", "low refrigerant", "ac recharge", "blowing warm", "vent temp", "58f", "60f", "leak check", "dye"],
    what: "Checking the AC system for leaks with UV dye and refilling the refrigerant.",
    why: "AC only runs low if there is a leak. Finding it first avoids paying for refrigerant that leaks out again.",
    wait: "A comfort issue, not a safety one. Running very low can damage the AC compressor over time.",
    urgencyGuide: "soon in summer; monitor otherwise",
  },
  // Exhaust and emissions
  {
    code: "EXH-O2", name: "Oxygen sensor", category: "Exhaust", unit: "one sensor", parts: 95, hours: 0.6,
    aliases: ["o2 sensor", "oxygen sensor", "upstream o2", "downstream o2", "lazy o2", "p0133", "p0420 o2"],
    what: "Sensors in the exhaust that tell the engine computer how well it is burning fuel.",
    why: "A slow or failed sensor lowers fuel economy and can set the check engine light.",
    wait: "Not dangerous, but you will fail a state inspection with the check engine light on.",
    urgencyGuide: "soon",
  },
  {
    code: "CAT", name: "Catalytic converter", category: "Exhaust", parts: 900, hours: 2.0,
    aliases: ["catalytic converter", "cat", "p0420", "p0430", "catalyst efficiency", "rattle under car"],
    what: "The part of the exhaust that cleans harmful gases.",
    why: "A failed converter sets the check engine light and fails emissions inspection.",
    wait: "Confirm with a diagnosis first. Code P0420 is often caused by a cheaper part such as an oxygen sensor or exhaust leak.",
    urgencyGuide: "soon only after diagnosis confirms it",
  },
  {
    code: "EXH-LEAK", name: "Exhaust leak repair (flex pipe or gasket)", category: "Exhaust", parts: 110, hours: 1.2,
    aliases: ["exhaust leak", "flex pipe", "manifold gasket", "ticking", "loud exhaust", "exhaust smell"],
    what: "Sealing a leak in the exhaust pipes.",
    why: "Exhaust leaks are loud and can let carbon monoxide into the cabin.",
    wait: "Leaks near the front of the car or with exhaust smell inside should be fixed now.",
    urgencyGuide: "now if exhaust smell in cabin; soon otherwise",
  },
  // Diagnostics and other
  {
    code: "DIAG-CEL", name: "Check engine light diagnosis", category: "Diagnostics", unit: "first hour, credited if you approve the repair", parts: 0, hours: 1.0,
    aliases: ["cel", "check engine", "mil on", "code", "p0", "need diag", "diagnosis", "dtc", "scan", "smoke test", "evap"],
    what: "A technician tests the systems behind the warning code to find the actual cause, not just read the code.",
    why: "A code points to a system, not a part. Testing first avoids paying for parts that do not fix the problem.",
    wait: "A steady light is not an emergency. A flashing light means stop driving soon and come in.",
    urgencyGuide: "soon if steady light; now if flashing",
  },
  {
    code: "FUEL-SVC", name: "Fuel induction cleaning", category: "Engine", parts: 65, hours: 0.5,
    aliases: ["fuel system cleaning", "induction service", "injector cleaning", "carbon cleaning"],
    what: "A cleaner run through the intake and fuel injectors.",
    why: "Can help some engines with carbon buildup.",
    wait: "Optional maintenance. Skipping it does not damage the car.",
    urgencyGuide: "monitor; never now",
  },
];

export const SERVICE_BY_CODE: Record<string, Service> = Object.fromEntries(SERVICES.map((s) => [s.code, s]));

export function priceOf(s: Service): number {
  return Math.round(s.parts + s.hours * SHOP.laborRate);
}
