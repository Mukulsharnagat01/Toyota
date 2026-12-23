import { SITE_URL } from "../config/site";
import {
  ORGANIZATION,
  ORGANIZATION_ID,
  WEBSITE,
  WEBSITE_ID,
} from "./siteSchema";

const RESOURCES_URL = `${SITE_URL}/resources`;

const resourcesSeo = {
  title: "Technical Resources | Toyota Chemical Industries",
  description:
    "Technical information, product documentation and datasheet guidance for selecting and operating ion exchange resins.",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      WEBSITE,
      {
        "@type": "WebPage",
        "@id": `${RESOURCES_URL}#webpage`,
        url: RESOURCES_URL,
        name: "Technical Resources | Toyota Chemical Industries",
        description:
          "Technical information, product documentation and datasheet guidance for selecting and operating ion exchange resins.",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: "en-IN",
      },
    ],
  },
};

export default resourcesSeo;
