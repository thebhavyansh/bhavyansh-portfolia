# Content and release verification

Reviewed 7 December 2026. Portfolio source, artwork, public inventory and case-study text were created for this application. Public professional descriptions follow the owner's supplied account, with a local source review to corroborate available implementation details.

| Claim | Evidence and scope |
|---|---|
| Current role, dates, education and ownership | Supplied by Bhavyansh. Local Git history corroborates participation across multiple repositories. Assignment of individual features follows the supplied account. |
| AI calling | Source contains campaign APIs, React controls, data models, ingestion and an SSE path. Redis coordination, quota policy, recovery behavior and the specified batching interval use the supplied professional account. |
| Scale | 100,000+ calls/day is dispatch capacity. Above 1,000 requests/s refers to user-reported webhook bursts. Neither establishes daily utilization or an independently reproduced benchmark. |
| Workbench and lending | Source contains operational interfaces, financial document workflows, authentication and integration calls. The supplied account describes the professional contribution. The diagrams are conceptual. |
| Personal studies | No identified implementation of SupportAI or EventFlux in this workspace. Requirements, data designs, architecture, evaluation and load targets are proposals. |
| Other projects | The workspace includes additional professionally oriented systems. Personal ownership and approval to publish detailed case studies were not established for those systems. The private inventory remains outside this repository. |
| Ledgr and FinPulse | No matching source tree identified. They are omitted from the public site. |

## Build and browser results

- npm ci installed the locked dependency tree successfully. The installer reported zero known vulnerabilities at installation time.
- npm run lint, npm run typecheck, npm run test and npm run build exited successfully. The optimized build prerendered all nine content routes, metadata routes and the custom error page.
- npm run start served the optimized application locally. Chrome visited all nine content routes at 375, 768 and 1440 pixels. Each route returned 200, had one main heading, exposed its canonical path and fit the viewport.
- The browser audit checked same-site links and fragment destinations, the missing-route 404, favicon, share image and robots file. The project filter, mobile navigation and theme persistence worked. The issue collector recorded zero browser exceptions or console errors.
- Axe reported zero violations in the tested WCAG 2 A/AA and 2.1 AA rulesets across the nine routes in dark desktop and light mobile views. Visual inspection also covered the desktop homepage. Automated checks do not establish full accessibility conformance.
- Contact destinations and résumé downloads are conditional. Their absence matches the empty configuration. A live email address, external profile and PDF download still need validation when approved assets are supplied.
- Lighthouse scores and a hosted Vercel deployment were not measured.

## Privacy and remaining inputs

The public site contains conceptual diagrams, locally bundled fonts, custom illustrations, public technology names and the sanitized professional account. A source scan for common private-key, API-key, credential-bearing connection URI, internal domain and local path patterns produced no matches. No company source, operational exports, customer data, private repository links, screenshots or environment files were copied into the site. Local inspection excluded credentials and environment values. No existing project scripts were executed during discovery.

Optional inputs are an approved email address, LinkedIn URL, résumé PDF, additional professional links, custom domain and any separately owned personal repositories the author wants verified. Before publication, review the final wording and confirm the approximate experience metric is still current.
