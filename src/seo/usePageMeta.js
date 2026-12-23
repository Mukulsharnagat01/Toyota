import { useEffect } from "react";
import { useLocation } from "@/components/common/NextRouter";

import { SITE_URL } from "../config/site";
import { applicationSeoByPath } from "./application";
import { blogSeoByPath } from "./blog";
import { contactSeo } from "./contact";
import {
  registerSeoSource,
  ROUTE_PRIORITY,
  ROUTE_SOURCE,
  unregisterSeoSource,
} from "./headManager";
import { industrySeoByPath } from "./industry";
import { resolveRouteJsonLd, resolveSeo } from "./seoConfig";

const routePath = (pathname) => {
  const p = (pathname || "/").split("?")[0].split("#")[0];
  if (p.length > 1 && p.endsWith("/")) return p.replace(/\/+$/, "");
  return p || "/";
};

// Applies the metadata for the current route. Called once from MainLayout, so
// every page gets its title, description, canonical, robots, Open Graph and
// Twitter tags from seoConfig.js. A page that needs more registers a second,
// higher-priority source by rendering <SEO>; see headManager.js. Route schema
// comes from the same resolver used by the server page, keeping source HTML and
// client-side navigation in sync.
export function usePageMeta() {
  const { pathname } = useLocation();
  const path = routePath(pathname);
  const jsonLd = resolveRouteJsonLd(path);

  useEffect(() => {
    const seo = resolveSeo(pathname);
    const applicationPageSeo = applicationSeoByPath[path];
    const blogPageSeo = blogSeoByPath[path];
    const industryPageSeo = industrySeoByPath[path];
    const contactPageSeo = path === "/contact" ? contactSeo : undefined;

    // seoConfig works in paths so one page has one URL; the head needs the
    // absolute form, and og:url and twitter:url fall back to it.
    registerSeoSource(ROUTE_SOURCE, ROUTE_PRIORITY, {
      ...seo,
      ...applicationPageSeo,
      ...blogPageSeo,
      ...industryPageSeo,
      ...contactPageSeo,
      canonical: seo.canonicalPath
        ? `${SITE_URL}${seo.canonicalPath}`
        : undefined,
    });

    return () => unregisterSeoSource(ROUTE_SOURCE);
  }, [pathname]);

  return jsonLd;
}
