import { SITE_NAME, SITE_URL, THEME_COLOR } from "../config/site";
import {
  HOME_URL,
  OG_IMAGE_URL,
  ORGANIZATION_ID,
  WEBSITE,
  WEBSITE_ID,
  organizationWithFoundingLocation,
  withEmployees,
} from "./siteSchema";
import { SITE_ASSETS } from "./siteAssets";

// About Us SEO, exactly as supplied in the Toyota Chemicals About Us SEO kit.
//
// Deliberately separate from productSeo.js: the About page is not part of the
// product family, so its values live here and are read only by
// src/site-pages/About/About.jsx and the "/about" entry in seoConfig.js.
//
// As on the product pages, the Organization, WebSite and Person nodes come from
// the shared site schema so the company is described in exactly one place. Only
// the two things the About kit adds to the organization - where it was founded
// and who its directors are - are layered on here.

const PATH = "/about";

const ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const url = `${SITE_URL}${PATH}`;
const fragment = (id) => `${url}#${id}`;

const MANOJ = {
  id: "manoj-g-oza",
  name: "Manoj G Oza",
  jobTitle: "Managing Director",
  description:
    "Over 50 years of experience in the water treatment industry. Chemical Engineering graduate of UDCT Mumbai.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "UDCT Mumbai (Institute of Chemical Technology)",
  },
  image: SITE_ASSETS.directors.manoj,
  alt: "Manoj G Oza, Managing Director, Toyota Chemical Industries",
};

const KUMAR = {
  id: "kumar-s-oza",
  name: "Kumar S Oza",
  jobTitle: "Joint Managing Director & Technical Director",
  description:
    "Over four decades of research expertise in polymer chemistry; developed the company\u2019s ion exchange resin formulations.",
  knowsAbout: ["Polymer chemistry", "Ion exchange resin formulation"],
  image: SITE_ASSETS.directors.kumar,
  alt: "Kumar S Oza, Joint Managing Director and Technical Director, Toyota Chemical Industries",
};

const PARIKSHEET = {
  id: "pariksheet-m-oza",
  name: "Pariksheet M Oza",
  jobTitle: "Director",
  description:
    "Over 18 years of experience in the chemical industry, focused on procurement strategy, vendor development and operational efficiency.",
  knowsAbout: ["Supply chain", "Procurement", "Operations"],
  image: SITE_ASSETS.directors.pariksheet,
  alt: "Pariksheet M Oza, Director, Toyota Chemical Industries",
};

export const DIRECTORS = [MANOJ, KUMAR, PARIKSHEET];

const personNode = ({
  id,
  name,
  jobTitle,
  description,
  image,
  knowsAbout,
  alumniOf,
}) => ({
  "@type": "Person",
  "@id": fragment(id),
  name,
  jobTitle,
  description,
  ...(alumniOf ? { alumniOf } : {}),
  ...(knowsAbout ? { knowsAbout } : {}),
  image,
  worksFor: { "@id": ORGANIZATION_ID },
});

const ABOUT_FAQS = [
  {
    question:
      "How long has Toyota Chemical Industries been manufacturing ion exchange resins?",
    answer:
      "Toyota Chemical Industries has manufactured ion exchange resins in India since 1972 \u2014 more than five decades.",
  },
  {
    question:
      "What types of ion exchange resins does Toyota Chemical Industries manufacture?",
    answer:
      "A complete range \u2014 cation exchange resins, anion exchange resins, mixed bed resins, DM plant resins and water softener resins.",
  },
  {
    question: "Where is Toyota Chemical Industries located?",
    answer:
      "Our manufacturing facility is in GIDC Vapi, Gujarat, with a marketing office in Mumbai. We serve industries across India and beyond.",
  },
  {
    question: "Is Toyota Chemical Industries an ISO certified manufacturer?",
    answer:
      "Yes. Toyota Chemical Industries is certified to ISO 9001:2015 for quality management and ISO 14001:2015 for environmental management.",
  },
  {
    question: "Which industries does Toyota Chemical Industries serve?",
    answer:
      "Power and thermal plants, sugar processing, textile and dye, chemical and intermediates, paper and pulp, and food and beverage, among other industrial water-treatment users.",
  },
];

