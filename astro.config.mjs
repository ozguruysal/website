import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Static site generation; stated explicitly per docs/TECHNICAL.md.
  output: "static",

  // NOTE: `site` is intentionally omitted until the production URL decision
  // is made — it is required for canonical URLs, Open Graph metadata, and
  // the sitemap (see IMPLEMENTATION.md, items 8 and 15).
});
