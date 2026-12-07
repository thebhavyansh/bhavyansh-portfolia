# Local development and Vercel deployment

1. Use Node 22 LTS. In the independent portfolio repository, run `npm ci` and `npm run dev`.
2. Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Use `npm start` to inspect the optimized build locally.
3. When ready to publish, create an empty GitHub repository with your chosen visibility. From the portfolio directory, review `git status`, stage the intended files, commit, and push the portfolio repository to its own remote. Keep internal inventories in the parent workspace.
4. In Vercel, choose **Add New → Project**, import that repository, choose the **Next.js** framework preset and leave the root at the standalone repository root. Set install command to `npm ci`, build command to `npm run build` and keep the framework's default output directory. Use Node 22.x. Static content and bundled fonts require no runtime service credentials.
5. The initial deployment can use Vercel's provided host. For a custom domain, add it under **Project → Settings → Domains**, apply the DNS records shown there and wait for verification. Set NEXT_PUBLIC_SITE_URL to the full HTTPS production origin, then rebuild. When omitted, the site uses Vercel's production host, then its deployment host, then localhost for development.
6. With the Git integration enabled, updates to the production branch trigger production builds and other branches can receive preview deployments. Review site content, metadata and contact details on a preview before promoting it.

[Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

## Updating content

Edit content/profile.ts for identity, capacity labels, links and résumé availability. For an approved résumé, place the reviewed PDF in public and set links.resume to its site-relative path. Use a plain email address for links.email. Supply only approved HTTPS professional links. Empty values hide the corresponding actions.

Edit content/cases.ts to update a study or add another record with a unique URL slug. Set its kind, status, stack and evidence, then define diagram rows and directed edges using zero-based indices over the flattened rows. Routing, filters and the sitemap use this collection. Check the homepage artwork when featuring a new professional study.

Before advancing an implementation status, inspect the authorized source, revise the evidence and scope, update the inventory and adjust the status regression test. Record benchmark conditions alongside measured results. Keep roadmap targets labeled as such. Rebuild after changing content, a domain or a résumé.
