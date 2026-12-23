import { SITE_NAME, SITE_URL, THEME_COLOR } from "../config/site";
import { PRODUCT_PATH, TDS_HUB_PATH } from "../config/routes";
import { tdsHref } from "../config/tdsDownloads";
import {
  BRAND,
  OG_IMAGE_URL,
  ORGANIZATION,
  ORGANIZATION_ID,
  WEBSITE,
  WEBSITE_ID,
  organizationWithBrand,
} from "./siteSchema";
import { SITE_ASSETS } from "./siteAssets";

// All product-page SEO, from the six product SEO kits, in one file.
//
// The products hub and the five category pages are one family of pages, so they
// share a single source: nothing in this file is written out in a page
// component, and a page never restates its own title, canonical, schema or FAQ
// text. Each entry also carries the kit's non-head requirements - the exact H1
// and H2/H3 hierarchy, the intro copy, the card and related-item link targets,
// the grade anchor IDs, the comparison-table columns and rows, and the image alt
// text - so the visible page and its structured data are always built from the
// same values and cannot drift apart.
//
// The Organization, WebSite and Brand nodes come from siteSchema.js, which holds
// the one definition of the company that every page graph in the application
// shares.

const ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

export const PRODUCT_HUB_PATH = "/products";

const pageUrl = (path) => `${SITE_URL}${path}`;
const fragment = (path, id) => `${SITE_URL}${path}#${id}`;

// Every product page uses the same og-image.collection, so only the alt text
// differs per kit.
const ogImage = (alt) => ({
  url: OG_IMAGE_URL,
  secureUrl: OG_IMAGE_URL,
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt,
});

const GEO = {
  region: "IN-GJ",
  placename: "Vapi, Gujarat",
  position: "20.3594162;72.9252245",
  icbm: "20.3594162, 72.9252245",
};

// ---------------------------------------------------------------- builders ---

// The page node itself. `type` and the mainEntity fragment are the two things
// the kits vary between pages: the hub and four category pages are a
// CollectionPage, the mixed bed page is a WebPage, and each names a different
// mainEntity.
const pageNode = ({ path, type, name, description, mainEntity, image }) => ({
  "@type": type,
  "@id": fragment(path, "webpage"),
  url: pageUrl(path),
  name,
  description,
  inLanguage: "en-IN",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
  breadcrumb: { "@id": fragment(path, "breadcrumb") },
  ...(mainEntity ? { mainEntity: { "@id": fragment(path, mainEntity) } } : {}),
  ...(image
    ? { primaryImageOfPage: { "@type": "ImageObject", url: image } }
    : {}),
});

const breadcrumbList = (path, trail) => ({
  "@type": "BreadcrumbList",
  "@id": fragment(path, "breadcrumb"),
  itemListElement: trail.map(([name, url], index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: url,
  })),
});

