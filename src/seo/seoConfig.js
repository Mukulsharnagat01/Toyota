import { INDUSTRY_PATH, LEGACY_REDIRECTS, PRODUCT_PATH } from "../config/routes";
import { DEFAULT_OG_IMAGE, SITE_URL } from "../config/site";
import { getBlogPost } from "../site-pages/Blog/posts";
import aboutSeo from "./aboutSeo";
import { applicationSeoByPath } from "./application";
import { blogSeoByPath } from "./blog";
import { contactSeo } from "./contact";
import homeSeo from "./homeSeo";
import {
  industryFaqPendingApproval,
  industrySchemaByPath,
  industrySeoByPath,
} from "./industry";
import { productSeo, productSeoByPath } from "./productSeo";
import { qualityFaqs, serviceAreaFaqs } from "./pageFaqs";
import resourcesSeo from "./resourcesSeo";
import {
  ORGANIZATION,
  ORGANIZATION_ID,
  WEBSITE,
  WEBSITE_ID,
} from "./siteSchema";

// Per-route metadata. Every route gets its own title and description — nothing
// is duplicated across pages. `canonicalPath` defaults to the route itself.
//
// Route metadata comes from each page family's SEO configuration where
// available, so the route-level fallback and page-level tags cannot drift.
const fromPageConfig = ({
  title,
  description,
  robots,
  ogType,
  ogImage,
  publishedTime,
}) => ({
  title,
  description,
  robots,
  ogType,
  ogImage: ogImage.url,
  publishedTime,
});

