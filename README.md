# Toyota Chemical Industries — Next.js

This repository contains the Toyota Chemical Industries website built with the
Next.js App Router. Its React page components, routing, metadata, SEO schemas,
and public assets are maintained together in this project.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. To create and run a production build:

```powershell
npm run build
npm run start
```

The site uses Next.js App Router for URL handling and metadata, React 19 for
interactive components, and Tailwind CSS 4 for styling. The default canonical domain is `https://www.toyotachemicals.co.in`. If you
deploy under a different domain, set `NEXT_PUBLIC_SITE_URL` and update
`public/robots.txt` and `public/sitemap.xml` to match.

## Production checks

```powershell
npm run lint
npm run check:urls
npm run build
npm run start
```

Deploy this project to a Node.js-compatible host. The App Router build uses a
server-rendered catch-all route, so it is not a static-only `out/` deployment.

The canonical product and industry routes, legacy URL redirects, product data
sheets, robots file, sitemap, verification file, certificates, and
social-sharing image are included in this folder. Redirects are configured in
`next.config.mjs`; the old Vite Apache rewrite file is not required by the
Next.js server.
