import { DEFAULT_OG_IMAGE, SITE_URL } from "../../config/site";
import sourceSchema from "./schema.json";
import { SITE_ASSETS } from "../siteAssets";

const SOURCE_SITE_URL = "https://www.toyotachemicals.co.in";
const LOGO_SOURCE =
  `${SOURCE_SITE_URL}/images/toyota-chemical-industries-logo-512.png`;
const logoUrl = SITE_ASSETS.logo;
const contactImageUrl =
  `${SOURCE_SITE_URL}/images/contact-toyota-chemical-industries-vapi-og.jpg`;

function resolveSchema(value) {
  if (typeof value === "string") {
    return value
      .replace(LOGO_SOURCE, logoUrl)
      .replace(contactImageUrl, DEFAULT_OG_IMAGE)
      .replace(SOURCE_SITE_URL, SITE_URL);
  }

  if (Array.isArray(value)) return value.map(resolveSchema);
  if (!value || typeof value !== "object") return value;

  const resolved = Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, resolveSchema(child)]),
  );

  if (
    resolved["@type"] === "ImageObject" &&
    resolved["@id"] === `${SITE_URL}/#logo`
  ) {
    resolved.width = 2508;
    resolved.height = 834;
  }

  return resolved;
}

const imageAlt = "Toyota Chemical Industries, GIDC Vapi — contact details";
const image = {
  url: DEFAULT_OG_IMAGE,
  width: 1200,
  height: 630,
  alt: imageAlt,
};

export const contactSeo = {
  title: "Contact Toyota Chemical Industries | Resin Manufacturer Vapi",
  description:
    "Contact Toyota Chemical Industries Pvt. Ltd., ion exchange resin manufacturer in GIDC Vapi. Call +91 90167 11708 or WhatsApp for a same-working-day reply.",
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  canonical: `${SITE_URL}/contact`,
  ogUrl: `${SITE_URL}/contact`,
  ogType: "website",
  ogSiteName: "Toyota Chemical Industries",
  ogLocale: "en_IN",
  ogTitle:
    "Contact Toyota Chemical Industries — Ion Exchange Resin Manufacturer, GIDC Vapi",
  ogDescription:
    "Send your current grade or TDS — we reply the same working day by email or WhatsApp. Factory at GIDC Vapi, office in Mumbai.",
  ogImage: image,
  twitter: {
    card: "summary_large_image",
    title: "Contact Toyota Chemical Industries — GIDC Vapi",
    description:
      "Ion exchange resin manufacturer since 1972. Same-working-day reply.",
    image: image.url,
    imageAlt,
  },
  language: "en-IN",
  themeColor: "#0A2C4B",
  formatDetection: "telephone=yes",
  geo: {
    region: "IN-GJ",
    placename: "Vapi, Gujarat",
    position: "20.3594162;72.9252245",
    icbm: "20.3594162, 72.9252245",
  },
  jsonLd: resolveSchema(sourceSchema),
};

const contactFaqPage = contactSeo.jsonLd["@graph"].find(
  (node) => node["@type"] === "FAQPage",
);

export const contactFaqs = contactFaqPage.mainEntity.map((question) => ({
  question: question.name,
  answer: question.acceptedAnswer.text,
}));
