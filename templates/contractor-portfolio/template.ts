import type { TemplateMeta } from "../../lib/kit/types";

export default {
  slug: "contractor-portfolio",
  name: "Blueprint",
  business: "Ridgeway Build Co.",
  industry: "General contractor",
  category: "Construction & remodeling",
  description:
    "Portfolio-led design for builders and remodelers: filterable project gallery with detail views, a five-step process timeline, testimonials and an estimate request form.",
  tags: ["multi-page", "portfolio", "gallery", "testimonials", "estimate form"],
  themeColor: "#173A5E",
  pages: [
    { path: "/", title: "Home" },
    { path: "/projects", title: "Projects" },
    { path: "/about", title: "About" },
    { path: "/contact", title: "Request an estimate" },
  ],
} satisfies TemplateMeta;
