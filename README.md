# Toyota Chemical Industries — Next.js

This is the Next.js App Router version of the Toyota Chemical Industries
website. The original Vite/React application remains in the repository root.
The pages, components, images, SEO configuration, and public assets have been
copied into this folder so the two applications can be developed independently.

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
interactive components, and Tailwind CSS 4 for styling. Set
`NEXT_PUBLIC_SITE_URL` when deploying to a different canonical domain; the
default is `https://www.toyotachemicals.co.in`.

The canonical product and industry routes, legacy URL redirects, product data
sheets, robots file, sitemap, verification file, certificates, and
social-sharing image are included in this folder. Redirects are configured in
`next.config.mjs`; the old Vite Apache rewrite file is not required by the
Next.js server.
