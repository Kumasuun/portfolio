# Kimberly Ukura — Product Designer Portfolio

Next.js App Router, React, TypeScript and plain CSS implementation of the supplied portfolio reference.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. Production: `npm run build` then `npm start`.

Checks: `npm run lint` and `npm run typecheck`.

## Editing

- `data/portfolio.ts`: copy, project entries, experience, testimonial data, image paths and destinations.
- `styles/tokens.css`: exact active screenshot colours, with the two orange values preserved separately.
- `styles/brand-palette.css`: complete reserved palette; intentionally not imported.
- `app/globals.css`: desktop proportions and responsive adaptations.
- `components/`: reusable layout, sections and cards. Only the testimonial component requires client JavaScript.

Home and About anchors work. Unconfigured external actions render as disabled buttons with accessible pending descriptions. Project cards become links when destinations are supplied. Testimonials support manual navigation when multiple real entries are provided; there is no autoplay.

## Outstanding inputs

- Licensed Jalsora Demo font. Put its WOFF2 file at `public/fonts/JalsoraDemo.woff2` and uncomment the prepared `@font-face` declaration in `app/globals.css`. The footer already names this family. Until then it displays Space Grotesk as an explicitly temporary fallback; final footer letterform fidelity is pending.
- Header wordmark asset or font. The current text uses temporary system serif italics, with no downloaded decorative substitute.
- Portrait, project imagery, hero media if desired, and three Outside UX assets.
- Six logo assets and confirmation of their intended meaning. Numbered placeholders avoid implying affiliations.
- About copy, project details and destinations, four real experience entries, testimonial copy/authors/profile links, résumé URL, contact email and LinkedIn URL.
- Confirmation of the About button label (`Read CV`, transcribed from the reference).
- Original design viewport, if available. The 498 × 2048 reference is a scaled image; this implementation follows its proportions rather than asserting pixel-perfect reproduction.

No portrait, testimonial, employment history, client endorsement or project outcome has been invented. Sparse placeholder copy intentionally differs from the reference's illegible filler. Exact colours remain unchanged; small orange text and orange buttons may require contrast review before launch. The reserved palette is not applied to the homepage.

## Visual validation

Screenshots and browser-check results, when generated, are in `artifacts/`. See `artifacts/validation.md` for actual results and limitations.
