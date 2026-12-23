import {
  DEFAULT_OG_IMAGE,
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
} from "../config/site";
import { PRODUCT_PATH } from "../config/routes";
import { SITE_ASSETS } from "./siteAssets";

// The site-wide structured-data entities, defined once.
//
// Every page graph in src/seo references these by their stable @id rather than
// restating the company. That is what keeps one Organization and one WebSite in
// the whole application: the values come from the home page SEO kit, which is
// the baseline the product and About kits defer to, so no page can publish a
// second, conflicting description of the company.
//
// A page that the kit says must carry an extra field (the product pages add
// `brand`) spreads the shared node and adds that one field; see
// organizationWith() at the bottom of this file.

export const HOME_URL = `${SITE_URL}/`;

export const ORGANIZATION_ID = `${HOME_URL}#organization`;
export const ORGANIZATION_LOGO_ID = `${HOME_URL}#logo`;
export const WEBSITE_ID = `${HOME_URL}#website`;
export const BRAND_ID = `${HOME_URL}#brand`;

export const LOGO_URL = SITE_ASSETS.logo;
export const OG_IMAGE_URL = DEFAULT_OG_IMAGE;
export const LINKEDIN_URL =
  "https://in.linkedin.com/company/toyota-chemical-industries-pvt-ltd";
export const MAPS_URL = "https://maps.google.com/?cid=10311074534491060084";

// Absolute form of a site-relative asset path, for the schema image references.
export const imageUrl = (path) => `${SITE_URL}${path}`;

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_LEGAL_NAME,
  legalName: "Toyota Chemical Industries Private Limited",
  alternateName: ["Toyota Chemical Industries", "Toyota Chemicals"],
  url: HOME_URL,
  logo: {
    "@type": "ImageObject",
    "@id": ORGANIZATION_LOGO_ID,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    width: 2508,
    height: 834,
    caption: "Toyota Chemical Industries Logo",
  },
  image: { "@id": ORGANIZATION_LOGO_ID },
  description:
    "Toyota Chemical Industries Pvt. Ltd. is an Indian ion exchange resin manufacturer established in 1972. The company manufactures cation exchange resins, anion exchange resins, mixed bed resins, water softener resins and specialty resins at its manufacturing facility in GIDC Vapi, Gujarat.",
  slogan: "Ion exchange resin manufacturers in India since 1972",
  foundingDate: "1972",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 100, Vapi-Silvassa Road, GIDC Vapi",
    addressLocality: "Vapi",
    addressRegion: "Gujarat",
    postalCode: "396195",
    addressCountry: "IN",
  },
  location: [
    {
      "@type": "Place",
      name: "Toyota Chemical Industries — Manufacturing Plant, GIDC Vapi",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 100, Vapi-Silvassa Road, GIDC Vapi",
        addressLocality: "Vapi",
        addressRegion: "Gujarat",
        postalCode: "396195",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 20.3594162,
        longitude: 72.9252245,
      },
      hasMap: MAPS_URL,
      telephone: "+91-90167-11708",
    },
    {
      "@type": "Place",
      name: "Toyota Chemical Industries — Marketing Office, Mumbai",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Extn 1.2, Sidhpura Co-Op Ind. Estate, S.V. Road, Goregaon (W)",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400104",
        addressCountry: "IN",
      },
      telephone: "+91-22-4967-8234",
    },
  ],
  telephone: "+91-90167-11708",
  email: "info@toyotachemicals.co.in",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+91-90167-11708",
      email: "info@toyotachemicals.co.in",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    {
      "@type": "ContactPoint",
      contactType: "marketing office",
      telephone: "+91-22-4967-8234",
      email: "mumbai@toyotachemicals.co.in",
      areaServed: "IN",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Vapi" },
    { "@type": "City", name: "Valsad" },
    { "@type": "City", name: "Daman" },
    { "@type": "City", name: "Silvassa" },
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "International markets" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ion Exchange Resin Product Range",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "WebPage",
          name: "Cation Exchange Resins",
          description:
            "Strong and weak acid cation resins for water softening and demineralisation plants.",
          url: `${SITE_URL}${PRODUCT_PATH.cation}`,
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "WebPage",
          name: "Anion Exchange Resins",
          description:
            "Type 1 and Type 2 strong base and weak base anion exchange resins.",
          url: `${SITE_URL}${PRODUCT_PATH.anion}`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "WebPage",
          name: "Mixed Bed Resins",
          description:
            "Ready-mixed ion exchange resins for high-purity water polishing.",
          url: `${SITE_URL}${PRODUCT_PATH.mixedBed}`,
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "WebPage",
          name: "Water Softener Resins",
          description:
            "Sodium-cycle ion exchange resins for water hardness removal.",
          url: `${SITE_URL}${PRODUCT_PATH.waterSoftener}`,
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "WebPage",
          name: "Specialty Resins",
          description:
            "Specialty chelating and indicator ion exchange resins.",
          url: `${SITE_URL}${PRODUCT_PATH.specialty}`,
        },
      },
    ],
  },
  hasCertification: [
    {
      "@type": "Certification",
      name: "ISO 9001:2015 — Quality Management System",
      certificationStatus: "https://schema.org/CertificationActive",
    },
    {
      "@type": "Certification",
      name: "ISO 14001:2015 — Environmental Management System",
      certificationStatus: "https://schema.org/CertificationActive",
    },
  ],
  knowsAbout: [
    "Ion Exchange Resins",
    "Cation Exchange Resins",
    "Anion Exchange Resins",
    "Mixed Bed Resins",
    "Water Softener Resins",
    "Specialty Resins",
    "Water Treatment",
    "Demineralisation",
    "Industrial Water Purification",
    "Boiler Feed Water Treatment",
    "Condensate Polishing",
    "Wastewater Treatment",
  ],
  sameAs: [LINKEDIN_URL, MAPS_URL],
};

export const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: HOME_URL,
  name: SITE_NAME,
  alternateName: "Toyota Chemicals",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en-IN",
};

export const BRAND = {
  "@type": "Brand",
  "@id": BRAND_ID,
  name: "AGRION",
  logo: LOGO_URL,
};

// The product kits put the AGRION brand on the Organization; the home page kit
// does not. That one field is the only per-kit difference, so it is added here
// rather than by restating the company on each product page.
export const organizationWithBrand = () => ({
  ...ORGANIZATION,
  brand: { "@id": BRAND_ID },
});

// The About kit describes the same company but adds where it was founded.
export const organizationWithFoundingLocation = () => ({
  ...ORGANIZATION,
  foundingLocation: { "@type": "Place", name: "Vapi, Gujarat, India" },
});

// The About kit names the three directors as employees of the organization.
export const withEmployees = (organization, personIds) => ({
  ...organization,
  employee: personIds.map((id) => ({ "@id": id })),
});
