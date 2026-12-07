# Bhavyansh Tomar · Engineering portfolio

A standalone Next.js App Router site presenting production engineering at Square Yards and two independent design studies. All public pages render at build time. Fonts, artwork and social previews ship with the application.

Use Node 22 LTS and npm. Run `npm ci`, then `npm run dev`. Open the localhost URL printed by Next.js.

| Location | Purpose |
|---|---|
| app | Homepage, experience, about, project index, statically generated case studies, metadata and error pages |
| content/profile.ts | Identity, metrics, approved links and résumé configuration |
| content/cases.ts | Classification, narrative, requirements, status, stacks, decisions, validation and diagram connections |
| components | Responsive SVG artwork, navigation, diagram renderer and project filter |
| lib/meta.ts | Canonical origin, social sharing and page metadata |
| tests | Content validation and production browser audit |

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Start the production build with `npm start`. For browser checks, start on port 4173 or set PREVIEW_URL, then run `node tests/browser.mjs` with Playwright Chromium installed or CHROME_PATH set to a Chrome executable.

Read [deployment instructions](DEPLOYMENT.md), [content verification](CONTENT_VERIFICATION.md) and the [sanitized project inventory](PROJECT_INVENTORY.md).
