# Website Specification

## 1. Purpose

Build a personal website for Özgür Uysal that presents his professional background, experience, and approach to frontend engineering.

The website should feel personal, clear, and thoughtfully designed, while primarily serving recruiters, hiring managers, engineering professionals, and developers discovering the site.

## 2. Initial scope

The first iteration consists of two content pages:

- Home (`/`)
- About (`/about`)

A custom 404 page is also required.

A blog may be introduced in the future but is outside the scope of the first iteration.

## 3. Home page

The homepage should provide a concise introduction and links to the most relevant profiles and additional information.

### Content

I'm **Özgür Uysal**, a **frontend engineer** with **12+ years of experience** in web development. I started out combining design and frontend development, gradually shifting my focus towards software engineering.

Based in Antalya, Turkey.

[LinkedIn] · [GitHub]

[About me →]

The name "Özgür Uysal" is also present as a visually hidden `<h1>` — screen-reader semantics without altering the visible layout, which leads with the intro paragraph.

### Requirements

- Display the professional title and introduction prominently.
- Include location information.
- Provide links to LinkedIn, GitHub, and the About page.
- Do not include an email address, contact form, résumé link, portfolio projects, or technology lists.

## 4. About page

The About page should provide more detail about professional experience, working interests, and personality.

### Content

# About

I've been working in web development for over 12 years. I started my career combining visual design, UX design and frontend development. This gave me a good understanding of how design decisions translate into real products and user experiences. Over time, I shifted my focus towards software engineering and frontend development.

My work focuses on frontend architecture, building reusable components and developing design systems, with an emphasis on maintainability and usability.

Most recently, I worked at Hygraph, where I spent over three years working on both the product and its design system. I led the development of a design system from the ground up and later worked on Hygraph Studio, focusing on product features, performance and user experience.

I enjoy working on complex frontend problems, exploring new technologies and finding practical solutions to everyday engineering challenges.

Outside of work, I'm interested in technology, gaming, and experimenting with AI and local language models. I also play acoustic and electric guitar 🎸.

## 5. Navigation

- Display the existing SVG logo on the left, linking to the homepage.
- Display Home and About links on the right.
- Do not show a Blog link until the blog exists.
- Navigation should scroll naturally with the page, not remain fixed.

## 6. Footer

Display a minimal copyright notice with the current year. No additional social links are required.

## 7. External links

- External links must be visually distinguishable from internal navigation.
- Display an external-link icon alongside every external link.
- Open external links in a new tab.
- Internal links should open in the same tab.

## 8. Responsive behaviour

The website must work well on desktop, tablet, and mobile.

- Preserve the same content hierarchy and navigation across screen sizes.
- Adapt typography, spacing, and layout for smaller screens.
- No separate mobile navigation or hamburger menu is needed.

## 9. Not found page

Provide a minimal custom 404 page containing a short message and a link back to the homepage.

## 10. Acceptance criteria

- All three routes (Home, About, and 404) work correctly.
- Navigation works between Home and About.
- The existing logo and favicon are reused.
- External links display the appropriate icon and open in a new tab.
- All content is readable and usable on mobile and desktop.
- No email address, contact form, blog section, or unnecessary portfolio elements are introduced in the first iteration.
