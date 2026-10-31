# Validation results

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed, including after final CSS corrections. Home page is statically prerendered.
- Initial sandbox build could not fetch Google Fonts; the approved network-enabled build succeeded. The subsequent builds succeeded with the cached font.
- Playwright Chromium: passed at 1440×1000, 768×1024, and 390×844. No horizontal page overflow or browser JavaScript errors. About anchor navigation passed at every size.
- Full-page captures: desktop.png, tablet.png, mobile.png. Browser measurements: browser-results.json.
- Captures were inspected against the supplied visual reference for section order, content margins, hero wrapping, strip and card proportions, rotations, portrait outline, testimonial panel split, experience alignment and rounded footer transition. The first pass exposed a footer font collision and cramped tablet navigation; both were corrected and all three captures repeated.

The source viewport is unknown. These are proportional comparisons, not pixel-perfect verification. Portrait, logos, final copy and testimonial content remain intentional placeholders. The footer uses temporary Space Grotesk pending the supplied Jalsora Demo asset, and the header uses documented temporary system-serif italics. Reference colours were preserved without contrast-driven changes; orange small text/button contrast remains a launch review consideration. No reserved brand palette colours are imported.

Dependency installation reported 16 moderate audit findings. No automatic forced dependency upgrades were applied.

To reproduce screenshots, start the production server with `npm start`, then run `node scripts/visual-qa.mjs` (Chromium installation required). Local preview was stopped after validation; use `npm run dev` to resume.
