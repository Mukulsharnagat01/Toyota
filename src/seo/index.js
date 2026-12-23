// Public surface of the SEO layer.
//
//   SEO          - the component a page renders with its own metadata
//   homeSeo      - the home page's metadata, from the home page SEO kit
//   productSeo   - the products hub and the five category pages, from the
//                  product SEO kits
//   applicationSeo - the applications hub and six application pages
//   blogSeo      - the knowledge hub and four published blog articles
//   aboutSeo     - the About Us page, from the About Us SEO kit
//   siteSchema   - the one Organization/WebSite/Brand definition every page
//                  graph references
//   resolveSeo   - resolves a route path to its metadata
//   resolveRouteJsonLd - resolves detailed or generic schema for a built route
//   usePageMeta  - applies the route metadata in MainLayout
//
// A page that needs nothing beyond its entry in seoConfig.js does not import
// any of this; it just works. A page with extra metadata renders <SEO> with its
// own configuration object.
export { default as SEO } from "../components/SEO";
export { default as aboutSeo } from "./aboutSeo";
export { default as applicationSeo } from "./application";
export { blogHubSeo, blogPostSeoBySlug, blogSeoByPath } from "./blog";
export { contactSeo } from "./contact";
export { default as homeSeo } from "./homeSeo";
export { industryFaqsByPath, industrySeoByPath } from "./industry";
export { default as productSeo } from "./productSeo";
export { default as resourcesSeo } from "./resourcesSeo";
export { resolveRouteJsonLd, resolveSeo } from "./seoConfig";
export { usePageMeta } from "./usePageMeta";
