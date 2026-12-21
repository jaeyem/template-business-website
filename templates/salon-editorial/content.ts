export const studio = {
  name: "Halo & Hue",
  full: "Halo & Hue Hair Studio",
  street: "27 Linden Row, Suite 2",
  city: "Old Town, Brightwater",
  phone: "(312) 555-0163",
  phoneHref: "tel:+13125550163",
  email: "hello@haloandhue.example",
  instagram: "https://www.instagram.com/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=hair+salon",
};

export const levels = ["Stylist", "Senior", "Creative director"] as const;

export type Service = { id: string; name: string; detail: string; minutes: number; prices: [number, number, number] };
export type Category = { id: string; label: string; note: string; services: Service[] };

export const categories: Category[] = [
  {
    id: "cut",
    label: "Cut & style",
    note: "Every cut includes a consultation, wash, scalp massage and finish.",
    services: [
      { id: "cut-long", name: "Precision cut", detail: "Shoulder length and longer", minutes: 60, prices: [75, 95, 125] },
      { id: "cut-short", name: "Short cut", detail: "Pixie, crop or bob", minutes: 45, prices: [65, 85, 110] },
      { id: "cut-curly", name: "Curl cut", detail: "Cut dry, curl by curl, with a diffuse finish", minutes: 75, prices: [90, 110, 140] },
      { id: "blowout", name: "Blowout", detail: "Wash and smooth or bouncy finish", minutes: 45, prices: [50, 60, 75] },
    ],
  },
  {
    id: "color",
    label: "Color",
    note: "New color clients start with a free 15-minute consultation and strand test.",
    services: [
      { id: "gloss", name: "Gloss & tone", detail: "Shine and refresh between color visits", minutes: 45, prices: [55, 65, 80] },
      { id: "root", name: "Root touch-up", detail: "Up to 1 inch of regrowth", minutes: 90, prices: [95, 115, 140] },
      { id: "balayage", name: "Balayage", detail: "Hand-painted, soft grow-out. Includes toner", minutes: 180, prices: [240, 290, 360] },
      { id: "foils", name: "Full foils", detail: "Dimensional highlights, root to end", minutes: 150, prices: [195, 235, 285] },
      { id: "vivid", name: "Vivid color", detail: "Lavender, copper, rose and beyond. Lightening priced separately", minutes: 150, prices: [180, 220, 270] },
    ],
  },
  {
    id: "care",
    label: "Treatments",
    note: "Add any treatment to a color or cut appointment for 20% off.",
    services: [
      { id: "bond", name: "Bond repair treatment", detail: "Rebuilds strength after lightening", minutes: 30, prices: [45, 45, 45] },
      { id: "scalp", name: "Scalp ritual", detail: "Exfoliation, steam and a 15-minute massage", minutes: 45, prices: [65, 65, 65] },
      { id: "keratin", name: "Smoothing treatment", detail: "Cuts frizz for up to 12 weeks", minutes: 150, prices: [260, 300, 340] },
    ],
  },
  {
    id: "events",
    label: "Occasions",
    note: "Bridal parties of four or more get a private studio morning.",
    services: [
      { id: "updo", name: "Event styling", detail: "Updo, waves or braids for any occasion", minutes: 60, prices: [95, 115, 140] },
      { id: "bridal", name: "Bridal hair", detail: "Includes a trial run four weeks before", minutes: 120, prices: [260, 300, 380] },
    ],
  },
];

export const allServices = categories.flatMap((c) => c.services);

export type Stylist = { id: string; name: string; level: 0 | 1 | 2; focus: string; bio: string; pos: string; days: number[] };

export const stylists: Stylist[] = [
  { id: "noor", name: "Noor Haddad", level: 2, focus: "Balayage and lived-in blondes", bio: "Founded Halo & Hue in 2016 after a decade in salons in Chicago and Lisbon.", pos: "50% 30%", days: [2, 3, 4, 5, 6] },
  { id: "jess", name: "Jess Calloway", level: 1, focus: "Curl cuts and vivid color", bio: "Certified in dry cutting, and the reason half our clients have lavender hair.", pos: "12% 30%", days: [3, 4, 5, 6, 0] },
  { id: "maren", name: "Maren Ostby", level: 0, focus: "Precision bobs and bridal", bio: "Our newest stylist, trained in-house. Unhurried, exact, and great with nervous first-timers.", pos: "88% 30%", days: [2, 4, 5, 6] },
];

export const hours = [
  { d: "Monday", t: "Closed" },
  { d: "Tuesday", t: "10 am – 7 pm" },
  { d: "Wednesday", t: "10 am – 7 pm" },
  { d: "Thursday", t: "10 am – 8 pm" },
  { d: "Friday", t: "9 am – 6 pm" },
  { d: "Saturday", t: "9 am – 5 pm" },
  { d: "Sunday", t: "11 am – 4 pm" },
];

export const reviews = [
  { text: "Noor fixed three years of box dye in one sitting and explained every step. My balayage grows out so softly I only come in twice a year.", name: "Camille D.", service: "Balayage with Noor" },
  { text: "First salon where someone actually knew how to cut my curls dry. Jess is a genius and the studio smells amazing.", name: "Aisha R.", service: "Curl cut with Jess" },
  { text: "Maren did hair for my whole bridal party. Calm, on schedule, and every style held through the dancing.", name: "Laurel P.", service: "Bridal with Maren" },
  { text: "The scalp ritual is the most relaxing hour of my month. I’ve booked it every four weeks since spring.", name: "Dana M.", service: "Scalp ritual" },
];

export const policies = [
  { q: "What is your cancellation policy?", a: "Please give us 24 hours’ notice. Late cancellations and no-shows are charged 50% of the booked service." },
  { q: "Do I need a deposit?", a: "Color appointments over two hours, and all bridal bookings, need a $50 deposit, which comes off your final bill." },
  { q: "I’m a new color client. Where do I start?", a: "Book a free 15-minute consultation. We’ll look at your hair in natural light, do a strand test, and give you a firm price." },
  { q: "Is the studio accessible?", a: "Yes. We’re on the ground floor with step-free entry, and our wash basins recline fully." },
];

export const money = (n: number) => `$${n}`;
export const duration = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`);
