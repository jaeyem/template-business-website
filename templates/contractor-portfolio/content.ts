import type { StaticImageData } from "next/image";
import hero from "./images/hero.jpg";
import cedar from "./images/cedar-house.jpg";
import courtyard from "./images/courtyard.jpg";
import screen from "./images/screen-house.jpg";
import pool from "./images/pool.jpg";
import kitchen from "./images/kitchen.jpg";
import living from "./images/living.jpg";
import greatRoom from "./images/great-room.jpg";
import dining from "./images/dining.jpg";
import lounge from "./images/lounge.jpg";
import cabin from "./images/cabin.jpg";

export const company = {
  name: "Ridgeway Build Co.",
  phone: "(720) 555-0129",
  phoneHref: "tel:+17205550129",
  email: "estimates@ridgewaybuild.example",
  office: "1840 Quarry Lane, Unit B",
  city: "Granite Falls, CO 80403",
  license: "General Contractor License #GC-118204",
  instagram: "https://www.instagram.com/",
  houzz: "https://www.houzz.com/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=general+contractor",
};

export type Category = "New homes" | "Additions" | "Kitchens" | "Interiors" | "Outdoor";
export const categories: Category[] = ["New homes", "Additions", "Kitchens", "Interiors", "Outdoor"];

export type Project = {
  id: string;
  title: string;
  category: Category;
  location: string;
  year: number;
  size: string;
  duration: string;
  budget: string;
  summary: string;
  story: string;
  quote?: { text: string; name: string };
  images: { src: StaticImageData; alt: string }[];
};

export const projects: Project[] = [
  {
    id: "alder-ridge",
    title: "Alder Ridge Residence",
    category: "New homes",
    location: "Granite Falls",
    year: 2025,
    size: "3,400 sq ft",
    duration: "14 months",
    budget: "$1.2M – $1.5M",
    summary: "A two-story modern home wrapped around a 90-year-old oak.",
    story:
      "The owners wanted to keep the oak that shades the whole lot, so we redesigned the foundation around its root zone with the arborist on site for every pour. Floor-to-ceiling glass on the south side brings the tree into the living room.",
    quote: { text: "They treated our tree like a member of the family. Two winters in, the house is warm, quiet and exactly what we drew on a napkin.", name: "The Okafor family" },
    images: [
      { src: hero, alt: "Modern two-story house at dusk with a large oak tree and glowing windows" },
      { src: living, alt: "Open living room with timber wall and sliding doors to the garden" },
    ],
  },
  {
    id: "cedar-lane",
    title: "Cedar Lane Modern",
    category: "New homes",
    location: "Boulder Creek",
    year: 2024,
    size: "2,850 sq ft",
    duration: "11 months",
    budget: "$900K – $1.1M",
    summary: "Stucco and cedar cladding on a tight corner lot.",
    story:
      "A narrow corner lot meant every inch counted. We stacked the bedrooms over the garage and clad the upper volume in thermally modified cedar that will weather to silver without stain.",
    images: [
      { src: cedar, alt: "Modern house with white stucco and a cedar-clad upper volume" },
      { src: greatRoom, alt: "Bright great room with a floating staircase" },
    ],
  },
  {
    id: "courtyard",
    title: "Courtyard Addition",
    category: "Additions",
    location: "Westridge",
    year: 2024,
    size: "960 sq ft",
    duration: "6 months",
    budget: "$380K – $450K",
    summary: "A timber-clad wing that turned a side yard into a courtyard.",
    story:
      "The family needed a guest suite and a home office. Instead of building up, we wrapped a single-story wing around the side yard, creating a sheltered courtyard that is now the most used room in the house.",
    quote: { text: "The schedule they gave us on day one was the schedule they kept. I didn’t know that was possible.", name: "Dana and Luis M." },
    images: [{ src: courtyard, alt: "Timber and black-clad addition with a large glass entry facing a gravel courtyard" }],
  },
  {
    id: "studio",
    title: "Perforated Studio",
    category: "Additions",
    location: "Granite Falls",
    year: 2023,
    size: "640 sq ft",
    duration: "5 months",
    budget: "$260K – $310K",
    summary: "An upper-floor art studio behind a perforated aluminum screen.",
    story:
      "The screen filters western light for a painter who works all afternoon. We fabricated the panels with a local metal shop and hung them from a steel frame independent of the original structure.",
    images: [{ src: screen, alt: "White perforated screen facade above a timber-clad ground floor" }],
  },
  {
    id: "hillcrest-pool",
    title: "Hillcrest Pool & Terrace",
    category: "Outdoor",
    location: "Hillcrest",
    year: 2025,
    size: "1,800 sq ft of terrace",
    duration: "4 months",
    budget: "$220K – $280K",
    summary: "A saltwater pool, stone terrace and new two-story porch.",
    story:
      "We rebuilt the failing retaining wall first, then added a saltwater pool, travertine terrace and a covered porch that doubles as summer dining room.",
    images: [{ src: pool, alt: "White two-story house with porch overlooking a turquoise pool" }],
  },
  {
    id: "maple-kitchen",
    title: "Maple Street Kitchen",
    category: "Kitchens",
    location: "Old Town",
    year: 2025,
    size: "280 sq ft",
    duration: "9 weeks",
    budget: "$85K – $110K",
    summary: "A closed galley turned into an open kitchen with an island.",
    story:
      "We removed a load-bearing wall with a flush steel beam, rerouted the plumbing to the new island, and finished it with quartz, matte black fixtures and a wide-plank oak floor that runs through the house.",
    quote: { text: "We lived at home the whole time and they kept a temporary kitchen running for us. Clean site every single evening.", name: "Priya and Sam R." },
    images: [{ src: kitchen, alt: "White kitchen with island, black pendant lights and stainless appliances" }],
  },
  {
    id: "linden-great-room",
    title: "Linden Great Room",
    category: "Interiors",
    location: "Linden Park",
    year: 2023,
    size: "1,100 sq ft",
    duration: "4 months",
    budget: "$160K – $200K",
    summary: "A floating staircase and double-height living space.",
    story: "We opened the ceiling into the attic, added a steel-stringer staircase, and installed clerestory windows that light the room from morning to dusk.",
    images: [{ src: greatRoom, alt: "Living room with floating timber staircase and large windows" }],
  },
  {
    id: "harbor-dining",
    title: "Harbor View Dining Room",
    category: "Interiors",
    location: "Lakeshore",
    year: 2024,
    size: "320 sq ft",
    duration: "7 weeks",
    budget: "$45K – $60K",
    summary: "Restored trim, new windows and a custom built-in sideboard.",
    story: "The 1920s windows were rotting, so we replaced them with matching profiles and rebuilt the original trim. The sideboard is white oak, made in our own shop.",
    images: [{ src: dining, alt: "Dining room with patterned blue wallpaper, round table and yellow chairs" }],
  },
  {
    id: "birch-lounge",
    title: "Birch Lounge",
    category: "Interiors",
    location: "Boulder Creek",
    year: 2025,
    size: "640 sq ft",
    duration: "10 weeks",
    budget: "$95K – $120K",
    summary: "Timber feature wall, gas fireplace and new sliding doors.",
    story: "We replaced a wall of small windows with three-panel sliding doors and built a walnut-clad fireplace wall with concealed storage.",
    images: [{ src: lounge, alt: "Living room with wood-paneled fireplace wall and sliding doors to a patio" }],
  },
  {
    id: "lakeside-cabin",
    title: "Lakeside Cabin Restoration",
    category: "Outdoor",
    location: "Pine Lake",
    year: 2022,
    size: "2,100 sq ft",
    duration: "7 months",
    budget: "$480K – $560K",
    summary: "New wraparound deck, roof and log restoration on a 1970s cabin.",
    story: "We restored the original logs, replaced the roof with standing-seam metal, and built a wraparound cedar deck facing the lake.",
    images: [{ src: cabin, alt: "Timber cabin with wraparound deck on a wide lawn at sunset" }],
  },
];

