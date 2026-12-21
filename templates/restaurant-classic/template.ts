import type { TemplateMeta } from "../../lib/kit/types";

export default {
  slug: "restaurant-classic",
  name: "Trattoria",
  business: "Trattoria Verdella",
  industry: "Restaurant",
  category: "Restaurant & café",
  description:
    "Warm, menu-first design for a neighborhood restaurant: weekly specials board, filterable menu with dietary markers, and a table reservation flow.",
  tags: ["multi-page", "menu", "reservations", "booking", "food & drink"],
  themeColor: "#22392C",
  pages: [
    { path: "/", title: "Home" },
    { path: "/menu", title: "Menu" },
    { path: "/reserve", title: "Reservations" },
  ],
} satisfies TemplateMeta;
