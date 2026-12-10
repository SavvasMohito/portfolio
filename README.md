# savman.dev

Source for [savman.dev](https://savman.dev), the personal site and CV of Savvas Mantzouranidis.

It is a single static page built with [Astro](https://astro.build) and served by [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/). The page ships no JavaScript apart from a few lines for the light/dark toggle.

## Features

- One-page layout: experience, projects and open source, publications, education, toolkit
- Expandable details for job highlights, the paper abstract and degree descriptions (native `<details>`, no JS)
- Light and dark themes that follow the system, with a manual toggle that remembers your choice
- Print stylesheet: printing the page gives a clean CV with every section expanded
- Responsive down to phone widths

## Project structure

```
src/
  data/profile.ts     # all site content
  pages/index.astro   # page markup
  styles/global.css   # styles and theme tokens
public/               # avatar, favicon, downloadable CV
wrangler.jsonc        # Cloudflare Workers config
```

## Updating content

All content lives in [`src/data/profile.ts`](src/data/profile.ts): roles, publications, projects, education and skills. Edit it (editing on GitHub works fine) and commit to `production`; Cloudflare rebuilds and deploys automatically.

To update the downloadable CV, replace `public/Savvas_Mantzouranidis_CV.pdf`.

## Development

Requires Node.js 22 or later.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to dist/
npm run preview  # serves the built site locally
```

## Deployment

Cloudflare's Git integration builds and deploys on every push:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (serves `dist/` as static assets, see [`wrangler.jsonc`](wrangler.jsonc))
- Production branch: `production`; other branches get preview URLs

The custom domain `savman.dev` is attached under the Worker's **Settings → Domains & Routes**.

## License

The code is released under the [MIT License](LICENSE). The personal content (text in `src/data/profile.ts`, the CV and the photo) is not covered by it and may not be reused without permission.
