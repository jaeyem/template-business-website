export const business = {
  name: "Tidewell Plumbing & Drain",
  phone: "(614) 555-0187",
  phoneHref: "tel:+16145550187",
  email: "help@tidewell.example",
  license: "Master Plumber License #MP-40218",
  address: "2280 Foundry Road, Ashford",
  facebook: "https://www.facebook.com/",
  google: "https://www.google.com/maps/search/?api=1&query=plumber",
};

export type IconName =
  | "drop"
  | "wrench"
  | "drain"
  | "flame"
  | "toilet"
  | "camera"
  | "faucet"
  | "pipe"
  | "shower"
  | "shield"
  | "clock"
  | "star"
  | "check"
  | "phone"
  | "pin"
  | "badge";

export type ServiceGroup = "repairs" | "drains" | "heaters" | "remodels";

export const groups: { id: ServiceGroup; label: string; intro: string }[] = [
  { id: "repairs", label: "Repairs", intro: "Leaks, drips, running toilets and anything that stopped working this morning." },
  { id: "drains", label: "Drains & sewer", intro: "From a slow sink to a backed-up main line, with a camera to show you the cause." },
  { id: "heaters", label: "Water heaters", intro: "Same-day replacement on tank models, and tankless installs within the week." },
  { id: "remodels", label: "Remodels", intro: "Rough-in and finish plumbing for kitchens and bathrooms, working with your contractor or ours." },
];

export type Service = { group: ServiceGroup; icon: IconName; name: string; from: number; time: string; includes: string };

export const services: Service[] = [
  { group: "repairs", icon: "drop", name: "Leak detection & repair", from: 189, time: "1–2 hours", includes: "We find the leak with acoustic and thermal tools, repair it, and pressure test the line." },
  { group: "repairs", icon: "toilet", name: "Toilet repair", from: 129, time: "Under 1 hour", includes: "Fill valve, flapper, wax ring or flange. Parts included in the price." },
  { group: "repairs", icon: "faucet", name: "Faucet repair or replacement", from: 149, time: "About 1 hour", includes: "Repair the cartridge, or install a faucet you supply or we bring." },
  { group: "repairs", icon: "pipe", name: "Burst & frozen pipes", from: 249, time: "Same day", includes: "Shut-off, section replacement in copper or PEX, and new insulation." },
  { group: "drains", icon: "drain", name: "Drain cleaning", from: 139, time: "About 1 hour", includes: "Sink, tub or shower line cleared with a cable machine. 30-day guarantee." },
  { group: "drains", icon: "camera", name: "Sewer camera inspection", from: 199, time: "1 hour", includes: "Video of your main line with a written report and a recording to keep." },
  { group: "drains", icon: "pipe", name: "Hydro jetting", from: 449, time: "2–3 hours", includes: "High-pressure jetting that scours grease and roots out of the main line." },
  { group: "drains", icon: "wrench", name: "Sewer line repair", from: 1850, time: "1–2 days", includes: "Spot repair or trenchless lining, always after a camera inspection." },
  { group: "heaters", icon: "flame", name: "Tank water heater replacement", from: 1495, time: "Same day", includes: "40 or 50 gallon gas or electric tank, permit, and haul-away of the old unit." },
  { group: "heaters", icon: "flame", name: "Tankless water heater install", from: 3400, time: "1 day", includes: "Sizing, venting, a gas line upgrade if needed, and a first-year flush." },
  { group: "heaters", icon: "wrench", name: "Water heater repair", from: 179, time: "About 1 hour", includes: "Thermocouple, element, thermostat or anode rod replacement." },
  { group: "remodels", icon: "shower", name: "Bathroom rough-in", from: 2800, time: "2–3 days", includes: "Supply and drain lines for a new layout, ready for inspection." },
  { group: "remodels", icon: "faucet", name: "Kitchen plumbing", from: 650, time: "1 day", includes: "Sink, dishwasher, disposal and ice-maker lines installed and tested." },
  { group: "remodels", icon: "pipe", name: "Whole-home repipe", from: 6900, time: "3–5 days", includes: "Galvanized or polybutylene lines replaced with PEX. Drywall patching included." },
];

