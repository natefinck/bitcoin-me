# Bitcoin, made approachable

A one-page educational resource about Bitcoin, self-custody and home mining. The Services and Contact sections have direct links at `/#services` and `/#contact`. Contact uses the visitor’s mail app via `bitcoin@natefinck.com`.

The React and TypeScript app builds to static files in `dist/`. Cloudflare Workers Static Assets serves the site directly, with no Worker script or home-server dependency.

## Local development

Use Node.js 24. If you use nvm, run `nvm install` and `nvm use` from the repository root.

```sh
npm ci
npm run dev
npm run build
npm test
npm run preview
```

Open the URL Vite prints. The build runs TypeScript checks, and the tests verify the built metadata and public assets. Vite’s preview command serves the production output locally. Run `npx wrangler deploy --dry-run` after building to validate the Workers configuration and asset directory.

## Deploy with Cloudflare Workers Builds

1. Push this project to the `main` branch of your GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create application → GitHub**. Authorize the integration and select `natefinck/bitcoin-me`. To connect an existing `bitcoin-me` Worker, use **Settings → Build → Connect**. [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
3. Use these build settings, then select **Save and Deploy**.

   | Setting | Value |
   | --- | --- |
   | Worker name | `bitcoin-me`, matching `wrangler.jsonc` |
   | Production branch | `main` |
   | Root directory | `/` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Node.js | 24 via `.nvmrc` |
   | Preview builds | Off for production-only deployments |
   | Build watch paths | Default, all paths |
   | Build variables and secrets | Leave empty |
   | Build API token | Use the Cloudflare-managed default |

   Pushes to `main` trigger a production build and deployment. Wrangler serves the SPA from `./dist` as configured in `wrangler.jsonc`. Static asset requests are free and unlimited, and Workers Builds has a monthly Free plan allowance. [Branch settings](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Node build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) · [Static assets billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) · [Build limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)

4. Open the new Worker’s `workers.dev` URL and verify the page and its email link.
5. With `natefinck.com` active in the same Cloudflare account, go to **Settings → Domains & Routes → Add → Custom Domain** and enter `bitcoin.natefinck.com`. Cloudflare creates the DNS record and TLS certificate for that hostname. If Cloudflare reports an existing record for that exact hostname, review its current use before proceeding. Once the certificate is active, verify the homepage, section links, `/robots.txt`, and `/sitemap.xml` on HTTPS. [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Project structure

- `src/pages/HomePage.tsx` contains the page content, service list and email address.
- `src/components/` contains the layout, service card and icons.
- `src/styles.css` holds shared design tokens and mobile-first styles. `public/` holds the favicon and site imagery.
- `wrangler.jsonc` serves the static build from `dist/`.
