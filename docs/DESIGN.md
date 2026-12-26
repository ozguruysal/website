# Design Specification

## 1. Design Direction

The website should have a minimal, modern, typography-led design.

The visual identity should come from:
- Typography and hierarchy.
- Careful alignment and spacing.
- A restrained monochrome color palette.
- Subtle interaction details.

Avoid unnecessary visual elements and decorative treatments.

## 2. Theme and Colors

- Dark theme only for the initial release.
- No theme switcher in the initial release.
- Strictly monochrome palette using shades of black, white, and grey.
- No accent colors.
- Use CSS `oklch()` for all color definitions.
- Exception: the hero illustration (see §11) carries its own sky, flag and flower colours; those are fixed artwork values kept inside `HeroVisual.astro` rather than semantic tokens.
- Use fully semantic CSS custom property names based on purpose, not appearance or raw values.
- Do not copy token names or implementation details from external references.
- Structure the tokens so a light theme can be introduced in a future release without changing component styles.

## 3. Typography

- Use one primary sans-serif font family throughout the website.
- Establish hierarchy through font size, weight, line height, and spacing.
- Keep typography clean, contemporary, and restrained.
- No decorative display fonts or secondary monospace fonts.
- Use semantic tokens for font families, sizes, weights, and line heights.
- Use fluid typography with CSS `clamp()` where appropriate.
- The homepage opens with a subtitle-style lead line — `--text-lead` size with slightly tighter leading (`--leading-snug`).
- Ensure comfortable readability on mobile devices.

## 4. Layout and Content Width

- Maximum content width: **640px**.
- Center the content column horizontally in the viewport.
- Keep text left-aligned.
- Header, main content, and footer must share the same centered container.
- Exception: the homepage hero visual (see §11) extends 100px wider than the content column on each side, capped by the mobile gutter, with rounded corners (24px, 32px at wider viewports).
- Use responsive horizontal padding.
- Mobile horizontal padding: **24px**.
- Maintain consistent alignment across all pages.

## 5. Background and Surfaces

- Use one consistent dark background throughout the website.
- No cards, panels, boxed sections, or separate content surfaces.
- Avoid decorative backgrounds and gradients.
- Establish visual hierarchy through typography and spacing.

## 6. Spacing

- Use a consistent spacing scale defined through semantic CSS custom properties.
- Use generous whitespace between major sections.
- Keep related content appropriately grouped with tighter spacing.
- Maintain consistent vertical rhythm across pages.
- Adapt spacing for smaller screens without changing the overall layout direction.

## 7. Links and Interactive Elements

### Default links
- Links must have a visible dotted underline by default.
- Regular (prose) links are bold, with a dotted underline lighter than the muted foreground.
- Use monochrome styling.
- External links must display a small external-link icon (the profile-link row is the exception — see below).
- Internal navigation links must not display the external-link icon.

### Hover
- Keep the dotted underline visible.
- Slightly increase text brightness on hover.
- Use a short, subtle transition.

### Keyboard focus
- Use `:focus-visible` rather than `:focus`.
- Display a clearly visible dotted outline.
- Use sharp corners without rounded edges.
- Ensure sufficient contrast against the dark background.
- Apply consistently to all interactive elements.

### Profile link row
- The homepage closes with a three-column row of profile links (LinkedIn, GitHub, X).
- Each link is centered within its column and shows its brand icon (Simple Icons, CC0) on the left.
- The row keeps the classic link treatment — regular weight and muted underline — while the prose default leads with the heavier style.
- Subtle monochrome hairlines frame the row: a top and bottom rule — with extra margin before and after the links — and vertical rules between columns, using a dedicated `--color-border` token.
- On hover, a cell's background lightens slightly (`--color-background-hover` token), the text brightens, and the external-link arrow fades in — the arrow's space is always reserved, so nothing shifts on hover.
- On narrow screens the columns stack vertically and the vertical rules become horizontal.

## 8. Page Transitions

The initial release is a single content page and does not use page transitions. All pages do get a subtle staggered load-in of their content blocks (see below). If future releases add pages (e.g., a blog), use native cross-document View Transitions.

The desired effect:
- Subtle, elegant cross-fade.
- Minimal movement, only if it improves the result.
- Smooth performance on both desktop and mobile.
- No elaborate choreography or unnecessary delays.
- Respect `prefers-reduced-motion`.
- Provide graceful fallbacks in unsupported browsers.

Fine-tune timing and movement during implementation.

### Content load-in

- Every page's top-level content blocks enter in sequence on load: a short rise (10px) and fade, 450ms each with a 70ms stagger, capped at 8 steps.
- Applied once in global CSS to the shared content container, so future pages (e.g., blog posts) inherit it automatically without per-page markup.
- Header, footer and the hero visual keep their own behaviour and are not staggered.
- Purely visual: links and controls are usable immediately; disabled under `prefers-reduced-motion`.

## 9. Header

- Use the existing SVG logo from the repository.
- Preserve its original proportions and colors.
- Adjust its displayed size to achieve a balanced header.
- Logo links to the homepage.
- Header uses the shared 640px container.
- Header is not sticky or fixed; it scrolls naturally with the page.

## 10. Footer

- Use the same centered 640px container.
- The copyright line is center-aligned.
- Keep typography understated.
- No decorative divider by default.
- Use a sticky page-layout footer:
  - On short pages, it sits at the bottom of the viewport.
  - On longer pages, it follows the content naturally.
  - It must never overlap content or remain fixed while scrolling.

## 11. Imagery and Decoration

- No personal photographs.
- No decorative graphics outside the hero visual.
- No unnecessary icons — brand icons on the profile link row are functional identifiers, not decoration.
- Hairline separators are structural, not decorative.
- No gradients or decorative visual effects outside the hero visual.

The design should rely on typography, spacing, alignment, and subtle interactions.

### Hero visual

- The hero is the single deliberate exception to the monochrome, illustration-free rules: a flat sky fill, clouds, the city base plate, a waving Turkish flag and a bougainvillea bouquet.
- It keeps the site's layout language: same centered container alignment, same responsive gutter, rounded corners.
- Motion stays subtle: slow cloud drift, a light flag wave and small flower flutters, all with wind moving left to right.
- The scene shows only its sky fill until the illustration has loaded, then fades in together.
- Respect `prefers-reduced-motion`.

## 12. Responsive Design

- Preserve the same overall layout and content hierarchy across screen sizes.
- Use responsive typography and spacing.
- Maintain the centered content column.
- Use 24px horizontal padding on mobile.
- Ensure navigation, links, and content remain comfortable to use on smaller screens.

## 13. Accessibility

- Target WCAG 2.2 AA.
- Maintain sufficient text and interactive-element contrast.
- Use visible keyboard focus indicators.
- Preserve semantic HTML and meaningful link labels.
- Respect `prefers-reduced-motion`.
- Never rely on color alone to communicate interactive states.