const aboutSeo = {
  path: PATH,
  title: "About Toyota Chemical Industries | Ion Exchange Resin Since 1972",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 ion exchange resin manufacturer since 1972 at GIDC Vapi, Gujarat. Our story, directors, milestones & ISO quality systems.",
  canonical: url,
  robots: ROBOTS,
  language: "en-IN",
  themeColor: THEME_COLOR,

  ogType: "website",
  ogSiteName: SITE_NAME,
  ogLocale: "en_IN",
  ogUrl: url,
  ogTitle:
    "About Toyota Chemical Industries | Ion Exchange Resin Manufacturer Since 1972",
  ogDescription:
    "Five decades of ion exchange resin manufacturing at GIDC Vapi, Gujarat \u2014 our story, milestones, board of directors and ISO 9001 & 14001 quality systems.",
  ogImage: {
    url: OG_IMAGE_URL,
    secureUrl: OG_IMAGE_URL,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: "Toyota Chemical Industries \u2014 ion exchange resin manufacturer since 1972, GIDC Vapi, Gujarat",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "About Toyota Chemical Industries | Ion Exchange Resin Manufacturer Since 1972",
    description:
      "Five decades of ion exchange resin manufacturing at GIDC Vapi, Gujarat \u2014 our story, milestones, directors and ISO quality systems.",
    image: OG_IMAGE_URL,
    imageAlt:
      "Toyota Chemical Industries \u2014 ion exchange resin manufacturer since 1972",
  },

  geo: {
    region: "IN-GJ",
    placename: "Vapi, Gujarat",
    position: "20.3594162;72.9252245",
    icbm: "20.3594162, 72.9252245",
  },

  keywords: {
    focus: "ion exchange resin manufacturer since 1972",
    secondary: [
      "Toyota Chemical Industries Vapi",
      "ion exchange resin manufacturer in Gujarat",
      "ion exchange resin company India",
      "resin manufacturer GIDC Vapi",
    ],
    lsi: [
      "cation exchange resin",
      "anion exchange resin",
      "mixed bed resin",
      "water softener resin",
      "DM plant resin",
      "polymer chemistry",
      "resin synthesis",
      "bead size",
      "exchange capacity",
      "sieve analysis",
      "technical data sheet (TDS)",
      "batch-to-batch consistency",
      "ISO 9001:2015",
      "ISO 14001:2015",
      "Vapi",
      "Gujarat",
    ],
  },

  breadcrumb: [
    ["Home", HOME_URL],
    ["About Us", url],
  ],

  headings: {
    h1: "About Toyota Chemical Industries \u2014 Ion Exchange Resin Manufacturer Since 1972",
    h2: [
      "Our Vision & Mission",
      "Our Journey Since 1972: Milestones of Excellence",
      "Leadership: Board of Directors",
      "Our Values: What Drives Us",
      "Manufactured to Specification, Supplied Direct from Vapi",
      "FAQ: About Toyota Chemical Industries",
      "Not Sure Which Grade You Need?",
    ],
    h3: [
      "Our Vision",
      "Our Mission",
      "1972 Foundation",
      "1995 Expansion",
      "2024 ISO Certification",
      "2024 Facility Modernization",
      "Manoj G Oza",
      "Kumar S Oza",
      "Pariksheet M Oza",
      "Quality First",
      "Customer Focus",
      "Innovation",
      "Since 1972 \u00b7 ISO 9001 & 14001 \u00b7 25 L to Bulk \u00b7 TDS with Every Grade",
      ...ABOUT_FAQS.map((faq) => faq.question),
    ],
  },

  intro:
    "For over five decades, Toyota Chemical Industries has been an ion exchange resin manufacturer since 1972, producing cation, anion, mixed bed and water softener resins at our own plant in GIDC Vapi, Gujarat, for industries across India and beyond.",

  qualityLine:
    "Since 1972 \u00b7 ISO 9001 & 14001 \u00b7 25 L to Bulk \u00b7 TDS with Every Grade",

  directors: DIRECTORS,
  faqs: ABOUT_FAQS,

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 ion exchange resin manufacturer since 1972",
    },
    { file: "icon-vision.svg, icon-mission.svg", alt: "", decorative: true },
    {
      file: "iso-9001-14001-certified.svg",
      alt: "ISO 9001:2015 and ISO 14001:2015 certified",
    },
    {
      file: "toyota-chemical-industries-logo-white.png",
      alt: "Toyota Chemical Industries logo",
    },
  ],

  links: [
    // The kit's stats strip links. /resources/tds-downloads and
    // /ion-exchange-resin-manufacturer-vapi are not routes in this application;
    // see the SEO report for the substitutions used.
    { label: '"13 Grades" stat', href: "/products", anchor: "13 resin grades" },
    {
      label: "ISO card",
      href: "/quality-compliance",
      anchor: "ISO 9001 & 14001 certifications",
    },
    {
      label: "TDS card",
      href: "/resources",
      kitHref: "/resources/tds-downloads",
      anchor: "Download technical data sheets",
    },
    {
      label: "GIDC Vapi stat",
      href: "/manufacturers-in-india",
      kitHref: "/ion-exchange-resin-manufacturer-vapi",
      anchor: "our GIDC Vapi plant",
    },
  ],
  cta: { href: "/contact", anchor: "Send an Enquiry" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  schemaTypes: [
    "AboutPage",
    "BreadcrumbList",
    "WebSite",
    "Organization",
    "Person",
    "FAQPage",
  ],

  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": fragment("webpage"),
        url,
        name: "About Toyota Chemical Industries | Ion Exchange Resin Since 1972",
        description:
          "Toyota Chemical Industries Pvt. Ltd. \u2014 ion exchange resin manufacturer since 1972 at GIDC Vapi, Gujarat. Our story, directors, milestones & ISO quality systems.",
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": ORGANIZATION_ID },
        breadcrumb: { "@id": fragment("breadcrumb") },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": fragment("breadcrumb"),
        itemListElement: [
          { "@type": "ListItem", "position": 1, name: "Home", item: HOME_URL,
          },
          {
            "@type": "ListItem",
            "position": 2,
            name: "About Us",
            item: url,
          },
        ],
      },
      WEBSITE,
      withEmployees(
        organizationWithFoundingLocation(),
        DIRECTORS.map((director) => fragment(director.id)),
      ),
      ...DIRECTORS.map(personNode),
      {
        "@type": "FAQPage",
        "@id": fragment("faq"),
        isPartOf: { "@id": fragment("webpage") },
        mainEntity: ABOUT_FAQS.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  },
};

export default aboutSeo;