export const featured = [
  "Leak detection & repair",
  "Drain cleaning",
  "Tank water heater replacement",
  "Toilet repair",
  "Sewer camera inspection",
  "Bathroom rough-in",
];

export const steps = [
  { title: "Call or book online", text: "A real dispatcher answers, day or night. Tell us what’s wrong and we’ll give you an arrival window." },
  { title: "We text before we arrive", text: "You get the plumber’s name and photo, and a heads-up 30 minutes out." },
  { title: "Flat price before any work", text: "We diagnose, then quote a fixed price. No hourly meter, no surprise line items." },
  { title: "Fixed, tested, cleaned up", text: "Shoe covers on, drop cloths down, and we leave the space cleaner than we found it." },
];

export const reviews = [
  { name: "Renee K.", town: "Lakeview", service: "Water heater replacement", text: "Our water heater died on a Sunday night. They had a new one in by noon Monday, for exactly the price they quoted on the phone." },
  { name: "Tom B.", town: "Millbrook", service: "Sewer camera inspection", text: "Showed me the root intrusion on the camera before suggesting anything. No upsell, just the fix we needed." },
  { name: "Alicia M.", town: "Ashford", service: "Leak repair", text: "Found a pinhole leak behind the shower wall without tearing the whole thing apart. Clean, polite, fast." },
  { name: "Jorge P.", town: "Riverton", service: "Drain cleaning", text: "Second time we’ve used Tidewell. On time both times, and they texted before showing up, which I really appreciate." },
  { name: "Hannah W.", town: "Cedar Bluff", service: "Kitchen plumbing", text: "They worked around our cabinet installer’s schedule and had the sink and dishwasher running the same afternoon." },
];

export const faqs = [
  { q: "Do you charge extra for nights and weekends?", a: "Emergency calls between 8 pm and 7 am, and on Sundays, carry a $95 after-hours fee. We tell you before we dispatch." },
  { q: "Is there a trip charge?", a: "The $69 diagnostic visit is waived when you go ahead with the repair. Inside our service area there’s no separate trip fee." },
  { q: "Are your plumbers employees?", a: "Yes. Every plumber is a background-checked, licensed Tidewell employee. We never send subcontractors." },
  { q: "What does the guarantee cover?", a: "Labor is guaranteed for two years on repairs and five years on water heater and repipe installs. Parts carry the manufacturer’s warranty." },
  { q: "Do you offer financing?", a: "Jobs over $1,000 can be split into 12 interest-free monthly payments, subject to approval." },
];

export type Town = { name: string; zips: string[]; eta: string; x: number; y: number; zone: "core" | "extended" };

export const towns: Town[] = [
  { name: "Ashford", zips: ["43201", "43202", "43203"], eta: "within 60 minutes", x: 250, y: 190, zone: "core" },
  { name: "Millbrook", zips: ["43206", "43207"], eta: "within 60 minutes", x: 335, y: 140, zone: "core" },
  { name: "Lakeview", zips: ["43210", "43211"], eta: "within 75 minutes", x: 160, y: 120, zone: "core" },
  { name: "Riverton", zips: ["43214"], eta: "within 75 minutes", x: 170, y: 262, zone: "core" },
  { name: "Cedar Bluff", zips: ["43215", "43216"], eta: "within 90 minutes", x: 340, y: 268, zone: "core" },
  { name: "Pine Hollow", zips: ["43220"], eta: "the same day", x: 425, y: 92, zone: "extended" },
  { name: "Fairmont", zips: ["43222", "43223"], eta: "the same day", x: 70, y: 196, zone: "extended" },
  { name: "Oak Ridge", zips: ["43225"], eta: "the same day", x: 440, y: 318, zone: "extended" },
  { name: "Westgate", zips: ["43228"], eta: "the same day", x: 92, y: 330, zone: "extended" },
  { name: "Kessler", zips: ["43230"], eta: "the same day", x: 262, y: 48, zone: "extended" },
];

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
