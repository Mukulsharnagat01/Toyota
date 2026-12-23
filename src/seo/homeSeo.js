import { SITE_NAME, THEME_COLOR } from "../config/site";
import {
  HOME_URL,
  OG_IMAGE_URL,
  ORGANIZATION,
  ORGANIZATION_ID,
  ORGANIZATION_LOGO_ID,
  WEBSITE,
  WEBSITE_ID,
} from "./siteSchema";

// Home page SEO, exactly as supplied in the Toyota Chemicals home page SEO kit.
//
// This is the only place the home page's metadata values live. The <SEO>
// component in src/site-pages/Home/Home.jsx consumes this object, and
// seoConfig.js reads its title, description and robots string for the "/"
// route so Next.js server metadata and client-managed tags stay in sync.
//
// The Organization and WebSite nodes come from siteSchema.js, which holds the
// one definition of the company that every page graph in the application shares.

const OG_TITLE =
  "Ion Exchange Resin Manufacturers in India Since 1972 | Toyota Chemical Industries";
const OG_DESCRIPTION =
  "Cation, anion, mixed bed & water softener resins from our ISO 9001 & 14001 certified plant in GIDC Vapi, Gujarat. Ask for a TDS or a quotation.";
const TWITTER_DESCRIPTION =
  "Cation, anion, mixed bed & water softener resins from our ISO-certified plant in GIDC Vapi, Gujarat. Ask for a TDS or a quotation.";

// Questions and answers exactly as they are published in the home page FAQ
// section. The FAQPage graph below mirrors this text, so the structured data
// never claims content the page does not actually show.
export const HOME_FAQS = [
  {
    question: "Who are the leading ion exchange resin manufacturers in India?",
    answer:
      "Toyota Chemical Industries, established in 1972 in GIDC Vapi, Gujarat, is among India\u2019s most established ion exchange resin manufacturers \u2014 producing cation, anion, mixed bed and specialty resins under ISO 9001:2015 and ISO 14001:2015.",
  },
  {
    question: "What types of ion exchange resins does Toyota Chemical manufacture?",
    answer:
      "Strong and weak acid cation resins, Type 1 and Type 2 strong base and weak base anion resins, ready-mixed mixed bed resin, water softener resins and specialty chelating and indicator resins.",
  },
  {
    question: "Where is your ion exchange resin manufacturing facility located?",
    answer:
      "Our polymerisation plant is in GIDC Vapi, Gujarat, with a marketing office in Mumbai. We supply across India and beyond.",
  },
  {
    question: "Are Toyota Chemical Industries ISO certified?",
    answer:
      "Yes \u2014 ISO 9001:2015 (quality) and ISO 14001:2015 (environmental) certified, with a technical data sheet for every grade.",
  },
  {
    question: "How is ion exchange resin priced in India?",
    answer:
      "Pricing depends on the grade, ionic form and quantity. We offer direct-from-manufacturer supply \u2014 share the grade and volume you need and our team will send a quotation.",
  },
  {
    question: "Do you deliver ion exchange resins across India?",
    answer:
      "Yes. From our Vapi factory we supply industrial customers across India, from 25-litre bags to bulk, with reliable lead times and secure packing.",
  },
  {
    question: "Which industries use Toyota Chemical\u2019s ion exchange resins?",
    answer:
      "Power and thermal plants, sugar processing, textile and dye, chemical and intermediates, paper and pulp, and food and beverage, among other water-treatment users.",
  },
];

const WEBPAGE_ID = `${HOME_URL}#webpage`;
const FAQ_ID = `${HOME_URL}#faq`;

// One coherent graph rather than several unrelated blocks: the page is part of
// the site, the site is published by the organisation, and the FAQ section is
// the page's main entity.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    WEBSITE,
    {
      "@type": "WebPage",
      "@id": WEBPAGE_ID,
      url: HOME_URL,
      name: "Ion Exchange Resin Manufacturers in India | Toyota Chemicals",
      description:
        "Leading ion exchange resin manufacturers in India since 1972, manufacturing cation, anion, mixed bed and water softener resins at our ISO-certified Vapi facility. Request technical information and quotations.",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      primaryImageOfPage: { "@id": ORGANIZATION_LOGO_ID },
      inLanguage: "en-IN",
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      url: HOME_URL,
      name: "Frequently Asked Questions About Ion Exchange Resins",
      isPartOf: { "@id": WEBPAGE_ID },
      mainEntity: HOME_FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const homeSeo = {
  title: "Ion Exchange Resin Manufacturers in India | Toyota Chemicals",
  description:
    "Leading ion exchange resin manufacturers in India since 1972 \u2014 cation, anion, mixed bed & softener resins from our ISO-certified Vapi plant. Get TDS & a quote.",
  canonical: HOME_URL,
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  language: "en-IN",
  themeColor: THEME_COLOR,

  ogType: "website",
  ogSiteName: SITE_NAME,
  ogLocale: "en_IN",
  ogUrl: HOME_URL,
  ogTitle: OG_TITLE,
  ogDescription: OG_DESCRIPTION,
  ogImage: {
    url: OG_IMAGE_URL,
    secureUrl: OG_IMAGE_URL,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "Toyota Chemical Industries logo \u2014 ion exchange resin manufacturers in India since 1972, GIDC Vapi, Gujarat",
  },

  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: TWITTER_DESCRIPTION,
    image: OG_IMAGE_URL,
    imageAlt:
      "Toyota Chemical Industries logo \u2014 ion exchange resin manufacturers in India",
  },

  geo: {
    region: "IN-GJ",
    placename: "Vapi, Gujarat",
    position: "20.3594162;72.9252245",
    icbm: "20.3594162, 72.9252245",
  },

  jsonLd: JSON_LD,
};

export default homeSeo;
