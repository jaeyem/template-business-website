export type TemplatePage = {
  /** Path inside the template, starting with "/". "/" is the home page. */
  path: string;
  /** Short page name shown in the viewer, e.g. "Menu". */
  title: string;
};

/** The manifest entry for one template. Lives in templates/<slug>/template.ts. */
export type TemplateMeta = {
  /** Must equal the folder name. Becomes the URL: /t/<slug>. */
  slug: string;
  /** Name of the design, shown to clients in the viewer. */
  name: string;
  /** Fictional business the demo content is written for. */
  business: string;
  industry: string;
  category: string;
  /** One or two sentences for the viewer. */
  description: string;
  tags: string[];
  pages: TemplatePage[];
  /** Brand colour, used for the browser theme colour and favicon. */
  themeColor: string;
};
