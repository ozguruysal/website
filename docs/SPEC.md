# Website Specification

## 1. Purpose

Build a personal website for Özgür Uysal that presents his professional background, experience, and approach to frontend development.

The website should feel personal, clear, and thoughtfully designed, while primarily serving recruiters, hiring managers, engineering professionals, and developers discovering the site.

## 2. Initial scope

The first iteration consists of a single content page:

- Home (`/`)

A custom 404 page is also required.

A blog may be introduced in the future but is outside the scope of the first iteration.

## 3. Home page

The homepage should provide a concise introduction, a summary of the professional background, and links to the most relevant profiles.

### Hero visual

The homepage opens with a wide illustrated scene of Antalya's old town and marina: a flat sky fill, drifting clouds, a base plate illustration, a waving Turkish flag and a bougainvillea bouquet.

- The scene is deliberately wider than the 640px content column (100px each side) and has rounded corners.
- Clouds, flag and flowers animate subtly on hover for pointers that support hover (touch devices animate continuously).
- Cloud drift eases in on hover and coasts to a stop on mouse leave; the flag and flowers settle with it.
- The scene reserves its final aspect ratio, keeps only the sky fill until the base plate has loaded, then fades the illustration layers in together.
- Motion is disabled under `prefers-reduced-motion: reduce`.

### Content

I'm **Özgür Uysal**, a **frontend developer** with **12+ years of experience** in web development.

I started out combining design and frontend development, gradually shifting my focus towards software engineering.

These days, my work revolves around frontend architecture, reusable components, and design systems. Previously, I spent over three years at [Hygraph GmbH](https://hygraph.com) — first leading a design system from the ground up, then working on Hygraph Studio, where I focused on product features, performance, and UX.

I enjoy complex frontend problems, new technology, and finding practical solutions to everyday engineering challenges. Outside of work, I enjoy gaming, experimenting with local AI models, and playing guitar. 🎸

The page closes with a three-column row of profile links — LinkedIn, GitHub, and X (@_ozguruysal) — each with a brand icon on the left.

The opening line is set larger than body text — a subtitle-style lead.

The years-of-experience figure is computed at build time (current year − career start year, 2014), so it increments automatically on each rebuild.

The name "Özgür Uysal" is also present as a visually hidden `<h1>` — screen-reader semantics without altering the visible layout, which leads with the intro paragraph.

### Requirements

- Display the professional title and introduction prominently.
- Provide links to LinkedIn, GitHub, and X.
- Do not include an email address, contact form, résumé link, portfolio projects, or technology lists.

## 4. Navigation

- Display the existing SVG logo on the left, linking to the homepage.
- No additional navigation links are required for the single content page.
- Navigation should scroll naturally with the page, not remain fixed.

## 5. Footer

Display a minimal copyright notice with the current year. No additional social links are required.

## 6. External links

- External links must be visually distinguishable from internal navigation.
- Display an external-link icon alongside every external link; the three-column profile-link row is the exception — those links display brand icons, with the external-link arrow revealed on hover.
- Open external links in a new tab.
- Internal links should open in the same tab.

## 7. Responsive behaviour

The website must work well on desktop, tablet, and mobile.

- Preserve the same content hierarchy and navigation across screen sizes.
- Adapt typography, spacing, and layout for smaller screens.
- No separate mobile navigation or hamburger menu is needed.

## 8. Not found page

Provide a minimal custom 404 page containing a short message and a link back to the homepage.

## 9. Acceptance criteria

- All routes (Home and 404) work correctly.
- The existing logo is reused. The favicon is an SVG served from `public/favicon.svg`.
- External links display the appropriate icon and open in a new tab.
- All content is readable and usable on mobile and desktop.
- No email address, contact form, blog section, or unnecessary portfolio elements are introduced in the first iteration.
