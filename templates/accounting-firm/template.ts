import type { TemplateMeta } from "../../lib/kit/types";

export default {
  slug: "accounting-firm",
  name: "Ledger",
  business: "Halden & Marsh, CPAs",
  industry: "Accounting",
  category: "Professional services",
  description:
    "Clean, credible design for accountants, bookkeepers and law firms: services by client type, a live fee estimator, team profiles, deadline calendar and an appointment request form.",
  tags: ["multi-page", "professional", "fee estimator", "team", "appointment form"],
  themeColor: "#16233B",
  pages: [
    { path: "/", title: "Home" },
    { path: "/services", title: "Services & fees" },
    { path: "/about", title: "About us" },
    { path: "/contact", title: "Contact" },
  ],
} satisfies TemplateMeta;
