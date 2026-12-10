# savman.dev

Personal site and CV of Savvas Mantzouranidis, built as a single static page with [Astro](https://astro.build).

## Updating content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): roles, publications, projects, education, skills. Edit it (on GitHub works fine), commit, and Cloudflare redeploys.

To update the downloadable CV, replace `public/Savvas_Mantzouranidis_CV.pdf`.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to dist/
```

## Deployment (Cloudflare Workers)

The site is served as static assets by a Cloudflare Worker, configured in [`wrangler.jsonc`](wrangler.jsonc). Cloudflare's Git integration builds and deploys on every push:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Production branch: `production` (other branches get preview URLs)

The custom domain `savman.dev` is attached under the Worker's **Settings → Domains & Routes**.
