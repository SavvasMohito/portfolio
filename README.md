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

## Deployment (Cloudflare)

In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, pick this repo and branch `production`, and use:

- Build command: `npm run build`
- Output directory: `dist`

Then add `savman.dev` under the project's **Custom domains**.