// The FAQPage is generated from the same `faqs` array the page renders, so the
// JSON-LD text and the visible answers are the same string by construction.
const faqPage = (path, faqs) => ({
  "@type": "FAQPage",
  "@id": fragment(path, "faq"),
  isPartOf: { "@id": fragment(path, "webpage") },
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

// A grade's Thing node describes it without claiming Google Product rich-result
// eligibility, which requires offer, review, or aggregate-rating data.
const gradeProduct = (path, grade) => ({
  "@type": "Thing",
  "@id": fragment(path, grade.id),
  name: grade.name,
  url: fragment(path, grade.id),
  description: grade.description,
  image: grade.image,
  ...(grade.sameAs ? { sameAs: grade.sameAs } : {}),
});

const gradeItemList = ({ path, id, name, grades }) => ({
  "@type": "ItemList",
  "@id": fragment(path, id),
  name,
  numberOfItems: grades.length,
  itemListElement: grades.map((grade, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: gradeProduct(path, grade),
  })),
});

const graph = (nodes) => ({ "@context": "https://schema.org", "@graph": nodes });

// An entry is the head metadata <SEO> consumes, plus the kit's page-level
// requirements. <SEO> ignores everything it does not know about, so a page can
// simply render <SEO {...productSeo.cation} />.
const page = (config) => ({
  robots: ROBOTS,
  language: "en-IN",
  themeColor: THEME_COLOR,
  ogType: "website",
  ogSiteName: SITE_NAME,
  ogLocale: "en_IN",
  geo: GEO,
  ...config,
  canonical: pageUrl(config.path),
  ogUrl: pageUrl(config.path),
});

// ------------------------------------------------------------- components ---

// The two grades the mixed bed page links to as its components. They are the
// same AGRION C-100 H and A-400 MB products the cation and anion pages publish,
// so the @id is their canonical anchors rather than a copy of the data.
const MIXED_BED_COMPONENT_GRADES = {
  cation: {
    name: "AGRION C-100 H",
    path: PRODUCT_PATH.cation,
    anchor: "c-100-h",
    description:
      "Strong acid cation \u00b7 H\u207a form \u2014 removes cations such as calcium, magnesium and sodium. Cation component of MB-1151.",
  },
  anion: {
    name: "AGRION A-400 MB",
    path: PRODUCT_PATH.anion,
    anchor: "a-400-mb",
    description:
      "Type 1 strong base anion \u00b7 OH\u207b form \u2014 removes anions and silica. Anion component of MB-1151.",
  },
};

const componentProduct = ({ name, path, anchor, description }) => ({
  "@type": "Thing",
  "@id": fragment(path, anchor),
  name,
  url: fragment(path, anchor),
  description,
});

// --------------------------------------------------------------- the pages ---

// The hub's category card titles and the four quality-strip titles. Both are H3
// on the page, so they are declared once and reused by the card data and the
// heading specification.
const HUB_CATEGORY_TITLES = [
  "Cation Exchange Resins",
  "Anion Exchange Resins",
  "Mixed Bed Resins",
  "Water Softener Resins",
  "Specialty Resins",
];

const HUB_QUALITY_TITLES = [
  "Since 1972",
  "ISO 9001 & 14001",
  "25 L to Bulk",
  "TDS with Every Grade",
];

const hub = page({
  path: PRODUCT_HUB_PATH,
  title: "Ion Exchange Resin Products | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 ion exchange resin products: cation, anion, mixed bed, water softener & specialty resins. 13 grades, TDS with each grade.",
  ogTitle:
    "Ion Exchange Resin Products \u2014 Cation, Anion, Mixed Bed & Softener | Toyota Chemical Industries",
  ogDescription:
    "13 production grades across 5 resin families, made at our GIDC Vapi plant. MOQ 25 L to bulk, with a technical data sheet for every grade.",
  ogImage: ogImage(
    "Ion exchange resin beads by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "Ion Exchange Resin Products | Toyota Chemical Industries",
    description:
      "Cation, anion, mixed bed, water softener and specialty resins \u2014 13 grades made at GIDC Vapi, TDS with each grade.",
    image: OG_IMAGE_URL,
    imageAlt: "Ion exchange resin beads by Toyota Chemical Industries",
  },

  keywords: {
    focus: "ion exchange resin products",
    secondary: [
      "types of ion exchange resin",
      "cation anion mixed bed resin manufacturer",
      "ion exchange resin manufacturer India",
      "water softener resin",
      "specialty ion exchange resin",
    ],
    lsi: [
      "strong acid cation (SAC)",
      "weak acid cation (WAC)",
      "strong base anion (SBA)",
      "weak base anion (WBA)",
      "Type 1",
      "Type 2",
      "gel",
      "macroporous",
      "Na form",
      "H form",
      "demineralisation",
      "dealkalisation",
      "condensate polishing",
      "ultrapure water",
      "chelating resin",
      "indicator resin",
      "bead size",
      "total exchange capacity",
      "sieve analysis",
      "technical data sheet (TDS)",
      "MOQ 25 L",
      "AGRION",
      "GIDC Vapi",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
  ],

  headings: {
    h1: "Ion Exchange Resin Products \u2014 Cation, Anion, Mixed Bed, Softener & Specialty",
    h2: [
      "Types of Ion Exchange Resin We Manufacture",
      "Manufactured to Specification, Supplied Direct from Vapi",
      "Ion Exchange Resin Products \u2014 FAQs",
      "Not Sure Which Grade You Need?",
    ],
    h3: [...HUB_CATEGORY_TITLES, ...HUB_QUALITY_TITLES],
  },

  intro:
    "Toyota Chemical Industries manufactures a complete range of ion exchange resin products for water treatment and industrial process applications \u2014 cation, anion, mixed bed, water softener and specialty grades, made at our own GIDC Vapi plant and each supplied with its technical data sheet.",

  // The stat strip and the H3 line under the quality H2 are styled text in the
  // kit, not headings, so they are only listed here as content.
  statStrip: [
    "13 Production Grades",
    "MOQ 25 L to Bulk",
    "ISO 9001 & 14001",
    "GIDC Vapi Own Plant",
  ],
  qualityLine:
    "Since 1972 \u00b7 ISO 9001 & 14001 \u00b7 25 L to Bulk \u00b7 TDS with Every Grade",
  qualityTitles: HUB_QUALITY_TITLES,
  categoriesLine: "5 resin families \u00b7 13 production grades",

  cards: [
    {
      key: "cation",
      href: PRODUCT_PATH.cation,
      linkText: "View cation exchange resins",
      title: "Cation Exchange Resins",
      description:
        "Strong and weak acid cation resins for softening, DM-plant cation duty, dealkalisation and macroporous heavy-metal / ZLD service.",
      image: SITE_ASSETS.products.cation,
      alt: "Amber cation exchange resin beads \u2014 strong and weak acid cation resin by Toyota Chemical Industries",
    },
    {
      key: "anion",
      href: PRODUCT_PATH.anion,
      linkText: "View anion exchange resins",
      title: "Anion Exchange Resins",
      description:
        "Strong and weak base anion resins, Type 1 and Type 2, for demineralisation, mixed-bed use and organic removal.",
      image: SITE_ASSETS.products.anion,
      alt: "Pale yellow anion exchange resin beads \u2014 strong and weak base anion resin",
    },
    {
      key: "mixedBed",
      href: PRODUCT_PATH.mixedBed,
      linkText: "View mixed bed resins",
      title: "Mixed Bed Resins",
      description:
        "Cation\u2013anion mixed bed resins for polishing to ultrapure water and condensate polishing duty.",
      image: SITE_ASSETS.products.mixedBed,
      alt: "Mixed bed resin of dark cation and light anion beads for ultrapure water polishing",
    },
    {
      key: "waterSoftener",
      href: PRODUCT_PATH.waterSoftener,
      linkText: "View water softener resins",
      title: "Water Softener Resins",
      description:
        "Sodium-form strong acid cation resins for hardness removal and boiler-feed protection in softening plants.",
      image: SITE_ASSETS.products.waterSoftener,
      alt: "Water softener resin beads \u2014 sodium-form strong acid cation resin for hardness removal",
    },
    {
      key: "specialty",
      href: PRODUCT_PATH.specialty,
      linkText: "View specialty resins",
      title: "Specialty Resins",
      description:
        "Chelating, indicator and application-specific grades for metal recovery and specialised process duties.",
      image: SITE_ASSETS.products.specialty,
      alt: "Specialty ion exchange resins \u2014 chelating and indicator resin beads in four colours",
    },
  ],

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 ion exchange resin products",
    },
    {
      file: "iso-9001-14001-certified.svg",
      alt: "ISO 9001:2015 and ISO 14001:2015 certified",
    },
    {
      file: "toyota-chemical-industries-logo-white.png",
      alt: "Toyota Chemical Industries logo",
    },
    { file: "icon-*.svg", alt: "", decorative: true },
  ],

  links: [
    {
      label: "Request a grade / TDS",
      href: TDS_HUB_PATH,
      kitHref: "/resources/tds-downloads",
    },
    {
      label: "ISO card",
      href: "/quality-compliance",
      anchor: "ISO 9001 & 14001",
    },
    {
      label: "GIDC Vapi Own Plant",
      href: "/about",
      anchor: "GIDC Vapi own plant",
    },
    { label: "CTA", href: "/contact", anchor: "Send an enquiry" },
    { label: "Phone", href: "tel:+919016711708" },
    { label: "WhatsApp", href: "https://wa.me/919016711708" },
  ],

  faqs: [
    {
      question: "Which ion exchange resins do you manufacture?",
      answer:
        "Cation, anion, mixed bed, water softener and specialty grades \u2014 covering softening, demineralisation, dealkalisation, mixed-bed polishing and specialised process duties.",
    },
    {
      question: "Do you provide a technical data sheet for each grade?",
      answer:
        "Yes, every single batch is dispatched with comprehensive Certificate of Analysis and full TDS stating bead size distribution, total capacity, moisture retention and sieve analysis.",
    },
    {
      question: "What is the minimum order quantity?",
      answer:
        "Minimum order quantity is 25 Litres, with dispatch scaling directly to multi-ton plant charges across Gujarat and pan-India.",
    },
    {
      question: "Can you match the grade I currently run?",
      answer:
        "Yes. Send us your feedwater analysis, current resin specifications, and vessel volume, and our application chemists will confirm the exact matching Toyota AGRION equivalent.",
    },
    {
      question: "Are you a manufacturer or a trader?",
      answer:
        "We are direct manufacturers with our own dedicated polymerization and functionalization synthesis facility in GIDC Vapi, Gujarat since 1972 \u2014 no repacking, no middle-layer.",
    },
  ],

  schemaTypes: [
    "CollectionPage",
    "BreadcrumbList",
    "ItemList",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

const CATION_GRADES = [
  {
    id: "c-60",
    name: "AGRION C-60",
    description:
      "Standard softening-grade gel strong acid cation resin, for use in the sodium form in water softening plants.",
    category: "Cation exchange resin",
    meta: "Strong Acid Cation \u00b7 Softener Grade \u00b7 Sodium Form",
    resinType: "Strong acid cation (SAC), gel",
    form: "Na\u207a",
    capacity: "1.7 meq/ml",
    duty: "Standard water softening",
    tdsLabel: "Download C-60 TDS (PDF)",
  },
  {
    id: "c-80",
    name: "AGRION C-80",
    description:
      "Softening-grade gel resin with a tighter, more crosslinked bead than C-60 \u2014 for heavier-duty softening and harder water.",
    category: "Cation exchange resin",
    meta: "Strong Acid Cation \u00b7 High-Crosslink Softener \u00b7 Sodium Form",
    badge: "PRIORITY GRADE",
    resinType: "Strong acid cation (SAC), gel, high crosslink",
    form: "Na\u207a",
    capacity: "1.8 meq/ml",
    duty: "Heavier-duty softening, harder water",
    tdsLabel: "Download C-80 TDS (PDF)",
  },
  {
    id: "c-100-h",
    name: "AGRION C-100 H",
    description:
      "Gel strong acid cation resin in hydrogen form, for the cation stage of DM plants and other processes, in multibed and mixed bed exchangers.",
    category: "Cation exchange resin",
    meta: "Strong Acid Cation \u00b7 DM Plant Grade \u00b7 Hydrogen Form",
    badge: "PRIORITY GRADE",
    resinType: "Strong acid cation (SAC), gel",
    form: "H\u207a",
    capacity: "1.8 meq/ml",
    duty: "DM plant cation stage",
    tdsLabel: "Download C-100 H TDS (PDF)",
  },
  {
    id: "wc-50",
    name: "AGRION WC-50",
    description:
      "Weak acid cation resin with carboxylic acid groups. Removes hardness linked to alkalinity; used ahead of C-100 in a two-stage deionisation train for higher regeneration efficiency.",
    category: "Cation exchange resin",
    meta: "Weak Acid Cation \u00b7 Dealkalisation Grade \u00b7 Hydrogen Form",
    resinType: "Weak acid cation (WAC), carboxylic",
    form: "H\u207a",
    capacity: "3.9 meq/ml",
    duty: "Dealkalisation \u2014 first stage ahead of C-100",
    tdsLabel: null,
  },
  {
    id: "c-100-mp",
    name: "AGRION C-100 MP",
    description:
      "Macroporous strong acid cation resin for heavy-metal removal, condensate polishing and ZLD \u2014 engineered for resistance to osmotic shock and efficient regeneration.",
    category: "Cation exchange resin",
    meta: "Macroporous Strong Acid Cation \u00b7 Heavy Metal / ZLD \u00b7 Hydrogen Form",
    resinType: "Strong acid cation (SAC), macroporous",
    form: "H\u207a",
    capacity: "1.85 meq/ml",
    duty: "Heavy metal removal, condensate polishing, ZLD",
    tdsLabel: "Download C-100 MP TDS (PDF)",
  },
  {
    id: "c-100-na",
    name: "AGRION C-100 Na",
    description:
      "Gel strong acid cation resin in sodium form, with the highest total exchange capacity in the range, for water treatment and process duty in multibed and mixed bed exchangers.",
    category: "Cation exchange resin",
    meta: "Strong Acid Cation \u00b7 High-Capacity \u00b7 Sodium Form",
    resinType: "Strong acid cation (SAC), gel",
    form: "Na\u207a",
    capacity: "2.0 meq/ml",
    duty: "High-capacity sodium-cycle duty",
    tdsLabel: "Download C-100 Na TDS (PDF)",
  },
].map((grade) => ({
  ...grade,
  // The download path comes from the one registry of published datasheets, so a
  // grade can never point at a file the server does not serve.
  tds: tdsHref(grade.id),
  shortName: grade.name.replace("AGRION ", ""),
  image: SITE_ASSETS.products.cation,
  properties: [
    { "@type": "PropertyValue", name: "Resin type", value: grade.resinType },
    { "@type": "PropertyValue", name: "Ionic form", value: grade.form },
    {
      "@type": "PropertyValue",
      name: "Total exchange capacity",
      value: parseFloat(grade.capacity),
      unitText: "meq/ml",
    },
    { "@type": "PropertyValue", name: "Typical duty", value: grade.duty },
  ],
}));

const cation = page({
  path: PRODUCT_PATH.cation,
  title: "Cation Exchange Resins | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 cation exchange resin manufacturer since 1972. Six AGRION SAC & WAC grades, Na and H form, 1.7\u20133.9 meq/ml, TDS with each.",
  ogTitle:
    "AGRION Cation Exchange Resins \u2014 SAC & WAC | Toyota Chemical Industries",
  ogDescription:
    "Six AGRION cation grades for softening, DM plant, dealkalisation and ZLD \u2014 Na and H form, 1.7\u20133.9 meq/ml, made at GIDC Vapi with a TDS for every grade.",
  ogImage: ogImage(
    "AGRION cation exchange resins by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "AGRION Cation Exchange Resins | Toyota Chemical Industries",
    description:
      "Six SAC and WAC grades \u2014 softening, DM plant, dealkalisation and ZLD \u2014 with a TDS for every grade.",
    image: OG_IMAGE_URL,
    imageAlt: "AGRION cation exchange resins by Toyota Chemical Industries",
  },

  keywords: {
    focus: "cation exchange resin",
    secondary: [
      "cation exchange resin manufacturer in India",
      "strong acid cation resin",
      "SAC resin manufacturer India",
      "weak acid cation resin",
      "cation resin for DM plant",
      "cation resin for water softener",
    ],
    lsi: [
      "SAC",
      "WAC",
      "sodium form (Na)",
      "hydrogen form (H)",
      "gel",
      "macroporous",
      "high crosslink",
      "carboxylic acid",
      "total exchange capacity",
      "meq/ml",
      "bead size",
      "particle size 0.3\u20131.2 mm",
      "sieve analysis",
      "uniformity coefficient",
      "regeneration efficiency",
      "osmotic shock",
      "softening",
      "demineralisation",
      "dealkalisation",
      "condensate polishing",
      "ZLD",
      "heavy-metal removal",
      "AGRION",
      "TDS",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
    ["Cation Exchange Resins", pageUrl(PRODUCT_PATH.cation)],
  ],

  headings: {
    h1: "Cation Exchange Resin Manufacturer in India \u2014 AGRION Strong & Weak Acid Cation Resins",
    h2: [
      "Match a Cation Exchange Resin to Your Duty",
      "What Is a Cation Exchange Resin?",
      "AGRION Cation Exchange Resin Grades",
      "Why Cation Exchange Resins Are Valued",
      "Cation Exchange Resins from Toyota Chemical Industries, GIDC Vapi",
      "Which Cation Exchange Resin for Your Plant?",
      "Why Choose Toyota Chemical Industries for Cation Exchange Resins",
      "Cation Exchange Resin FAQs",
      "Confirm the Right Cation Grade for Your Plant",
    ],
    h3: [
      "Strong Acid and Weak Acid Cation Exchange Resins",
      "AGRION C-60",
      "AGRION C-80",
      "AGRION C-100 H",
      "AGRION WC-50",
      "AGRION C-100 MP",
      "AGRION C-100 Na",
    ],
  },

  intro:
    "Toyota Chemical Industries has manufactured cation exchange resin in India since 1972. Strong and weak acid cation resins \u2014 in sodium and hydrogen form \u2014 for softening, DM plant, dealkalisation and heavy-metal / ZLD duty. Six AGRION grades, made at our GIDC Vapi plant, each with its technical data sheet.",

  sidebarHeadings: [
    "Cation Resin Specs",
    "Related Products",
    "Related Applications",
    "Why Toyota",
  ],

  // The H3 that the kit requires on the FAQ H2 is each FAQ question.
  gradeHeadingPrefix: "AGRION",

  grades: CATION_GRADES,

  table: {
    caption: "Which Cation Exchange Resin for Your Plant?",
    columns: ["Grade", "Ionic form", "Total exchange capacity", "Typical duty"],
    rows: CATION_GRADES.map((grade) => [
      grade.name,
      grade.form,
      grade.capacity,
      grade.duty,
    ]),
  },

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 cation exchange resin manufacturer",
    },
    {
      file: "cation-exchange-resin-beads.webp",
      alt: "Amber AGRION cation exchange resin beads by Toyota Chemical Industries, GIDC Vapi",
      role: "hero",
      loading: "eager",
      fetchpriority: "high",
    },
    {
      file: "anion-exchange-resin-thumb.webp",
      alt: "Anion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "mixed-bed-resin-thumb.webp",
      alt: "Mixed bed resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softener-resin-thumb.webp",
      alt: "Water softener resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "specialty-resins-thumb.webp",
      alt: "Specialty ion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "dm-plant-demineralisation-thumb.webp",
      alt: "DM plant demineralisation vessels",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softening-thumb.webp",
      alt: "Industrial water softening",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "dealkalisation-thumb.webp",
      alt: "Dealkalisation unit with weak acid cation resin",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    { file: "icon-*.svg", alt: "", decorative: true },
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
    { label: "Breadcrumb", href: PRODUCT_HUB_PATH, anchor: "Products" },
    {
      label: "FAQ 2",
      href: PRODUCT_PATH.waterSoftener,
      anchor: "water softener resins",
    },
  ],
  relatedProducts: [
    PRODUCT_PATH.anion,
    PRODUCT_PATH.mixedBed,
    PRODUCT_PATH.waterSoftener,
    PRODUCT_PATH.specialty,
  ],
  relatedApplications: [
    { href: "/applications/dm-plant-resin", anchor: "DM plant resin" },
    { href: "/applications/water-softener-resin", anchor: "water softening" },
    {
      href: "/applications/dealkalisation-resin",
      anchor: "dealkalisation",
    },
  ],
  isoLink: { href: "/quality-compliance", anchor: "ISO 9001 & 14001" },
  madeInChip: { href: "/about", text: "Made in GIDC Vapi" },
  cta: { href: "/contact", anchor: "Send an enquiry" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  faqs: [
    {
      question: "Can AGRION cation resins replace the resin I currently run?",
      answer:
        "In most cases, yes. Match on ionic form (sodium or hydrogen), total exchange capacity and bead size, and an AGRION grade will drop into the same duty. Send us the grade and operating conditions you run today \u2014 or your current TDS \u2014 and we\u2019ll confirm the equivalent grade before you order.",
    },
    {
      question: "Which AGRION grade should I use for water softening?",
      answer:
        "AGRION C-60 for standard softening and AGRION C-80 for harder water or heavier duty \u2014 both sodium-form gel strong acid cation resins. For the softening range, see also our water softener resins.",
    },
    {
      question: "Which AGRION grade is used for the DM plant cation stage?",
      answer:
        "AGRION C-100 H (hydrogen form) is the cation stage of a demineralisation plant. For two-stage DI, AGRION WC-50 (weak acid cation) sits ahead of it to remove alkalinity-linked hardness and improve regeneration efficiency.",
    },
    {
      question: "What bead size and exchange capacity do AGRION cation resins have?",
      answer:
        "Particle size is 0.3\u20131.2 mm across the range, with total exchange capacity from 1.7 meq/ml (C-60) up to 3.9 meq/ml (WC-50). Each grade\u2019s figures are on its card and in the comparison table.",
    },
    {
      question: "Where do I find the full specification and sieve analysis?",
      answer:
        "Download the TDS on any grade card. It carries the full physical and chemical specification, including wet screen (sieve) grading, uniformity coefficient, bulk density and volume change.",
    },
    {
      question: "Do you supply AGRION cation resins in both sodium and hydrogen form?",
      answer:
        "Yes. Softening grades are supplied in sodium form; DM, dealkalisation and macroporous grades in hydrogen form. Tell us the duty and we\u2019ll confirm the form and the grade.",
    },
  ],

  schemaTypes: [
    "CollectionPage",
    "BreadcrumbList",
    "ItemList",
    "Thing",
    "Brand",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

const ANION_GRADES = [
  {
    id: "a-400",
    name: "AGRION A-400",
    description:
      "Type 1 gel strong base anion resin for the anion stage of demineralisation plants \u2014 high silica and CO\u2082 removal with strong chemical stability. Total exchange capacity 1.2 eq/l minimum; supplied in the chloride form.",
    category: "Anion exchange resin",
    functionalType: "Type 1 strong base anion (SBA), gel",
    form: "Chloride (Cl\u207b)",
    duty: "DM plant anion stage \u2014 high silica removal",
    capacityMin: "1.2 eq/l minimum",
  },
  {
    id: "a-400-mb",
    name: "AGRION A-400 MB",
    description:
      "Type 1 strong base anion resin matched for mixed bed and polishing duty alongside a cation grade, for high-purity water.",
    category: "Anion exchange resin",
    functionalType: "Type 1 strong base anion (SBA)",
    form: "Hydroxide (OH\u207b)",
    duty: "Mixed bed / polishing",
    capacityMin: null,
  },
  {
    id: "a-600-mp",
    name: "AGRION A-600 MP",
    description:
      "Macroporous Type 1 strong base anion resin for organic-bearing waters \u2014 improved resistance to organic fouling and osmotic shock.",
    category: "Anion exchange resin",
    functionalType: "Type 1 strong base anion (SBA), macroporous",
    form: "Chloride (Cl\u207b)",
    duty: "Organic-bearing waters, fouling resistance",
    capacityMin: null,
  },
  {
    id: "a-410",
    name: "AGRION A-410",
    description:
      "Type 2 gel strong base anion resin offering higher regeneration efficiency, for demineralisation where maximum silica removal is not critical.",
    category: "Anion exchange resin",
    functionalType: "Type 2 strong base anion (SBA), gel",
    form: "Chloride (Cl\u207b)",
    duty: "DM plant \u2014 higher regeneration efficiency",
    capacityMin: null,
  },
  {
    id: "a-650-mp",
    name: "AGRION A-650 MP",
    description:
      "Macroporous weak base anion resin for removing strong acids and organics \u2014 used ahead of a strong base anion for higher overall regeneration efficiency and organic scavenging.",
    category: "Anion exchange resin",
    functionalType: "Weak base anion (WBA), macroporous",
    form: "Free base",
    duty: "Strong-acid & organic removal, high regen efficiency",
    capacityMin: null,
  },
].map((grade) => ({
  ...grade,
  image: SITE_ASSETS.products.anion,
  tds: tdsHref(grade.id),
  shortName: grade.name.replace("AGRION ", ""),
  tdsLabel: `Download ${grade.name.replace("AGRION ", "")} TDS (PDF)`,
  properties: [
    {
      "@type": "PropertyValue",
      name: "Functional type",
      value: grade.functionalType,
    },
    { "@type": "PropertyValue", name: "Ionic form", value: grade.form },
    {
      "@type": "PropertyValue",
      name: "Particle size",
      minValue: 0.3,
      maxValue: 1.2,
      unitText: "mm",
    },
    ...(grade.capacityMin
      ? [
          {
            "@type": "PropertyValue",
            name: "Total exchange capacity (minimum)",
            value: parseFloat(grade.capacityMin),
            unitText: "eq/l",
          },
        ]
      : []),
    { "@type": "PropertyValue", name: "Typical duty", value: grade.duty },
  ],
}));

const anion = page({
  path: PRODUCT_PATH.anion,
  title: "Anion Exchange Resins | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 anion exchange resin manufacturer since 1972. AGRION Type 1, Type 2 & weak base grades for DM, mixed bed & organics.",
  ogTitle:
    "AGRION Anion Exchange Resins \u2014 Type 1, Type 2 & Weak Base | Toyota Chemical Industries",
  ogDescription:
    "Five AGRION anion grades for DM plant, mixed bed polishing, silica and organic removal \u2014 made at GIDC Vapi with a TDS for every grade.",
  ogImage: ogImage(
    "AGRION anion exchange resins by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "AGRION Anion Exchange Resins | Toyota Chemical Industries",
    description:
      "Type 1, Type 2 and weak base anion grades for DM, mixed bed and organic removal \u2014 with a TDS for every grade.",
    image: OG_IMAGE_URL,
    imageAlt: "AGRION anion exchange resins by Toyota Chemical Industries",
  },

  keywords: {
    focus: "anion exchange resin",
    secondary: [
      "anion exchange resin manufacturer in India",
      "strong base anion resin",
      "Type 1 anion resin",
      "Type 2 anion resin",
      "weak base anion resin",
      "anion resin for DM plant",
      "mixed bed anion resin",
    ],
    lsi: [
      "SBA",
      "WBA",
      "Type 1",
      "Type 2",
      "gel",
      "macroporous",
      "chloride form (Cl)",
      "hydroxide form (OH)",
      "free base",
      "silica removal",
      "CO\u2082 removal",
      "silica leakage",
      "organic fouling",
      "organic scavenging",
      "osmotic shock",
      "regeneration efficiency",
      "total exchange capacity",
      "eq/l",
      "bead size 0.3\u20131.2 mm",
      "sieve analysis",
      "moisture retention",
      "demineralisation",
      "polishing",
      "AGRION",
      "TDS",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
    ["Anion Exchange Resins", pageUrl(PRODUCT_PATH.anion)],
  ],

  headings: {
    h1: "Anion Exchange Resin Manufacturer in India \u2014 AGRION Strong & Weak Base Anion Resins",
    h2: [
      "Match an Anion Exchange Resin to Your Duty",
      "Anion Exchange Resins for Demineralisation, Polishing and Purification",
      "AGRION Anion Exchange Resin Grades",
      "Why Anion Exchange Resins Are Valued",
      "Anion Exchange Resins from Toyota Chemical Industries, GIDC Vapi",
      "Which Anion Exchange Resin for Your Plant?",
      "Why Choose Toyota Chemical Industries for Anion Exchange Resins",
      "Anion Exchange Resin FAQs",
      "Confirm Your AGRION Anion Grade",
    ],
    h3: [
      "Strong Base Anion Exchange Resins",
      "Weak Base Anion Exchange Resins",
      "AGRION A-400",
      "AGRION A-400 MB",
      "AGRION A-600 MP",
      "AGRION A-410",
      "AGRION A-650 MP",
      "Remove Dissolved Anions",
      "High-Purity Water",
      "Equipment Protection",
      "System Reliability",
    ],
  },

  intro:
    "Toyota Chemical Industries has manufactured anion exchange resin in India since 1972. Strong base (Type 1 and Type 2) and weak base anion resins for DM-plant anion duty, mixed-bed polishing, silica removal and organic scavenging. Five AGRION grades, made at our GIDC Vapi plant, each with its technical data sheet.",

  sidebarHeadings: [
    "Engineering Specs",
    "Related Products",
    "Related Applications",
    "Why Toyota",
  ],

  // The kit says the grade card badges are styled text, not headings.
  gradeBadgesStyledText: true,

  grades: ANION_GRADES,

  table: {
    caption: "Which Anion Exchange Resin for Your Plant?",
    columns: ["Grade", "Functional type", "Ionic form", "Typical duty"],
    rows: ANION_GRADES.map((grade) => [
      grade.name,
      grade.functionalType,
      grade.form,
      grade.duty,
    ]),
  },

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 anion exchange resin manufacturer",
    },
    {
      file: "anion-exchange-resin-beads.webp",
      alt: "Pale yellow AGRION anion exchange resin beads by Toyota Chemical Industries, GIDC Vapi",
      role: "hero",
      loading: "eager",
      fetchpriority: "high",
    },
    { file: "AGRION CSS / SVG badge", alt: "", decorative: true },
    {
      file: "cation-exchange-resin-thumb.webp",
      alt: "Cation exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "mixed-bed-resin-thumb.webp",
      alt: "Mixed bed resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softener-resin-thumb.webp",
      alt: "Water softener resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "specialty-resins-thumb.webp",
      alt: "Specialty ion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "dm-plant-demineralisation-thumb.webp",
      alt: "DM plant demineralisation vessels",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "mixed-bed-polishing-thumb.webp",
      alt: "Mixed bed polishing unit",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "organic-removal-thumb.webp",
      alt: "Water treatment plant for organic removal",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    { file: "icon-*.svg", alt: "", decorative: true },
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
    { label: "Breadcrumb", href: PRODUCT_HUB_PATH, anchor: "Products" },
    {
      label: "FAQ 6",
      href: PRODUCT_PATH.mixedBed,
      anchor: "mixed bed resins",
    },
    {
      label: "Technical Datasheets",
      href: TDS_HUB_PATH,
      kitHref: "/resources/tds-downloads",
    },
    { label: "Technical support", href: "/contact" },
  ],
  relatedProducts: [
    PRODUCT_PATH.cation,
    PRODUCT_PATH.mixedBed,
    PRODUCT_PATH.waterSoftener,
    PRODUCT_PATH.specialty,
  ],
  relatedApplications: [
    { href: "/applications/dm-plant-resin", anchor: "DM plant resin" },
    {
      href: "/applications/mixed-bed-condensate-polishing",
      anchor: "mixed bed polishing",
    },
    // The kit routes "Organic Removal" to the A-650 MP card until a dedicated
    // application page exists.
    { href: `${PRODUCT_PATH.anion}#a-650-mp`, anchor: "Organic Removal" },
  ],
  isoLink: { href: "/quality-compliance", anchor: "ISO 9001 & 14001" },
  madeInChip: { href: "/about", text: "Made in GIDC Vapi" },
  cta: { href: "/contact" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  faqs: [
    {
      question: "Can AGRION anion resins replace the resin I currently run?",
      answer:
        "In most cases, yes. Match on functional type (Type 1 SBA, Type 2 SBA or weak base), ionic form, total exchange capacity and bead size, and an AGRION grade will drop into the same duty. Send us the grade and operating conditions you run today \u2014 or your current TDS \u2014 and we\u2019ll confirm the equivalent grade before you order.",
    },
    {
      question: "Which AGRION grade should I use for the DM plant anion stage?",
      answer:
        "AGRION A-400, a Type 1 strong base anion resin, for the anion stage of a demineralisation plant where high silica and CO\u2082 removal matter. Where higher regeneration efficiency is preferred and maximum silica removal is not critical, AGRION A-410 (Type 2) is the alternative.",
    },
    {
      question: "What is the difference between Type 1 and Type 2 strong base anion resins?",
      answer:
        "Type 1 resins give the highest silica and CO\u2082 removal and the strongest chemical stability. Type 2 resins trade a little silica-removal capability for higher regeneration efficiency, so they suit duties where silica leakage limits are less tight.",
    },
    {
      question: "Which grade removes organics or resists organic fouling?",
      answer:
        "AGRION A-650 MP, a macroporous weak base anion resin, for strong-acid and organic removal / scavenging. For organic-bearing waters on the strong base side, the macroporous AGRION A-600 MP (Type 1) resists organic fouling.",
    },
    {
      question: "What bead size and exchange capacity do AGRION anion resins have?",
      answer:
        "Particle size is 0.3\u20131.2 mm across the range. AGRION A-400 has a total exchange capacity of 1.2 eq/l minimum; each grade\u2019s exact figures, sieve analysis and moisture retention are in its TDS.",
    },
    {
      question: "Do you supply a mixed bed anion grade?",
      answer:
        "Yes \u2014 AGRION A-400 MB is a Type 1 strong base anion grade matched for mixed bed and polishing duty. See also our mixed bed resins.",
    },
  ],

  schemaTypes: [
    "CollectionPage",
    "BreadcrumbList",
    "ItemList",
    "Thing",
    "Brand",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

const MIXED_BED_GRADE = {
  id: "mb-1151",
  name: "AGRION MB-1151",
  description:
    "Premium ready-mixed bed of strong acid cation and Type 1 strong base anion resins, supplied in the working hydrogen and hydroxide forms, for polishing demineralised water and condensate to ultrapure quality \u2014 very low conductivity, high resistivity and low silica.",
  category: "Mixed bed ion exchange resin",
  image: SITE_ASSETS.products.mixedBed,
  properties: [
    {
      "@type": "PropertyValue",
      name: "Composition",
      value: "Strong acid cation + Type 1 strong base anion",
    },
    { "@type": "PropertyValue", name: "Working form", value: "H\u207a / OH\u207b" },
    { "@type": "PropertyValue", name: "Supply", value: "Ready-mixed" },
    {
      "@type": "PropertyValue",
      name: "Typical duty",
      value:
        "Final polishing after DM plant, condensate polishing, ultrapure water",
    },
  ],
  isRelatedTo: [
    { "@id": fragment(PRODUCT_PATH.cation, "c-100-h") },
    { "@id": fragment(PRODUCT_PATH.anion, "a-400-mb") },
  ],
};

const mixedBed = page({
  path: PRODUCT_PATH.mixedBed,
  title: "Mixed Bed Resins | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 mixed bed resin manufacturer since 1972. AGRION MB-1151, ready-mixed H\u207a/OH\u207b for DM, condensate & ultrapure polishing.",
  ogTitle: "AGRION MB-1151 Mixed Bed Resin | Toyota Chemical Industries",
  ogDescription:
    "Ready-mixed cation + anion resin in H\u207a/OH\u207b form for DM final polishing, condensate polishing and ultrapure water \u2014 made at GIDC Vapi.",
  ogImage: ogImage(
    "AGRION MB-1151 mixed bed resin by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "AGRION MB-1151 Mixed Bed Resin | Toyota Chemical Industries",
    description:
      "Ready-mixed H\u207a/OH\u207b mixed bed resin for DM, condensate and ultrapure polishing.",
    image: OG_IMAGE_URL,
    imageAlt:
      "AGRION MB-1151 mixed bed resin by Toyota Chemical Industries",
  },

  keywords: {
    focus: "mixed bed resin",
    secondary: [
      "mixed bed resin manufacturer in India",
      "mixed bed ion exchange resin",
      "mixed bed resin for DM plant",
      "condensate polishing resin",
      "ultrapure water resin",
      "ready-mixed mixed bed resin",
    ],
    lsi: [
      "mixed bed polishing",
      "two-bed demineralisation",
      "strong acid cation",
      "Type 1 strong base anion",
      "H / OH form",
      "cation-to-anion ratio",
      "conductivity",
      "resistivity",
      "trace silica",
      "final polishing",
      "condensate polishing",
      "ultrapure water",
      "power plant",
      "boiler and turbine protection",
      "charge your own bed",
      "AGRION MB-1151",
      "C-100 H",
      "A-400 MB",
      "TDS",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
    ["Mixed Bed Resins", pageUrl(PRODUCT_PATH.mixedBed)],
  ],

  headings: {
    h1: "Mixed Bed Resin Manufacturer in India \u2014 AGRION MB-1151 for Ultrapure Polishing",
    h2: [
      "Match a Mixed Bed Resin to Your Process",
      "Mixed Bed Ion Exchange Resins for Final Water Polishing",
      "AGRION MB-1151 Mixed Bed Resin",
      "What\u2019s Inside \u2014 and the Component Grades",
      "Why Mixed Bed Resins Are Valued",
      "Mixed Bed Resins from Toyota Chemical Industries, GIDC Vapi",
      "Which Mixed Bed Resin for Your Plant?",
      "Why Choose Toyota Chemical Industries for Mixed Bed Resins",
      "Mixed Bed Resin FAQs",
      "Confirm Your Mixed Bed Requirement",
    ],
    h3: [
      "Mixed Bed vs Two-Bed Demineralisation",
      "Ultrapure Polishing",
      "AGRION C-100 H (Cation Component)",
      "AGRION A-400 MB (Anion Component)",
      "Ultrapure Polishing",
      "Very Low Conductivity",
      "Trace Silica Removal",
      "Downstream Protection",
    ],
  },

  intro:
    "Toyota Chemical Industries has manufactured mixed bed resin in India since 1972. Ready-mixed cation and anion resin for polishing demineralised water and condensate to ultrapure quality \u2014 very low conductivity, high resistivity and low silica. AGRION MB-1151 is supplied ready-mixed in the working H / OH forms from our GIDC Vapi plant.",

  sidebarHeadings: [
    "Mixed Bed Specs",
    "Related Products",
    "Related Applications",
    "Why Toyota",
  ],

  grade: MIXED_BED_GRADE,
  components: [
    {
      ...MIXED_BED_COMPONENT_GRADES.cation,
      href: `${PRODUCT_PATH.cation}#c-100-h`,
      linkText: "View cation grade",
    },
    {
      ...MIXED_BED_COMPONENT_GRADES.anion,
      href: `${PRODUCT_PATH.anion}#a-400-mb`,
      linkText: "View anion grade",
    },
  ],

  table: {
    caption: "Which Mixed Bed Resin for Your Plant?",
    columns: ["Component", "AGRION grade", "Working form", "Removes / duty"],
    rows: [
      [
        "Cation component",
        "AGRION C-100 H",
        "H\u207a",
        "Removes cations such as calcium, magnesium and sodium",
      ],
      [
        "Anion component",
        "AGRION A-400 MB",
        "OH\u207b",
        "Removes anions and silica",
      ],
    ],
  },
  // The kit's duty cards under the table are styled text, not headings.
  dutyCards: ["DM Plant", "Power", "High Purity"],

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 mixed bed resin manufacturer",
    },
    {
      file: "mixed-bed-resin-beads.webp",
      alt: "AGRION mixed bed resin \u2014 dark cation and light anion beads by Toyota Chemical Industries, GIDC Vapi",
      role: "hero",
      loading: "eager",
      fetchpriority: "high",
    },
    { file: "MB AGRION 1151 CSS / SVG badge", alt: "", decorative: true },
    {
      file: "cation-exchange-resin-thumb.webp",
      alt: "Cation exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "anion-exchange-resin-thumb.webp",
      alt: "Anion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softener-resin-thumb.webp",
      alt: "Water softener resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "specialty-resins-thumb.webp",
      alt: "Specialty ion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "condensate-polishing-thumb.webp",
      alt: "Mixed bed condensate polishing unit",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "dm-plant-demineralisation-thumb.webp",
      alt: "DM plant demineralisation vessels",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "ultrapure-water-thumb.webp",
      alt: "Ultrapure water polishing system",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    { file: "icon-*.svg", alt: "", decorative: true },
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
    { label: "Breadcrumb", href: PRODUCT_HUB_PATH, anchor: "Products" },
  ],
  relatedProducts: [
    PRODUCT_PATH.cation,
    PRODUCT_PATH.anion,
    PRODUCT_PATH.waterSoftener,
    PRODUCT_PATH.specialty,
  ],
  relatedApplications: [
    {
      href: "/applications/mixed-bed-condensate-polishing",
      anchor: "condensate polishing",
    },
    { href: "/applications/dm-plant-resin", anchor: "DM plant resin" },
    // The kit routes "Ultrapure Water" to the condensate polishing application
    // until a dedicated page exists.
    {
      href: "/applications/mixed-bed-condensate-polishing",
      anchor: "Ultrapure Water",
    },
  ],
  tdsLink: { href: TDS_HUB_PATH, kitHref: "/resources/tds-downloads", anchor: "Request MB-1151 TDS" },
  isoLink: { href: "/quality-compliance", anchor: "ISO 9001 & 14001" },
  madeInChip: { href: "/about", text: "Made in GIDC Vapi" },
  cta: { href: "/contact" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  faqs: [
    {
      question: "Can AGRION MB-1151 replace my current mixed bed resin?",
      answer:
        "In most cases, yes. We match the cation and anion resin types, the cation-to-anion ratio and the working forms so the bed drops into the same duty. Send us your outlet water spec and current TDS and we\u2019ll confirm the equivalent supply before you order.",
    },
    {
      question:
        "What is a mixed bed resin, and why use it instead of a two-bed system?",
      answer:
        "A two-bed system removes most dissolved ions but leaves a residual that limits final purity. A mixed bed intimately blends the cation and anion resins so the water sees many demineralisation stages at once, driving conductivity and silica far lower. This is why it is used for final polishing, condensate polishing and ultrapure water.",
    },
    {
      question: "What water quality can a mixed bed achieve?",
      answer:
        "A mixed bed polishes demineralised water and condensate to very low conductivity and high resistivity with trace silica \u2014 ultrapure quality. Exact figures depend on your inlet water and vessel design; share these and we\u2019ll advise.",
    },
    {
      question:
        "Can I buy the cation and anion resins separately to charge my own bed?",
      answer:
        "Yes. MB-1151 is built from AGRION C-100 H cation and AGRION A-400 MB anion, both of which we supply separately if you prefer to mix on site.",
    },
    {
      question: "Is MB-1151 suitable for condensate polishing?",
      answer:
        "Yes. MB-1151 is used for condensate polishing in power plants as well as final polishing after a DM plant and ultrapure water production. Tell us your duty and we\u2019ll confirm the right supply.",
    },
    {
      question: "What cation-to-anion ratio and forms does MB-1151 use?",
      answer:
        "MB-1151 is supplied ready-mixed in the working H\u207a/OH\u207b forms, in the cation-to-anion ratio suited to polishing duty. The exact ratio and full specification are in the TDS.",
    },
  ],

  schemaTypes: [
    "WebPage",
    "BreadcrumbList",
    "Thing",
    "Brand",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

const SOFTENER_GRADES = [
  {
    id: "c-60",
    name: "AGRION C-60",
    description:
      "Standard softening-grade gel strong acid cation resin, in the sodium form, for hardness removal in water softening plants.",
    category: "Water softener resin",
    resinType: "Strong acid cation (SAC), gel, standard softener grade",
    form: "Sodium (Na\u207a)",
    capacity: "1.7 meq/ml",
    duty: "Standard water softening",
    tdsLabel: "Download C-60 TDS (PDF)",
    sameAs: fragment(PRODUCT_PATH.cation, "c-60"),
  },
  {
    id: "c-80",
    name: "AGRION C-80",
    description:
      "Higher-crosslink softening grade with a tighter bead, for harder water, higher temperatures and heavier cycling \u2014 the heavy-duty softener choice.",
    category: "Water softener resin",
    resinType: "Strong acid cation (SAC), gel, high-crosslink softener",
    form: "Sodium (Na\u207a)",
    capacity: "1.8 meq/ml",
    duty: "Harder water, higher temperature, heavier cycling",
    tdsLabel: "Download C-80 TDS (PDF)",
    sameAs: fragment(PRODUCT_PATH.cation, "c-80"),
  },
].map((grade) => ({
  ...grade,
  tds: tdsHref(grade.id),
  shortName: grade.name.replace("AGRION ", ""),
  image: SITE_ASSETS.products.waterSoftener,
  properties: [
    { "@type": "PropertyValue", name: "Resin type", value: grade.resinType },
    { "@type": "PropertyValue", name: "Ionic form", value: grade.form },
    {
      "@type": "PropertyValue",
      name: "Total exchange capacity",
      value: parseFloat(grade.capacity),
      unitText: "meq/ml",
    },
    {
      "@type": "PropertyValue",
      name: "Particle size",
      minValue: 0.3,
      maxValue: 1.2,
      unitText: "mm",
    },
    {
      "@type": "PropertyValue",
      name: "Regeneration",
      value: "Common salt (brine)",
    },
    { "@type": "PropertyValue", name: "Typical duty", value: grade.duty },
  ],
}));

const waterSoftener = page({
  path: PRODUCT_PATH.waterSoftener,
  title: "Water Softener Resins | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 water softener resin manufacturer since 1972. AGRION C-60 & C-80 sodium-form softener grades, 1.7\u20131.8 meq/ml, Vapi.",
  ogTitle:
    "AGRION C-60 & C-80 Water Softener Resins | Toyota Chemical Industries",
  ogDescription:
    "Sodium-form softener resins for hardness removal, boiler feed and cooling water \u2014 1.7\u20131.8 meq/ml, regenerable with common salt, made at GIDC Vapi.",
  ogImage: ogImage(
    "AGRION water softener resins by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "AGRION Water Softener Resins | Toyota Chemical Industries",
    description:
      "C-60 and C-80 sodium-form softener grades for hardness removal \u2014 with a TDS for every grade.",
    image: OG_IMAGE_URL,
    imageAlt: "AGRION water softener resins by Toyota Chemical Industries",
  },

  keywords: {
    focus: "water softener resin",
    secondary: [
      "water softener resin manufacturer in India",
      "softener resin",
      "industrial water softener resin",
      "sodium form cation resin",
      "water softener resin supplier Vapi",
      "water softener resin Gujarat",
    ],
    lsi: [
      "hardness removal",
      "calcium and magnesium",
      "sodium cycle",
      "brine regeneration",
      "common salt",
      "scale prevention",
      "boiler feed water",
      "cooling-water make-up",
      "process water softening",
      "strong acid cation",
      "gel resin",
      "high crosslink",
      "harder water",
      "higher temperature",
      "heavier cycling",
      "resin fouling",
      "iron fouling",
      "chlorine degradation",
      "hardness breakthrough",
      "total exchange capacity",
      "meq/ml",
      "bead size 0.3\u20131.2 mm",
      "AGRION C-60",
      "AGRION C-80",
      "TDS",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
    ["Water Softener Resins", pageUrl(PRODUCT_PATH.waterSoftener)],
  ],

  headings: {
    h1: "Water Softener Resin Manufacturer in India \u2014 AGRION C-60 & C-80",
    h2: [
      "Match a Water Softener Resin to Your Duty",
      "Water Softener Resins for Reliable Hardness Removal",
      "AGRION Water Softener Resin Grades",
      "Why Water Softener Resins Are Valued",
      "Water Softener Resins from Toyota Chemical Industries, GIDC Vapi",
      "Which Water Softener Resin for Your Plant?",
      "Why Choose Toyota Chemical Industries for Water Softener Resins",
      "Water Softener Resin FAQs",
      "Confirm Your AGRION Softener Grade",
    ],
    h3: [
      "Standard Softener Resin",
      "High-Crosslink Softener Resin",
      "AGRION C-60",
      "AGRION C-80",
      "Hardness Removal",
      "Scale Prevention",
      "Simple Regeneration",
      "Repeatable Capacity",
    ],
  },

  intro:
    "Toyota Chemical Industries has manufactured water softener resin in India since 1972. Sodium-form strong acid cation resins that remove hardness \u2014 calcium and magnesium \u2014 to protect boilers, cooling systems and process equipment. Two AGRION softener grades, made at our GIDC Vapi plant and regenerable with common salt.",

  sidebarHeadings: [
    "Engineering Specs",
    "Related Products",
    "Related Applications",
    "Why Toyota",
  ],

  statStrip: [
    "Since 1972",
    "Two AGRION grades",
    "0.3\u20131.2 mm",
    "C-80 capacity 1.8 meq/ml",
  ],
  // Styled text in the kit, not a heading.
  callout: "Softener stopped removing hardness?",

  grades: SOFTENER_GRADES,

  table: {
    caption: "Which Water Softener Resin for Your Plant?",
    columns: ["Grade", "Ionic form", "Total exchange capacity", "Typical duty"],
    rows: SOFTENER_GRADES.map((grade) => [
      grade.name,
      grade.form,
      grade.capacity,
      grade.duty,
    ]),
  },

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 water softener resin manufacturer",
    },
    {
      file: "water-softener-resin-beads.webp",
      alt: "Amber AGRION water softener resin beads \u2014 sodium-form strong acid cation resin by Toyota Chemical Industries, GIDC Vapi",
      role: "hero",
      loading: "eager",
      fetchpriority: "high",
    },
    { file: "C AGRION CSS / SVG badge", alt: "", decorative: true },
    {
      file: "cation-exchange-resin-thumb.webp",
      alt: "Cation exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "anion-exchange-resin-thumb.webp",
      alt: "Anion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "mixed-bed-resin-thumb.webp",
      alt: "Mixed bed resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "specialty-resins-thumb.webp",
      alt: "Specialty ion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softening-thumb.webp",
      alt: "Industrial water softening plant",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "boiler-feed-water-thumb.webp",
      alt: "Boiler feed water treatment",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "dm-plant-demineralisation-thumb.webp",
      alt: "DM plant demineralisation vessels",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    { file: "icon-*.svg", alt: "", decorative: true },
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
    { label: "Breadcrumb", href: PRODUCT_HUB_PATH, anchor: "Products" },
    {
      label: "Tell us your symptoms",
      href: "/blog/water-softener-not-removing-hardness",
      anchor: "why a softener stops removing hardness",
    },
    {
      label: "FAQ 3",
      href: "/blog/water-softener-not-removing-hardness",
      anchor: "softener stopped removing hardness",
    },
    {
      label: "Technical Datasheets",
      href: TDS_HUB_PATH,
      kitHref: "/resources/tds-downloads",
    },
    { label: "Technical support", href: "/contact" },
  ],
  relatedProducts: [
    PRODUCT_PATH.cation,
    PRODUCT_PATH.anion,
    PRODUCT_PATH.mixedBed,
    PRODUCT_PATH.specialty,
  ],
  relatedApplications: [
    { href: "/applications/water-softener-resin", anchor: "water softening" },
    {
      href: "/applications/boiler-feed-water-treatment",
      anchor: "boiler feed water",
    },
    { href: "/applications/dm-plant-resin", anchor: "DM plant resin" },
  ],
  // The kit names industry paths that this application treats as retired
  // spellings, so the canonical industry routes are used instead.
  industryLinks: [
    { href: "/industries/power-thermal-industries", anchor: "power" },
    { href: "/industries/textile-industries", anchor: "textile" },
    { href: "/industries/chemicalindustries", anchor: "chemical" },
    { href: "/industries/food-beverage-industries", anchor: "food" },
  ],
  isoLink: { href: "/quality-compliance", anchor: "ISO 9001 & 14001" },
  madeInChip: { href: "/about", text: "Made in GIDC Vapi" },
  cta: { href: "/contact" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  faqs: [
    {
      question: "Can AGRION softener resins replace the resin in my softener?",
      answer:
        "In most cases, yes. Match on ionic form (sodium), total exchange capacity and bead size, and an AGRION grade drops straight into your softener. Send us the grade and operating conditions you run today \u2014 or your current TDS \u2014 and we\u2019ll confirm the equivalent grade.",
    },
    {
      question: "Which grade should I use \u2014 C-60 or C-80?",
      answer:
        "AGRION C-60 for standard softening, and AGRION C-80 \u2014 a higher-crosslink grade \u2014 for harder water, higher temperatures or heavier cycling where longer working life matters.",
    },
    {
      question: "Why has my water softener stopped removing hardness?",
      answer:
        "Usually the resin is fouled (iron, organics), degraded by chlorine or age, or simply exhausted beyond regeneration. A resin change to a fresh softener grade restores capacity. Share your symptoms and water details and we\u2019ll advise whether a change is due.",
    },
    {
      question: "How is softener resin regenerated?",
      answer:
        "On the sodium cycle: when hardness starts to break through, the resin is regenerated with a common salt (brine) solution, which recharges it with sodium and returns it to service.",
    },
    {
      question: "What bead size and exchange capacity do the softener grades have?",
      answer:
        "Particle size is 0.3\u20131.2 mm. AGRION C-60 has a total exchange capacity of 1.7 meq/ml and C-80 of 1.8 meq/ml. Full specifications are in each grade\u2019s TDS.",
    },
    {
      question:
        "Can I use these grades for boiler feed or cooling-water softening?",
      answer:
        "Yes. Both grades are used for boiler feed protection and cooling / process-water softening; C-80 suits the harder or hotter duties.",
    },
  ],

  schemaTypes: [
    "CollectionPage",
    "BreadcrumbList",
    "ItemList",
    "Thing",
    "Brand",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

const SPECIALTY_GRADES = [
  {
    id: "chelating-resins",
    name: "Chelating Resins",
    description:
      "Chelating resins carry functional groups that selectively bind heavy-metal cations \u2014 copper, nickel, zinc, lead, cadmium and others \u2014 for metal recovery, effluent polishing, brine purification and zero liquid discharge.",
    category: "Specialty ion exchange resin",
    image: SITE_ASSETS.products.specialty,
    // The specialty kit's Product nodes carry no brand or manufacturer.
    brand: false,
    properties: [
      { "@type": "PropertyValue", name: "Functional type", value: "Chelating" },
      {
        "@type": "PropertyValue",
        name: "Target metals",
        value: "Cu, Ni, Zn, Pb, Cd",
      },
      {
        "@type": "PropertyValue",
        name: "Typical duty",
        value:
          "Metal recovery, effluent / ETP polishing, brine purification, ZLD",
      },
      { "@type": "PropertyValue", name: "Supply", value: "To requirement" },
    ],
  },
  {
    id: "indicator-resins",
    name: "Indicator Resins",
    description:
      "Indicator resins change colour as they exhaust, giving a clear visual signal of remaining capacity in a mixed bed, softener or polishing unit.",
    category: "Specialty ion exchange resin",
    image: SITE_ASSETS.products.specialty,
    brand: false,
    properties: [
      { "@type": "PropertyValue", name: "Functional type", value: "Indicator" },
      {
        "@type": "PropertyValue",
        name: "Typical duty",
        value: "Monitoring softeners, mixed beds and polishing units",
      },
      { "@type": "PropertyValue", name: "Supply", value: "To requirement" },
    ],
  },
];

const specialty = page({
  path: PRODUCT_PATH.specialty,
  title: "Specialty Ion Exchange Resins | Toyota Chemical Industries",
  description:
    "Toyota Chemical Industries Pvt. Ltd. \u2014 specialty ion exchange resins since 1972. Chelating resins for heavy-metal removal & ZLD, plus indicator resins.",
  ogTitle: "Chelating & Indicator Resins | Toyota Chemical Industries",
  ogDescription:
    "Specialty ion exchange resins for selective heavy-metal removal, metal recovery, ZLD and visual exhaustion monitoring \u2014 supplied to requirement from GIDC Vapi.",
  ogImage: ogImage(
    "Specialty ion exchange resins by Toyota Chemical Industries, GIDC Vapi",
  ),
  twitter: {
    card: "summary_large_image",
    title: "Chelating & Indicator Resins | Toyota Chemical Industries",
    description:
      "Specialty resins for heavy-metal removal, ZLD and exhaustion monitoring \u2014 supplied to requirement.",
    image: OG_IMAGE_URL,
    imageAlt: "Specialty ion exchange resins by Toyota Chemical Industries",
  },

  keywords: {
    focus: "specialty ion exchange resin",
    secondary: [
      "chelating resin",
      "chelating resin for heavy metal removal",
      "indicator resin",
      "chelating resin manufacturer India",
      "ion exchange resin for ZLD",
      "resin for metal recovery",
    ],
    lsi: [
      "selective metal binding",
      "heavy-metal cations",
      "copper",
      "nickel",
      "zinc",
      "lead",
      "cadmium",
      "metal recovery",
      "effluent polishing",
      "ETP",
      "brine purification",
      "zero liquid discharge (ZLD)",
      "high salinity",
      "sodium / calcium background",
      "colour change",
      "exhaustion signal",
      "breakthrough",
      "monitoring",
      "mixed bed",
      "softener",
      "polishing unit",
      "macroporous strong acid cation",
      "AGRION C-100 MP",
    ],
  },

  breadcrumb: [
    ["Home", `${SITE_URL}/`],
    ["Products", pageUrl(PRODUCT_HUB_PATH)],
    ["Specialty Resins", pageUrl(PRODUCT_PATH.specialty)],
  ],

  headings: {
    h1: "Specialty Ion Exchange Resins \u2014 Chelating & Indicator Resins",
    h2: [
      "Match a Specialty Resin to Your Process",
      "Specialty Ion Exchange Resins for Selective Process Duties",
      "Specialty Resins Supplied to Requirement",
      "Why Specialty Resins Are Valued",
      "Specialty Resins from Toyota Chemical Industries, GIDC Vapi",
      "Which Specialty Resin for Your Process?",
      "Why Choose Toyota Chemical Industries for Specialty Resins",
      "Specialty Resin FAQs",
      "Discuss Your Specialty Requirement",
    ],
    h3: [
      "Chelating Resins",
      "Indicator Resins",
      "Selective Metal Removal",
      "High-Salinity Selectivity",
      "ZLD & Compliance",
      "Visual Monitoring",
    ],
  },

  intro:
    "Toyota Chemical Industries has supplied specialty ion exchange resin to industry in India since 1972. Beyond our standard water-treatment range, we supply specialty resins to the application \u2014 chelating resins for selective heavy-metal removal, recovery and zero liquid discharge, and indicator resins that signal exhaustion by colour change.",

  sidebarHeadings: ["Application Specs", "Related Products"],

  grades: SPECIALTY_GRADES,

  table: {
    caption: "Which Specialty Resin for Your Process?",
    columns: ["Type", "Function", "Typical duty"],
    rows: [
      [
        "Chelating",
        "Selective binding of heavy-metal cations (Cu, Ni, Zn, Pb, Cd)",
        "Metal recovery, effluent / ETP polishing, brine purification, ZLD",
      ],
      [
        "Indicator",
        "Colour change on exhaustion",
        "Monitoring softeners, mixed beds and polishing units",
      ],
    ],
  },

  images: [
    {
      file: "toyota-chemical-industries-logo.svg",
      alt: "Toyota Chemical Industries \u2014 specialty ion exchange resins",
    },
    {
      file: "specialty-ion-exchange-resins.webp",
      alt: "Specialty ion exchange resins \u2014 chelating and indicator resin beads in four colours by Toyota Chemical Industries",
      role: "hero",
      loading: "eager",
      fetchpriority: "high",
    },
    { file: "C / I SPECIALTY CSS / SVG badge", alt: "", decorative: true },
    {
      file: "cation-exchange-resin-thumb.webp",
      alt: "Cation exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "anion-exchange-resin-thumb.webp",
      alt: "Anion exchange resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "mixed-bed-resin-thumb.webp",
      alt: "Mixed bed resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    {
      file: "water-softener-resin-thumb.webp",
      alt: "Water softener resin beads",
      role: "thumbnail",
      loading: "lazy",
      width: 120,
      height: 120,
    },
    { file: "icon-*.svg", alt: "", decorative: true },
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
    { label: "Breadcrumb", href: PRODUCT_HUB_PATH, anchor: "Products" },
    // The kit's grade-page links are conditional ("once live"), so the card
    // anchor is the target until those pages exist.
    {
      label: "Chelating card",
      href: `${PRODUCT_PATH.specialty}#chelating-resins`,
      anchor: "chelating resin",
      kitHref: "/products/specialty-resins/chelating-resin",
    },
    {
      label: "Indicator card",
      href: `${PRODUCT_PATH.specialty}#indicator-resins`,
      anchor: "indicator resin",
      kitHref: "/products/specialty-resins/indicator-resin",
    },
    {
      label: "ZLD / effluent text",
      href: "/applications/etp-wastewater-treatment",
      anchor: "effluent and ZLD polishing",
    },
  ],
  relatedProducts: [
    PRODUCT_PATH.cation,
    PRODUCT_PATH.anion,
    PRODUCT_PATH.mixedBed,
    PRODUCT_PATH.waterSoftener,
  ],
  relatedApplications: [
    { href: "/applications/etp-wastewater-treatment", anchor: "ETP wastewater treatment" },
    { href: "/industries/chemicalindustries", anchor: "Chemical & intermediates" },
  ],
  isoLink: { href: "/quality-compliance", anchor: "ISO 9001 & 14001" },
  madeInChip: { href: "/about", text: "Made in GIDC Vapi" },
  cta: { href: "/contact", anchor: "Discuss your requirement" },
  phone: "tel:+919016711708",
  whatsapp: "https://wa.me/919016711708",

  faqs: [
    {
      question:
        "Can you match or replace the chelating / indicator resin I currently use?",
      answer:
        "In most cases, yes. Tell us the functional type, target metal or duty, and operating conditions \u2014 or share your current datasheet \u2014 and our technical team will advise a suitable specialty resin.",
    },
    {
      question:
        "What does a chelating resin do, and which metals does it remove?",
      answer:
        "A chelating resin selectively binds heavy-metal cations such as copper, nickel, zinc, lead and cadmium, even at low concentration and against a high sodium or calcium background.",
    },
    {
      question: "What is an indicator resin used for?",
      answer:
        "It changes colour as it exhausts, giving a direct visual signal of remaining capacity in a softener, mixed bed or polishing unit.",
    },
    {
      question: "Do you supply resins for ZLD or metal recovery?",
      answer:
        "Yes. Chelating resin handles selective metal recovery and ZLD polishing; for heavy-metal duty as a macroporous strong acid cation, see AGRION C-100 MP.",
    },
    {
      question: "Can you supply a custom or application-specific grade?",
      answer:
        "Specialty resins are application-led. Share your process, target contaminant, concentration and operating conditions and we\u2019ll recommend or source the right grade.",
    },
  ],

  schemaTypes: [
    "CollectionPage",
    "BreadcrumbList",
    "ItemList",
    "Thing",
    "WebSite",
    "Organization",
    "FAQPage",
  ],
});

// ------------------------------------------------------------------- graphs ---

// Each kit requires the H3 under the FAQ H2 to be each of that page's questions.
// Deriving them from the FAQ array keeps the question text single-sourced, so the
// visible question, the H3 and the FAQPage entry are the same string.
for (const entry of Object.values({
  hub,
  cation,
  anion,
  mixedBed,
  waterSoftener,
  specialty,
})) {
  entry.headings.h3 = [
    ...entry.headings.h3,
    ...entry.faqs.map((faq) => faq.question),
  ];
}

// One graph per page, in the node order its kit uses. The Organization, WebSite
// and Brand values come from siteSchema.js, so the company is defined once in the
// source while each page still publishes the complete graph its kit specifies.

// The hub lists the five category pages rather than grades, so its ItemList is
// built from the cards.
const HUB_CATEGORY_LIST = {
  "@type": "ItemList",
  "@id": fragment(PRODUCT_HUB_PATH, "categories"),
  name: "Ion exchange resin product categories",
  numberOfItems: 5,
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  itemListElement: hub.cards.map((card, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "WebPage",
      "@id": fragment(card.href, "webpage"),
      name: card.title,
      url: pageUrl(card.href),
      description: card.description,
      image: card.image,
    },
  })),
};

hub.jsonLd = graph([
  pageNode({
    path: PRODUCT_HUB_PATH,
    type: "CollectionPage",
    name: hub.title,
    description: hub.description,
    mainEntity: "#categories",
  }),
  breadcrumbList(PRODUCT_HUB_PATH, hub.breadcrumb),
  HUB_CATEGORY_LIST,
  WEBSITE,
  organizationWithBrand(),
  faqPage(PRODUCT_HUB_PATH, hub.faqs),
]);

cation.jsonLd = graph([
  pageNode({
    path: cation.path,
    type: "CollectionPage",
    name: cation.title,
    description: cation.description,
    mainEntity: "#grades",
    image: cation.grades[0].image,
  }),
  breadcrumbList(cation.path, cation.breadcrumb),
  gradeItemList({
    path: cation.path,
    id: "grades",
    name: "AGRION cation exchange resin grades",
    grades: CATION_GRADES,
  }),
  BRAND,
  WEBSITE,
  organizationWithBrand(),
  faqPage(cation.path, cation.faqs),
]);

anion.jsonLd = graph([
  pageNode({
    path: anion.path,
    type: "CollectionPage",
    name: anion.title,
    description: anion.description,
    mainEntity: "#grades",
    image: anion.grades[0].image,
  }),
  breadcrumbList(anion.path, anion.breadcrumb),
  gradeItemList({
    path: anion.path,
    id: "grades",
    name: "AGRION anion exchange resin grades",
    grades: ANION_GRADES,
  }),
  BRAND,
  WEBSITE,
  organizationWithBrand(),
  faqPage(anion.path, anion.faqs),
]);

mixedBed.jsonLd = graph([
  pageNode({
    path: mixedBed.path,
    type: "WebPage",
    name: mixedBed.title,
    description: mixedBed.description,
    mainEntity: "#mb-1151",
    image: MIXED_BED_GRADE.image,
  }),
  breadcrumbList(mixedBed.path, mixedBed.breadcrumb),
  gradeProduct(mixedBed.path, MIXED_BED_GRADE),
  componentProduct(MIXED_BED_COMPONENT_GRADES.cation),
  componentProduct(MIXED_BED_COMPONENT_GRADES.anion),
  BRAND,
  WEBSITE,
  organizationWithBrand(),
  faqPage(mixedBed.path, mixedBed.faqs),
]);

waterSoftener.jsonLd = graph([
  pageNode({
    path: waterSoftener.path,
    type: "CollectionPage",
    name: waterSoftener.title,
    description: waterSoftener.description,
    mainEntity: "#grades",
    image: SOFTENER_GRADES[0].image,
  }),
  breadcrumbList(waterSoftener.path, waterSoftener.breadcrumb),
  gradeItemList({
    path: waterSoftener.path,
    id: "grades",
    name: "AGRION water softener resin grades",
    grades: SOFTENER_GRADES,
  }),
  BRAND,
  WEBSITE,
  organizationWithBrand(),
  faqPage(waterSoftener.path, waterSoftener.faqs),
]);

// The specialty kit carries neither a Brand node nor a brand on its
// Organization, so this page's graph uses the shared Organization unchanged.
specialty.jsonLd = graph([
  pageNode({
    path: specialty.path,
    type: "CollectionPage",
    name: specialty.title,
    description: specialty.description,
    mainEntity: "#range",
    image: SPECIALTY_GRADES[0].image,
  }),
  breadcrumbList(specialty.path, specialty.breadcrumb),
  gradeItemList({
    path: specialty.path,
    id: "range",
    name: "Specialty ion exchange resins",
    grades: SPECIALTY_GRADES,
  }),
  WEBSITE,
  ORGANIZATION,
  faqPage(specialty.path, specialty.faqs),
]);

export const productSeo = {
  hub,
  cation,
  anion,
  mixedBed,
  waterSoftener,
  specialty,
};

export const productSeoByPath = {
  [PRODUCT_HUB_PATH]: hub,
  [PRODUCT_PATH.cation]: cation,
  [PRODUCT_PATH.anion]: anion,
  [PRODUCT_PATH.mixedBed]: mixedBed,
  [PRODUCT_PATH.waterSoftener]: waterSoftener,
  [PRODUCT_PATH.specialty]: specialty,
};

export default productSeo;
