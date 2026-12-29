import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Static site generation; stated explicitly per docs/TECHNICAL.md.
  output: "static",

  // HTML-aware whitespace compression. Astro 7 defaults to JSX rules, which
  // strip newline-adjacent spaces between text and inline elements — a trap
  // for prose content. `true` keeps standard HTML semantics plus minification.
  compressHTML: true,

  // Production URL — powers canonical URLs and Open Graph metadata here, and
  // the sitemap (item 15).
  site: "https://ozguruys.al",

  integrations: [
    sitemap({
      // The 404 page is noindex — keep it out of the sitemap.
      filter: (page) => !page.includes("/404"),
    }),
  ],

  // Self-hosted Manrope (variable font, latin subset) via the Astro Fonts
  // API. Files are vendored in src/assets/fonts/ with the OFL license. The
  // generic `sans-serif` fallback makes Astro generate an optimized
  // metric-matched fallback face (layout-shift prevention).
  //
  // The latin-ext subset is intentionally not registered: the site is
  // English-only and current copy is fully covered by latin. The vendored
  // `manrope-latin-ext.woff2` remains available if that ever changes.
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Manrope",
      cssVariable: "--font-sans",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/manrope-latin.woff2"],
            weight: "200 800",
            style: "normal",
            unicodeRange: [
              "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
            ],
          },
        ],
      },
    },
  ],
});
