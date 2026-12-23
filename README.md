# Kimberly Ukura – portfolio

Next.js (App Router), React, TypeScript and plain CSS, built from the Figma file "UX Portfolio – Kimberly Ukura".

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000. Before publishing, run `npm run lint`, `npm run typecheck` and `npm run build`.

## Where to edit

- `data/portfolio.ts`: home page text, image paths and links.
- `content/`: the three case studies. `case-studies.ts` sets their order, contents list and next/previous links.
- `styles/tokens.css`: colours and spacing.
- `app/globals.css` and `app/case-study.css`: layout, including the tablet (below 1100px) and mobile (below 600px) versions.
- `components/`: the page sections.

## Still needed

- Resume link (`site.resumeUrl`)
- LinkedIn link (`site.linkedInUrl`)
- The three prototype recordings. Put each file in `public/videos/` and add `video="/videos/name.mp4"` to its `Recording`.

Space Grotesk is included in the project under the SIL Open Font License (`app/fonts/OFL.txt`).
