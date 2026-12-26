# Technical Specification

## 1. Core Stack

- **Framework:** Latest stable Astro release at project initialization. Pin the installed version exactly in `package.json` and manage updates deliberately.
- **Language:** TypeScript with Astro's `strict` TypeScript preset.
- **Rendering:** Static site generation.
- **Styling:** Plain CSS.
- **Package manager:** pnpm.
- **Node.js:** 26.15.1 LTS.
- **Deployment:** Cloudflare Workers with static assets.

No React, other UI frameworks, CSS frameworks, or unnecessary runtime dependencies.

## 2. Project Structure

Use the following initial structure:

```text
src/
├── assets/
│   ├── fonts/
│   │   ├── manrope-latin.woff2
│   │   ├── manrope-latin-ext.woff2
│   │   └── OFL.txt
│   └── img/
│       ├── hero-base.png
│       ├── clouds.svg
│       ├── flag.svg
│       ├── flower.svg
│       └── master.webp (hero reference artwork, not served)
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   └── HeroVisual.astro
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   └── 404.astro
└── styles/
    ├── tokens.css
    ├── reset.css
    ├── typography.css
    └── global.css

public/
├── favicon.svg
├── robots.txt
└── ...

.github/
└── workflows/
    ├── ci.yml
    └── yearly-rebuild.yml

astro.config.mjs
wrangler.json
package.json
pnpm-lock.yaml
tsconfig.json
.nvmrc
.eslintrc...
.prettierrc...
```

The structure should remain simple. Avoid unnecessary directories, abstractions, and organizational layers.

Components should remain directly under `src/components/` until there is a genuine need for further grouping.

## 3. Astro Architecture

- Use Astro's built-in file-based routing.
- Use Astro components (`.astro`) for all UI components.
- Use a shared `BaseLayout.astro` for the common page structure.
- The layout includes the header, footer, global styles, and shared document metadata.
- Keep page content directly in the relevant page files.
- Do not introduce a CMS or content collections for the initial release.
- Blog functionality and content management can be considered in a future release.

## 4. Rendering and Runtime

- Use static generation (`output: 'static'`).
- No server-side rendering or server runtime.
- No database, backend, or API layer.
- Avoid client-side JavaScript unless a specific requirement justifies it.
- Prefer native browser capabilities and progressive enhancement.

The only client-side JavaScript is the small inline script in `HeroVisual.astro`, which exists for two requirements CSS cannot express:

- Easing the cloud drift's playback rate to a soft stop on mouse leave (via the Web Animations API).
- Revealing the illustration layers once the base plate image has loaded and decoded.

Both degrade gracefully: without JavaScript the cloud animation still runs on hover via CSS and a `<noscript>` style keeps the scene visible; touch and reduced-motion behaviour is CSS-only.

## 5. CSS Architecture

Use plain CSS without Tailwind or other CSS frameworks.

Separate global styles into dedicated files:

- `tokens.css`: Design tokens, including colors, spacing, and typography variables.
- `reset.css`: CSS reset and normalization (vendored from modern-normalize v3.0.1 — copied by hand, no npm dependency).
- `typography.css`: Font definitions and global typography styles.
- `global.css`: Global layout and base styles.

`global.css` acts as the single entry point and imports the other stylesheets.

Component-specific styles should remain scoped within their respective `.astro` files.

Follow the semantic token approach defined in `DESIGN.md`. Avoid duplicating design values across components.

## 6. Typography and Fonts

- Use one sans-serif font family.
- Load only the necessary font weights and subsets.
- Prefer Astro's current recommended font-loading capabilities where appropriate.
- Optimize font loading to minimize layout shifts and avoid unnecessary external requests.
- Provide suitable system-font fallbacks.

The actual font selection will be decided separately.

## 7. Navigation and Page Transitions

- Use standard browser navigation for internal links.
- Do not add third-party animation libraries.
- Respect `prefers-reduced-motion` for any motion.
- The staggered content load-in is pure CSS in `global.css` (animating direct children of `.container`), so all pages inherit it automatically.

The initial release is a single content page and does not use page transitions. If future releases add pages (e.g., a blog), implement subtle transitions using native browser capabilities or Astro's built-in View Transitions support, choosing the approach that provides the best balance of simplicity, compatibility, and maintainability, with graceful fallbacks for unsupported browsers.

The final implementation approach can be decided during development.

## 8. SEO and Discoverability

Centralize shared SEO functionality in `BaseLayout.astro`.

The layout should support page-specific metadata through props, including:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph metadata.
- Social sharing metadata.

Additional requirements:

- Generate canonical URLs using the configured site URL.
- Include appropriate Schema.org JSON-LD structured data for `Person` and `WebSite`.
- Generate an XML sitemap using Astro's official sitemap integration.
- Include a static `robots.txt` in `public/`.
- Use semantic HTML and a meaningful heading hierarchy.
- Ensure each page has its own relevant title and description.

