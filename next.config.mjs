import { LEGACY_REDIRECTS } from "./src/config/routes.js";

const compatibilityRedirects = {
  "/about.html": "/about",
  "/products.html": "/products",
  "/contact.html": "/contact",
  "/blog.html": "/blog",
  "/manufacturers-in-india.html": "/manufacturers-in-india",
  "/news.html": "/blog",
  "/product": "/products",
  "/Product": "/products",
  "/Product/cation": "/products/cation-exchange-resins",
  "/Product/Anion": "/products/anion-exchange-resins",
  "/Product/Mixedbed": "/products/mixed-bed-resins",
  "/Product/Watersoftener": "/products/water-softener-resins",
  "/Product/Specialty": "/products/specialty-resins",
  "/applications/ultrapure-water": "/applications",
  "/applications/boiler-feed-water": "/applications/boiler-feed-water-treatment",
  "/applications/mixed-bed-polishing":
    "/applications/mixed-bed-condensate-polishing",
  "/applications/organic-removal": "/applications/etp-wastewater-treatment",
  "/applications/deakalistion-resign": "/applications/dealkalisation-resin",
  "/applications/wastewater-treatment":
    "/applications/etp-wastewater-treatment",
  "/applications/water-softener-resign":
    "/applications/water-softener-resin",
  "/oem-dealer-partners": "/partners",
  "/quality-certifications": "/quality-compliance",
};

const redirects = {
  ...LEGACY_REDIRECTS,
  ...compatibilityRedirects,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  trailingSlash: false,
  async redirects() {
    return [
      ...Object.entries(redirects).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      {
        source: "/blog/:slug.html",
        destination: "/blog/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
