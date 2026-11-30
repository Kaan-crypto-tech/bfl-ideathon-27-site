# BFL Ideathon '27 — Design notes

## Reference and capture

- Reference: [bufalomun.org](https://bufalomun.org/)
- Reviewed the live homepage in a browser on 30 November 2026. Its visible structure includes a dark sticky header, split hero, oversized serif event title, date/location, countdown, numbered editorial sections, and application cards.
- The reference's HTML identifies Manrope and Instrument Serif font assets and a BUFALOMUN logo image. These are observations about the reference site, not assets reused by this project.
- Firecrawl CLI capture was attempted with `firecrawl scrape "https://bufalomun.org" --format branding,markdown,images --full-page-screenshot --json`; it returned `fetch failed`. The browser-rendered page was available to inspect, but a Firecrawl JSON capture and a saved reference screenshot were not available.
- The project palette and event details come from `COLOR-PALETTE.md` and `CONTEXT.md`; they take precedence over the reference branding.

## Visual direction

Editorial, thoughtful, and contemporary. The dark evergreen hero provides contrast for an expressive serif headline, while muted cream sections keep the long page calm and readable. The burgundy accent marks key actions and countdown details. The original reference's layout rhythm is adapted for this event; its logo, copy, and imagery are not reused.

## Color roles

| Role | Color | Use |
| --- | --- | --- |
| Deep evergreen | `#2E3532` | Header, hero, footer, and primary application card |
| Burgundy | `#8B2635` | Primary action, emphasis, and illustration |
| Warm mist | `#E0E2DB` | Light page surface and text on dark surfaces |
| Soft sage | `#D2D4C8` | Secondary surface and subtle detail |

These hex values are direct conversions of the RGB values in `COLOR-PALETTE.md`.

## Type and layout

- Display type uses a local serif stack (`Iowan Old Style`, `Baskerville`, `Palatino Linotype`, `Georgia`) for the hero, section titles, and application cards. Body and navigation use a system sans-serif stack. This is a proposed local-font implementation; the reference uses Manrope and Instrument Serif.
- The hero uses a two-column composition on desktop: message and event date on the left, original abstract emblem and four-part countdown on the right. It collapses to a vertical layout on small screens.
- Section labels are small, uppercase, and numbered. The About section is an editorial text pair with a soft-sage statement ribbon. Applications use two large cards for team and individual applicants.
- Spacing, sizing, and breakpoints in `styles.css` are implementation choices, not measurements extracted from the reference.

## Components and behavior

- Navigation: sticky evergreen bar, concise links, and a collapsible mobile menu.
- Buttons and links: burgundy primary call to action; visible keyboard focus and reduced-motion support.
- Countdown: counts down to 10 April 2027 at 09:00 in Türkiye time (UTC+03:00).
- Application cards: team and individual forms are configured in `script.js`. They remain visibly unavailable until their Google Forms URLs are added.
- Placeholder brand mark: original inline SVG in `logo.svg`; replace it with the supplied `logo.png` when available.

## Image references and open details

- No BUFALOMUN image assets are used. The visible emblem is a project-specific CSS illustration and `logo.svg` is a temporary project mark.
- The exact ideathon logo, any event photography, and the final form URLs were not supplied. Add the provided logo and form URLs before launch.
