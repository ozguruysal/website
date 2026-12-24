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

  // Self-hosted Manrope (variable font, latin + latin-ext subsets) via the
  // Astro Fonts API. Files are vendored in src/assets/fonts/ with the OFL
  // license. The generic `sans-serif` fallback makes Astro generate an
  // optimized metric-matched fallback face (layout-shift prevention).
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
          {
            src: ["./src/assets/fonts/manrope-latin-ext.woff2"],
            weight: "200 800",
            style: "normal",
            unicodeRange: [
              "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
            ],
          },
        ],
      },
    },
  ],
});
