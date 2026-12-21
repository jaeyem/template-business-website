import type { TemplateMeta } from "../../lib/kit/types";

export default {
  slug: "plumber-modern",
  name: "Workhorse",
  business: "Tidewell Plumbing & Drain",
  industry: "Plumbing",
  category: "Home services",
  description:
    "Bold, high-trust design for plumbers, electricians and HVAC: emergency call bar, license and guarantee badges, ZIP availability checker, service-area map and a step-by-step quote form.",
  tags: ["multi-page", "quote form", "service area", "trust badges", "emergency"],
  themeColor: "#1F242B",
  pages: [
    { path: "/", title: "Home" },
    { path: "/services", title: "Services & prices" },
    { path: "/service-area", title: "Service area" },
    { path: "/quote", title: "Get a quote" },
  ],
} satisfies TemplateMeta;
