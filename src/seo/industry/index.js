import { DEFAULT_OG_IMAGE, SITE_URL } from "../../config/site";
import sourceSchemas from "./schemas.json";
import { SITE_ASSETS } from "../siteAssets";

const SOURCE_SITE_URL = "https://www.toyotachemicals.co.in";
const logoUrl = SITE_ASSETS.logo;

const INDUSTRY_PREFIX = "/industries/";
const ROUTE_REPLACEMENTS = [
  ["power-thermal-plants", "power-thermal-industries"],
  ["sugar-processing", "suger-refinery-industries"],
  ["textile-dye", "textile-industries"],
  ["chemical-intermediates", "chemicalindustries"],
  ["paper-pulp", "paper-pulp-industries"],
  ["food-beverage", "food-beverage-industries"],
].map(([from, to]) => [
  `${INDUSTRY_PREFIX}${from}`,
  `${INDUSTRY_PREFIX}${to}`,
]);

const INDUSTRY_IMAGES = {
  "chemical-industry-ion-exchange-resin-plant.webp":
    "https://images.unsplash.com/photo-1636747423727-2d39d0aa9796?auto=format&fit=crop&w=1200&q=80",
  "chemical-intermediates-process-water.webp":
    "https://images.unsplash.com/photo-1636747423727-2d39d0aa9796?auto=format&fit=crop&w=1200&q=80",
  "food-beverage-ion-exchange-resin-bottling-line.webp":
    "https://images.unsplash.com/photo-1530037335614-e68828dcf258?auto=format&fit=crop&w=1200&q=80",
  "food-beverage-process-water.webp":
    "https://images.unsplash.com/photo-1530037335614-e68828dcf258?auto=format&fit=crop&w=1200&q=80",
  "paper-pulp-mill-ion-exchange-resin.webp":
    "https://images.unsplash.com/photo-1564038057948-09f845445508?auto=format&fit=crop&w=1200&q=80",
  "paper-pulp-mill-water-treatment.webp":
    "https://images.unsplash.com/photo-1564038057948-09f845445508?auto=format&fit=crop&w=1200&q=80",
  "power-thermal-plant-water-treatment.webp":
    "https://images.unsplash.com/photo-1773517459626-f468797f22cc?auto=format&fit=crop&w=1200&q=80",
  "sugar-processing-ion-exchange.webp":
    "https://images.unsplash.com/photo-1676035970014-1309dbbc3c6c?auto=format&fit=crop&w=1200&q=80",
  "sugar-refinery-ion-exchange-resin.webp":
    "https://images.unsplash.com/photo-1676035970014-1309dbbc3c6c?auto=format&fit=crop&w=1200&q=80",
  "textile-dye-water-treatment.webp":
    "https://images.unsplash.com/photo-1741176505800-caaa3a52631a?auto=format&fit=crop&w=1200&q=80",
  "textile-dye-ion-exchange-resin.webp":
    "https://images.unsplash.com/photo-1741176505800-caaa3a52631a?auto=format&fit=crop&w=1200&q=80",
};

function resolveSchemaValue(value) {
  if (typeof value === "string") {
    let resolved = value.replace(SOURCE_SITE_URL, SITE_URL);

    for (const [from, to] of ROUTE_REPLACEMENTS) {
      resolved = resolved.replaceAll(from, to);
    }

    if (resolved.includes("/images/toyota-chemical-industries-logo-512.png")) {
      return logoUrl;
    }

    const imageName = Object.keys(INDUSTRY_IMAGES).find((name) =>
      resolved.endsWith(`/images/${name}`),
    );
    return imageName ? INDUSTRY_IMAGES[imageName] : resolved;
  }

  if (Array.isArray(value)) return value.map(resolveSchemaValue);
  if (!value || typeof value !== "object") return value;

  const isProduct = value["@type"] === "Product";
  const productOnlyProperties = new Set([
    "brand",
    "category",
    "manufacturer",
  ]);

  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !(isProduct && productOnlyProperties.has(key)))
      .map(([key, child]) => [
        key,
        key === "@type" && isProduct ? "Thing" : resolveSchemaValue(child),
      ]),
  );
}

const schemas = Object.fromEntries(
  Object.entries(sourceSchemas).map(([path, graph]) => [
    path,
    resolveSchemaValue(graph),
  ]),
);

export const industrySchemaByPath = schemas;

const industryImage = {
  url: DEFAULT_OG_IMAGE,
  secureUrl: DEFAULT_OG_IMAGE,
  type: "image/jpeg",
  width: 1200,
  height: 630,
};

const sharedMeta = {
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  language: "en-IN",
  ogSiteName: "Toyota Chemical Industries",
  ogLocale: "en_IN",
  ogImage: industryImage,
  themeColor: "#0A2C4B",
  geo: {
    region: "IN-GJ",
    placename: "Vapi, Gujarat",
    position: "20.3594162;72.9252245",
    icbm: "20.3594162, 72.9252245",
  },
  twitter: {
    card: "summary_large_image",
    image: industryImage.url,
  },
};