const PAGES = {
  "/": fromPageConfig(homeSeo),
  "/products": fromPageConfig(productSeo.hub),
  [PRODUCT_PATH.cation]: fromPageConfig(productSeo.cation),
  [PRODUCT_PATH.anion]: fromPageConfig(productSeo.anion),
  [PRODUCT_PATH.mixedBed]: fromPageConfig(productSeo.mixedBed),
  [PRODUCT_PATH.waterSoftener]: fromPageConfig(productSeo.waterSoftener),
  [PRODUCT_PATH.specialty]: fromPageConfig(productSeo.specialty),
  ...Object.fromEntries(
    Object.entries(applicationSeoByPath).map(([path, seo]) => [
      path,
      fromPageConfig(seo),
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(industrySeoByPath).map(([path, seo]) => [
      path,
      fromPageConfig(seo),
    ]),
  ),
  [INDUSTRY_PATH.powerThermal]: {
    title: "Ion Exchange Resins for Power & Thermal Plants | Toyota Chemical Industries",
    description:
      "DM plant, condensate polishing and softening resins for power and thermal generation.",
  },
  ...Object.fromEntries(
    Object.entries(blogSeoByPath).map(([path, seo]) => [
      path,
      fromPageConfig(seo),
    ]),
  ),
  "/about": fromPageConfig(aboutSeo),
  "/manufacturers-in-india": {
    title: "Ion Exchange Resin Manufacturers in India | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries is an ion exchange resin manufacturer in India — cation, anion, mixed bed and specialty resins supplied direct from our GIDC Vapi plant since 1972.",
  },
  "/service-area": {
    title: "Ion Exchange Resin Supplier in Vapi & Across India | Toyota Chemical Industries",
    description:
      "Ion exchange resins supplied across the Vapi–Valsad–Daman–Silvassa belt, Surat and South Gujarat, and to industry across India — direct from our GIDC Vapi plant, 25 L to bulk.",
  },
  "/quality-compliance": {
    title: "Quality & Certifications | Toyota Chemical Industries",
    description:
      "ISO 9001:2015 and ISO 14001:2015 certified ion exchange resin manufacturing at our GIDC Vapi plant, with batch testing and a technical data sheet for every grade.",
  },
  "/contact": fromPageConfig(contactSeo),
  "/partners": {
    title: "OEM & Dealer Partners | Toyota Chemical Industries",
    description:
      "Technical collaboration, resin supply and water-treatment project support for OEM and dealer partners.",
  },
  "/resources": {
    title: resourcesSeo.title,
    description: resourcesSeo.description,
  },
  "/sustainability": {
    title: "Sustainability Charter | Toyota Chemical Industries",
    description:
      "Responsible manufacturing, efficient water treatment and long-term performance of resin systems at Toyota Chemical Industries.",
  },
  "/legal-notice": {
    title: "Legal Notice | Toyota Chemical Industries",
    description:
      "Terms governing the use of this website and the information provided on it.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Toyota Chemical Industries",
    description:
      "How Toyota Chemical Industries handles information submitted through this website.",
  },
};

// Retired paths that still resolve. They render the canonical page's metadata
// but point the canonical tag at the primary URL and are kept out of the index,
// so the two paths are never treated as duplicate content.
const ALIASES = {
  ...LEGACY_REDIRECTS,
  "/applications/ultrapure-water": "/applications",
};

const SCHEMAS_BY_PATH = {
  "/": homeSeo.jsonLd,
  ...Object.fromEntries(
    Object.entries(productSeoByPath).map(([path, seo]) => [path, seo.jsonLd]),
  ),
  ...Object.fromEntries(
    Object.entries(applicationSeoByPath).map(([path, seo]) => [
      path,
      seo.jsonLd,
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(blogSeoByPath).map(([path, seo]) => [path, seo.jsonLd]),
  ),
  ...Object.fromEntries(
    Object.entries(industrySeoByPath).map(([path, seo]) => [
      path,
      seo.jsonLd,
    ]),
  ),
  "/about": aboutSeo.jsonLd,
  "/contact": contactSeo.jsonLd,
  "/resources": resourcesSeo.jsonLd,
};

const FAQ_PENDING = new Set(industryFaqPendingApproval);
const FAQS_BY_PATH = {
  "/manufacturers-in-india": aboutSeo.faqs,
  "/service-area": serviceAreaFaqs,
  "/quality-compliance": qualityFaqs,
};

export const NOT_FOUND_SEO = {
  title: "Page Not Found | Toyota Chemical Industries",
  description:
    "The page you are looking for does not exist or may have been moved. Browse our resin products, applications and industries, or return to the home page.",
  canonicalPath: null,
  noindex: true,
  ogType: "website",
  ogImage: DEFAULT_OG_IMAGE,
};

const normalize = (pathname) => {
  const p = (pathname || "/").split("?")[0].split("#")[0];
  if (p.length > 1 && p.endsWith("/")) return p.replace(/\/+$/, "");
  return p || "/";
};

const withDefaults = (meta, canonicalPath) => ({
  ogType: "website",
  ogImage: DEFAULT_OG_IMAGE,
  noindex: false,
  ...meta,
  canonicalPath,
});

export function resolveSeo(pathname) {
  const path = normalize(pathname);

  if (PAGES[path]) return withDefaults(PAGES[path], path);

  if (ALIASES[path]) {
    const target = ALIASES[path];
    return withDefaults({ ...PAGES[target], noindex: true }, target);
  }

  const blogMatch = /^\/blog\/([^/]+)$/.exec(path);
  if (blogMatch) {
    const post = getBlogPost(blogMatch[1]);
    if (post) {
      return withDefaults(
        {
          title: `${post.title} | Toyota Chemical Industries`,
          description: post.description,
          ogType: "article",
          publishedTime: post.published,
        },
        path,
      );
    }
    return { ...NOT_FOUND_SEO };
  }

  return { ...NOT_FOUND_SEO };
}

export function resolveRouteJsonLd(pathname) {
  const path = normalize(pathname);
  const seo = resolveSeo(path);

  if (seo.noindex || !seo.canonicalPath || seo.canonicalPath !== path) {
    return undefined;
  }

  const schema = SCHEMAS_BY_PATH[path] || industrySchemaByPath[path];

  if (schema) {
    return FAQ_PENDING.has(path)
      ? {
          ...schema,
          "@graph": schema["@graph"].filter(
            (node) => node["@type"] !== "FAQPage",
          ),
        }
      : schema;
  }

  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const faqItems = FAQS_BY_PATH[path];
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-IN",
      },
      ...(faqItems
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              isPartOf: { "@id": `${url}#webpage` },
              mainEntity: faqItems.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ]
        : []),
    ],
  };
}
