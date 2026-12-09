# Bitcoin, made approachable

A one-page educational resource for anyone curious about Bitcoin, self-custody and home mining, with personalized technical assistance throughout Nebraska and remotely. Visitors can email `bitcoin@natefinck.com` directly.

The React and TypeScript app builds to static files in `dist/`. Cloudflare Workers Static Assets serves the site directly, with no Worker script or home-server dependency.

## Local development

Use Node.js 24. If you use nvm, run `nvm install` and `nvm use` from the repository root.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Open the URL Vite prints. The build runs TypeScript checks, and the preview command serves the production output locally.

## Deploy with Cloudflare Workers Builds

1. Push this project to the `main` branch of your GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create application → GitHub**. Authorize the integration and select the repository. [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
3. Use these build settings, then select **Save and Deploy**.

   | Setting | Value |
   | --- | --- |
   | Worker name | `bitcoin-me`, matching `wrangler.jsonc` |
   | Production branch | `main` |
   | Root directory | Repository root (`/`) |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Node.js | 24, selected by `.nvmrc` |

   Pushes to `main` trigger a production build and deployment. [Branch settings](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Node build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/)

4. Open the new Worker’s `workers.dev` URL and verify the page and its email link.
5. With `natefinck.com` active in the same Cloudflare account, open the Worker’s **Domains → Add Domain** and add `bitcoin.natefinck.com` as a **Custom Domain**. Cloudflare creates the hostname’s DNS record and TLS certificate. If Cloudflare reports an existing record for that exact hostname, review its current use before proceeding. Once the certificate is active, verify the page at the HTTPS hostname. [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Project structure

- `src/pages/HomePage.tsx` contains the page content, service list and email address.
- `src/components/` contains the layout, service card and icons.
- `src/styles.css` holds shared design tokens and mobile-first styles. `public/` holds the favicon and site imagery.
- `wrangler.jsonc` serves the static build from `dist/`.