No separate SEO component or additional SEO framework is necessary.

Do not include RSS or `llms.txt` in the initial release.

## 9. Static Assets

- Put static files that should be served unchanged in `public/`.
- Put assets that benefit from Astro's build-time processing in `src/assets/`.
- Reuse the existing SVG logo from the repository; serve the favicon as an SVG from `public/`.
- Preserve the existing logo's proportions and colors.
- Do not introduce an asset-management library.

## 10. TypeScript and Code Quality

- Use TypeScript with Astro's `strict` preset.
- Avoid unnecessary custom TypeScript configuration.
- Use relative imports; do not configure path aliases.
- Use ESLint with Astro support.
- Use Prettier with Astro support.
- Keep linting and formatting configuration minimal.

## 11. Validation

Do not introduce a testing framework initially.

Use the following validation methods:

- Astro and TypeScript checks.
- ESLint.
- Production build.
- Manual browser checks.

Add automated tests only when the project develops requirements that justify them.

## 12. Package Scripts

Provide the following pnpm scripts:

| Script | Purpose |
|---|---|
| `dev` | Start the development server. |
| `build` | Generate the production site. |
| `preview` | Preview the production build locally. |
| `check` | Run Astro and TypeScript checks. |
| `lint` | Run ESLint. |
| `format` | Format files with Prettier. |

## 13. Node.js and Package Management

- Use Node.js 26.15.1 LTS.
- Pin the local Node.js version using `.nvmrc`.
- Specify the supported Node.js version in `package.json` using `engines`.
- Use pnpm for dependency management.
- Pin the exact pnpm version in `package.json` using the `packageManager` field.
- Commit `pnpm-lock.yaml`.
- Use the same Node.js version in GitHub Actions.

## 14. Deployment and Hosting

Use Cloudflare Workers with static assets (Cloudflare's recommended platform for new static sites; Pages is deprecated) with the existing GitHub repository.

- `wrangler.json` configures the static-site Worker: assets served from `./dist`, with `not_found_handling: "404-page"` so the custom 404 is served with a 404 status. No Worker script, adapter, or runtime SSR is needed.
- Connect the repository through Cloudflare's Git integration (Workers Builds).
- Build command: `pnpm build`. Deploy command: `npx wrangler deploy`. Set `NODE_VERSION` to the version in `.nvmrc`.
- The production branch (`main`) deploys to the live Worker; other branches get preview builds. `main` is protected: changes land through pull requests, and merging triggers the deploy.
- `ozguruys.al` is attached as the Worker's custom domain (apex); `www.ozguruys.al` redirects to the apex with a zone Redirect Rule.
- Cloudflare Web Analytics uses the manual JS snippet in `BaseLayout.astro` — the zone's automatic beacon injection does not apply to Worker-served responses. The site itself is configured as "Enable with JS Snippet installation" in the dashboard.
- Scheduled yearly rebuild: a GitHub Actions workflow (`.github/workflows/yearly-rebuild.yml`) runs on Jan 1 at 00:05 Istanbul time and POSTs to a Workers Builds deploy hook (Worker → Settings → Builds → Deploy Hooks) stored as the `CF_DEPLOY_HOOK` repository secret, so the build-time "years of experience" figure rolls over automatically.

No backend services, databases, or additional hosting infrastructure are required.

## 15. Continuous Integration

Use a minimal GitHub Actions workflow.

It should:

- Install the pinned Node.js version.
- Install dependencies using pnpm.
- Run Astro and TypeScript checks.
- Run linting.
- Run the production build.

It runs on pushes to any branch and on pull requests targeting `main`.

Keep the workflow focused on essential validation rather than introducing a complex CI pipeline.

## 16. Browser Support

Support the latest versions of:

- Chrome
- Firefox
- Safari
- Edge

Use progressive enhancement for newer browser capabilities, including View Transitions, and provide appropriate fallbacks where necessary.

The hero visual relies on CSS `@property` registered custom properties, `img.decode()` and the Web Animations API; missing support degrades to static artwork or simple CSS animation rather than breaking the scene.

## 17. Accessibility

Target WCAG 2.2 AA.

Ensure:

- Semantic HTML.
- Keyboard accessibility.
- Visible keyboard focus indicators.
- Sufficient color contrast.
- Appropriate link labels.
- Reduced-motion support.
- Accessible navigation and page structure.

Accessibility should be considered throughout implementation, not added as a final step.

## 18. General Engineering Principles

- Prefer simple, maintainable solutions over unnecessary abstractions.
- Avoid adding dependencies without a clear benefit.
- Avoid premature optimization.
- Do not introduce client-side JavaScript without a specific requirement.
- Follow the decisions documented in `SPEC.md` and `DESIGN.md`.
- Keep the implementation aligned with the scope of the initial release.
- Update the technical documentation when significant architectural decisions change.