const pageMeta = {
  "/industries": {
    title: "Ion Exchange Resins by Industry | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for power, sugar, textile, chemical, paper and food & beverage plants. Made in GIDC Vapi since 1972.",
    ogType: "website",
    ogTitle:
      "Ion Exchange Resins for Every Industry We Serve | Toyota Chemical Industries",
    ogDescription:
      "Power, sugar, textile, chemical, paper and food & beverage — the water problem in each sector and the AGRION resin that solves it. Made in GIDC Vapi.",
    imageAlt: "Industrial ion exchange resins by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle: "Ion Exchange Resins by Industry | Toyota Chemical Industries",
    twitterDescription:
      "Six sectors and the AGRION resin for each water problem.",
    twitterImageAlt: "Industrial ion exchange resins by Toyota Chemical Industries",
  },
  "/industries/chemicalindustries": {
    title: "Chemical Industry Ion Exchange Resin | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for chemical plants: process DM, softening, heavy-metal removal & ZLD. Made in GIDC Vapi since 1972.",
    ogType: "article",
    ogTitle:
      "Ion Exchange Resins for the Chemical Industry | Toyota Chemical Industries",
    ogDescription:
      "Process DM, utility softening, heavy-metal removal, organics and ZLD — the AGRION resin for every chemical-plant water problem. Made in GIDC Vapi.",
    imageAlt:
      "Ion exchange resins for the chemical industry by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle:
      "Ion Exchange Resins for the Chemical Industry | Toyota Chemical Industries",
    twitterDescription:
      "Process DM, softening, heavy-metal removal and ZLD resins for chemical and intermediates plants.",
    twitterImageAlt:
      "Ion exchange resins for the chemical industry by Toyota Chemical Industries",
  },
  "/industries/food-beverage-industries": {
    title: "Food & Beverage Ion Exchange Resin | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for food & beverage: softening, demineralisation, decolourisation & polishing. Made in GIDC Vapi.",
    ogType: "article",
    ogTitle:
      "Ion Exchange Resins for Food & Beverage | Toyota Chemical Industries",
    ogDescription:
      "Softening, demineralisation, sweetener and juice decolourisation, and polishing — the AGRION resin for every food and beverage water problem. Made in GIDC Vapi.",
    imageAlt:
      "Ion exchange resins for food and beverage by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle:
      "Ion Exchange Resins for Food & Beverage | Toyota Chemical Industries",
    twitterDescription:
      "Softening, demineralisation, decolourisation and polishing resins for food and beverage water.",
    twitterImageAlt:
      "Ion exchange resins for food and beverage by Toyota Chemical Industries",
  },
  "/industries/paper-pulp-industries": {
    title: "Paper & Pulp Ion Exchange Resin | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for paper & pulp mills: process softening, boiler feed DM & condensate polishing. Made in GIDC Vapi.",
    ogType: "article",
    ogTitle:
      "Ion Exchange Resins for Paper & Pulp | Toyota Chemical Industries",
    ogDescription:
      "Process softening, boiler feed DM, condensate polishing and organics removal — the AGRION resin for every paper-mill water problem. Made in GIDC Vapi.",
    imageAlt:
      "Ion exchange resins for paper and pulp by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle:
      "Ion Exchange Resins for Paper & Pulp | Toyota Chemical Industries",
    twitterDescription:
      "Softening, boiler feed DM and condensate polishing resins for paper and pulp mills.",
    twitterImageAlt:
      "Ion exchange resins for paper and pulp by Toyota Chemical Industries",
  },
  "/industries/suger-refinery-industries": {
    title: "Sugar Refining Ion Exchange Resin | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resin for sugar refining & processing: liquor decolourisation, softening & DM. Made in GIDC Vapi since 1972.",
    ogType: "article",
    ogTitle:
      "Ion Exchange Resins for Sugar Refining & Processing | Toyota Chemical Industries",
    ogDescription:
      "Liquor decolourisation, boiler and evaporator softening, process DM and organic scavenging — the AGRION resin for every sugar-plant duty. Made in GIDC Vapi.",
    imageAlt:
      "Ion exchange resins for sugar refining by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle:
      "Ion Exchange Resins for Sugar Refining | Toyota Chemical Industries",
    twitterDescription:
      "Decolourisation, softening and DM resins for sugar mills and refineries.",
    twitterImageAlt:
      "Ion exchange resins for sugar refining by Toyota Chemical Industries",
  },
  "/industries/textile-industries": {
    title: "Textile & Dye Ion Exchange Resin | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resin for textile & dye: soft water for dyeing, boiler feed DM & effluent colour removal. Made in GIDC Vapi.",
    ogType: "article",
    ogTitle:
      "Ion Exchange Resins for Textile & Dye | Toyota Chemical Industries",
    ogDescription:
      "Soft water for even dyeing, demineralised boiler feed for heat-setting and colour removal from dyehouse effluent — AGRION resins made in GIDC Vapi.",
    imageAlt:
      "Ion exchange resins for textile and dye by Toyota Chemical Industries, GIDC Vapi",
    twitterTitle:
      "Ion Exchange Resins for Textile & Dye | Toyota Chemical Industries",
    twitterDescription:
      "Softening, boiler feed DM and effluent colour resins for dyehouses and textile mills.",
    twitterImageAlt:
      "Ion exchange resins for textile and dye by Toyota Chemical Industries",
  },
};

export const industrySeoByPath = Object.fromEntries(
  Object.entries(pageMeta).map(([path, metadata]) => [
    path,
    {
      ...sharedMeta,
      ...metadata,
      ogImage: {
        ...industryImage,
        alt: metadata.imageAlt,
      },
      twitter: {
        ...sharedMeta.twitter,
        title: metadata.twitterTitle,
        description: metadata.twitterDescription,
        imageAlt: metadata.twitterImageAlt,
      },
      canonical: `${SITE_URL}${path}`,
      ogUrl: `${SITE_URL}${path}`,
      jsonLd: schemas[path],
    },
  ]),
);

export const industryFaqsByPath = Object.fromEntries(
  Object.entries(industrySeoByPath).map(([path, page]) => {
    const faqPage = page.jsonLd["@graph"].find(
      (node) => node["@type"] === "FAQPage",
    );

    return [
      path,
      faqPage.mainEntity.map((question) => ({
        question: question.name,
        answer: question.acceptedAnswer.text,
      })),
    ];
  }),
);

export const industryFaqPendingApproval = [
  "/industries/power-thermal-industries",
];
