# Website Specification

## 1. Purpose

Build a personal website for Özgür Uysal that presents his professional background, experience, and approach to frontend engineering.

The website should feel personal, clear, and thoughtfully designed, while primarily serving recruiters, hiring managers, engineering professionals, and developers discovering the site.

## 2. Initial scope

The first iteration consists of a single content page:

- Home (`/`)

A custom 404 page is also required.

A blog may be introduced in the future but is outside the scope of the first iteration.

## 3. Home page

The homepage should provide a concise introduction and links to the most relevant profiles and additional information.

### Content

I'm **Özgür Uysal**, a **frontend engineer** with **12+ years of experience** in web development. I started out combining design and frontend development, gradually shifting my focus towards software engineering.

Based in Antalya, Turkey.

[LinkedIn] · [GitHub]

The name "Özgür Uysal" is also present as a visually hidden `<h1>` — screen-reader semantics without altering the visible layout, which leads with the intro paragraph.

### Requirements

- Display the professional title and introduction prominently.
- Include location information.
- Provide links to LinkedIn and GitHub.
- Do not include an email address, contact form, résumé link, portfolio projects, or technology lists.

## 4. Navigation

- Display the existing SVG logo on the left, linking to the homepage.
- No additional navigation links are required for the single content page.
- Navigation should scroll naturally with the page, not remain fixed.

## 5. Footer

Display a minimal copyright notice with the current year. No additional social links are required.

## 6. External links

- External links must be visually distinguishable from internal navigation.
- Display an external-link icon alongside every external link.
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
- The existing logo and favicon are reused.
- External links display the appropriate icon and open in a new tab.
- All content is readable and usable on mobile and desktop.
- No email address, contact form, blog section, or unnecessary portfolio elements are introduced in the first iteration.