export const steps = [
  { title: "Site visit", time: "Week 1", text: "We walk the property with you, listen, and take measurements. Free, and there’s no obligation." },
  { title: "Design & fixed estimate", time: "Weeks 2–6", text: "Drawings from our in-house designer and a line-item estimate. The price we sign is the price you pay." },
  { title: "Permits & ordering", time: "Weeks 6–12", text: "We handle permits, engineering and long-lead materials, so the crew never waits on a delivery." },
  { title: "Build", time: "Varies", text: "One project lead on site every day, and a Friday update with photos and the next week’s plan." },
  { title: "Walkthrough & warranty", time: "Handover", text: "We fix every item on your punch list, then back the work with a 5-year warranty." },
];

export const testimonials = [
  { text: "Ridgeway built our home on time and within $4,000 of the original estimate. That never happens, and everyone we know has asked who our builder was.", name: "Grace O.", project: "Alder Ridge Residence" },
  { text: "The Friday updates were the best part. I always knew what was happening next week, even while I was traveling.", name: "Luis M.", project: "Courtyard Addition" },
  { text: "We interviewed five contractors. Ridgeway was the only one who brought an engineer to the first meeting.", name: "Sam R.", project: "Maple Street Kitchen" },
  { text: "They found rot behind our windows, showed us the photos, and priced the fix before touching it. Honest people.", name: "Helen V.", project: "Harbor View Dining Room" },
];

export const services = [
  { title: "Custom homes", text: "Ground-up homes from 2,000 to 6,000 sq ft, designed with you and built by our own crews." },
  { title: "Additions", text: "Second stories, garden wings and garage conversions, matched to your house inside and out." },
  { title: "Kitchens & baths", text: "Layout changes, structural walls, custom cabinetry and tile, with a temporary kitchen if you need one." },
  { title: "Whole-home renovation", text: "Older homes brought up to modern standards, with new systems, insulation and finishes." },
];

export const faqs = [
  { q: "How much does a project cost?", a: "Kitchens typically run $60K–$150K, additions $250–$450 per square foot, and new homes $350–$500 per square foot, depending on finishes. Your estimate is line-item and fixed." },
  { q: "Do you do the design, or do I need an architect?", a: "Either works. Our in-house designer handles most remodels and additions. For new homes, we often work alongside your architect." },
  { q: "How far out are you booking?", a: "Site visits are usually within two weeks. Construction start dates are currently about three months out." },
  { q: "Can we live at home during a remodel?", a: "For most kitchens and additions, yes. We seal off the work area, run air filtration, and clean up every evening." },
  { q: "What does the warranty cover?", a: "Five years on workmanship and ten years on structural work, in writing. Appliances and fixtures carry their manufacturers’ warranties." },
];

export const team = [
  { name: "Tom Ridgeway", role: "Founder and lead builder", note: "Framing carpenter turned builder. Still on site most mornings." },
  { name: "Ana Velasquez", role: "Design director", note: "Licensed architect. Leads every design phase." },
  { name: "Marcus Bell", role: "Project manager", note: "Runs the schedule and writes the Friday updates." },
  { name: "Jen Park", role: "Estimator", note: "Twelve years pricing jobs. Fixed estimates are her standard." },
];
