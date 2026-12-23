import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  THEME_COLOR,
} from "../../config/site";
import {
  BRAND,
  WEBSITE,
  organizationWithBrand,
} from "../siteSchema";
import { SITE_ASSETS } from "../siteAssets";

// Structured data for the applications hub and its six application pages,
// exactly as supplied in the Toyota Chemicals application SEO kits. Each graph
// is the complete @graph from the kit's JSON-LD block, keyed by the route that
// publishes it. Paths here are the application's existing routes; no routing
// value is derived from this file.

export const APPLICATIONS_HUB_FAQS = [
  {
    question: "Which ion exchange resin do I need for my water treatment application?",
    answer:
      "It depends on the duty. Softening uses sodium-form strong acid cation resin; a DM plant uses a cation and anion pair; final polishing uses mixed bed resin; dealkalisation uses weak acid cation resin; and metal removal in effluent uses chelating or macroporous resin. Share your feedwater analysis and duty and we’ll recommend the right AGRION grades.",
  },
  {
    question: "What is the difference between water softening and demineralisation?",
    answer:
      "Softening removes only hardness — calcium and magnesium — by exchanging it for sodium. Demineralisation removes almost all dissolved salts using cation and anion resins in series, producing low conductivity water for boilers and process use.",
  },
  {
    question: "Which resins are used for boiler feed water treatment?",
    answer:
      "Depending on boiler pressure: softener resin for low-pressure boilers, weak acid cation for dealkalisation, a cation–anion DM train for medium and high pressure, and mixed bed resin for condensate polishing and final polish.",
  },
  {
    question: "Can one supplier provide resins for the whole treatment train?",
    answer:
      "Yes. Toyota Chemical Industries manufactures the full cation, anion, mixed bed and specialty range at our ISO 9001:2015 and ISO 14001:2015 plant in GIDC Vapi, so every stage can come from one source.",
  },
  {
    question: "Do you supply resins in the Vapi, Daman and Silvassa industrial belt?",
    answer:
      "Yes. Our plant is in GIDC Vapi, so we supply Vapi, Valsad, Daman, Silvassa and Surat with short lead times, delivered or collected, from 25 litres to bulk, and across India.",
  },
];

export const BOILER_FEED_WATER_FAQS = [
  [
    "Which resins treat boiler feed water?",
    "Softening (AGRION C-80 / C-60) and dealkalisation (AGRION WC-50) for the make-up, two-bed demineralisation (AGRION C-100 H + A-400) for higher-pressure boilers, and a mixed bed (AGRION MB-1151) for condensate polishing.",
  ],
  [
    "Why remove alkalinity from boiler feed water?",
    "Bicarbonate alkalinity breaks down to CO₂ in the boiler, releasing carbon dioxide that corrodes the condensate lines. A weak acid cation resin (AGRION WC-50) removes it, and also cuts regenerant cost on the downstream demineraliser.",
  ],
  [
    "Do I need demineralisation, or is softening enough?",
    "Low-pressure boilers may run on softened, dealkalised make-up. Higher-pressure boilers need demineralised feed water — residual dissolved solids and silica cause scale and turbine deposits at pressure. Share your boiler pressure and we’ll advise the right train.",
  ],
  [
    "Which resin removes silica for high-pressure boilers?",
    "A Type 1 strong base anion resin such as AGRION A-400 — Type 1 chemistry gives the high silica and CO₂ removal that high-pressure boiler feed water needs to protect turbine blades.",
  ],
  [
    "Do you supply resin for condensate polishing?",
    "Yes — the AGRION MB-1151 mixed bed polishes returning condensate to very low conductivity, removing corrosion products and dissolved ions before they re-enter the boiler.",
  ],
  [
    "How do I know when to replace boiler feed water resin?",
    "Rising treated-water conductivity, hardness or silica leakage, shorter runs between regenerations, or higher regenerant use all point to exhaustion or degradation. Share your trends and we’ll advise whether a change is due.",
  ],
  [
    "Can AGRION resins replace the ones we run today?",
    "In most cases, yes. Match on resin type, ionic form, capacity and bead size and an AGRION grade drops into the same vessel. Send us your current grades or datasheets and we’ll confirm the equivalents.",
  ],
];

export const DEALKALISATION_FAQS = [
  [
    "What does a dealkalisation resin do?",
    "It removes the hardness associated with bicarbonate alkalinity. A weak acid cation resin (AGRION WC-50) in the hydrogen form converts that alkalinity to carbonic acid, which is then stripped as CO₂ — lowering feedwater alkalinity before softening or demineralisation.",
  ],
  [
    "Why is alkalinity a problem for boilers?",
    "Bicarbonate alkalinity breaks down in the boiler to release carbon dioxide, which dissolves in the condensate and corrodes return lines. Removing it upstream protects the condensate system and improves cycle life.",
  ],
  [
    "Does dealkalisation reduce my regenerant cost?",
    "Yes. Run ahead of a demineraliser, a weak acid cation stage removes alkalinity-linked hardness at very high regeneration efficiency, cutting the acid demand on the downstream strong acid cation bed.",
  ],
  [
    "What is the difference between softening and dealkalisation?",
    "Softening (sodium cycle) swaps hardness for sodium but leaves alkalinity in the water. Dealkalisation (weak acid cation, hydrogen cycle) removes the alkalinity-linked hardness and, after degassing, lowers total dissolved solids as well. They are often used together.",
  ],
  [
    "Which AGRION grade is used for dealkalisation?",
    "AGRION WC-50, a weak acid cation resin with carboxylic acid groups. It is used in the hydrogen form ahead of a softener or the strong-acid stage of a DM plant.",
  ],
  [
    "Do I need a degasser after the dealkaliser?",
    "Usually, yes. The dealkaliser converts alkalinity to carbonic acid; a degasser (or vacuum degasser) then strips the CO₂ so it doesn’t reach the boiler or load the downstream anion resin.",
  ],
  [
    "Can AGRION WC-50 replace the resin we run today?",
    "In most cases, yes. Match on functional type (weak acid cation), form, capacity and bead size and it drops into the same vessel. Send us your current grade or datasheet and we’ll confirm the equivalent.",
  ],
];

export const DM_PLANT_FAQS = [
  [
    "Which resins are used in a DM plant?",
    "A strong acid cation resin (AGRION C-100 H) for the cation stage, a Type 1 strong base anion resin (AGRION A-400) for the anion stage, and a mixed bed (AGRION MB-1151) for polishing. High-alkalinity feedwater may add a weak acid cation stage (AGRION WC-50).",
  ],
  [
    "What is the difference between two-bed and mixed-bed demineralisation?",
    "A two-bed system (separate cation then anion) removes the bulk of dissolved ions; a mixed bed polishes that output to much lower conductivity and silica. High-purity duties use two-bed followed by a mixed bed. See mixed bed resins.",
  ],
  [
    "Which anion resin removes silica in a DM plant?",
    "A Type 1 strong base anion resin such as AGRION A-400 — Type 1 chemistry gives the high silica and CO₂ removal that boiler-feed demineralisation needs.",
  ],
  [
    "How does dealkalisation cut my regenerant cost?",
    "On high-alkalinity feedwater, a weak acid cation resin (AGRION WC-50) ahead of the strong-acid bed removes alkalinity-linked hardness at high regeneration efficiency, reducing the acid demand on the downstream cation resin.",
  ],
  [
    "How do I know when to replace DM plant resin?",
    "Rising treated-water conductivity, earlier silica breakthrough, shorter runs between regenerations or higher regenerant use all point to exhaustion or degradation. Share your trends and we’ll advise whether a change is due.",
  ],
  [
    "Do you supply the full DM resin set from one source?",
    "Yes — cation, anion, mixed bed and weak acid cation grades, all manufactured by Toyota Chemical Industries, from 25 litres to bulk, each with its TDS.",
  ],
  [
    "Can AGRION DM resins replace the ones I run today?",
    "In most cases, yes. Match on resin type, ionic form, capacity and bead size and an AGRION grade drops into the same vessel. Send us your current grades or datasheets and we’ll confirm the equivalents.",
  ],
];

export const ETP_WASTEWATER_FAQS = [
  [
    "Which resins are used in effluent and wastewater treatment?",
    "Macroporous strong acid cation and chelating resins for heavy-metal removal and recovery, macroporous and weak base anion resins for organics and colour, and a two-bed demineraliser (AGRION C-100 H + A-400) to recover water for reuse or ZLD.",
  ],
  [
    "Which resin removes heavy metals from effluent?",
    "A macroporous strong acid cation resin such as AGRION C-100 MP, and where selectivity against a high sodium or calcium background is needed, a chelating resin from our specialty range that binds metals like copper, nickel, zinc and lead even at low concentration.",
  ],
  [
    "Do you supply resins for zero liquid discharge (ZLD)?",
    "Yes. Macroporous cation, chelating and demineralisation resins are used in ZLD and water-recovery trains to remove metals and dissolved salts so treated water can be recycled. Share your stream chemistry and we’ll advise the grades.",
  ],
  [
    "Can ion exchange recover valuable metals, not just remove them?",
    "Yes. Chelating and macroporous cation resins capture target metals selectively; on regeneration the metal is released in a concentrated stream, allowing recovery rather than disposal.",
  ],
  [
    "How does ion exchange help water reuse?",
    "After metals and organics are removed, a demineralisation stage strips the remaining dissolved salts, returning process-quality water that can be recycled into the plant instead of discharged.",
  ],
  [
    "Why macroporous resins for effluent duty?",
    "Effluent streams are often high in organics and prone to fouling. Macroporous grades resist organic fouling and osmotic shock and regenerate more cleanly than gel resins in these conditions.",
  ],
  [
    "Can you match the resin our ETP currently runs?",
    "In most cases, yes. Match on functional type, form, capacity and bead size, or share your target contaminant and current datasheet, and we’ll confirm the equivalent AGRION grade.",
  ],
];

export const MIXED_BED_CONDENSATE_FAQS = [
  [
    "What is condensate polishing, and why is it needed?",
    "Returning condensate carries corrosion products and dissolved ions picked up in the steam cycle. A condensate polisher — a mixed bed of cation and anion resin — removes them before the water re-enters the boiler, protecting boilers and turbines and guarding against condenser leaks.",
  ],
  [
    "What is the difference between a two-bed DM plant and a mixed bed?",
    "A two-bed train (separate cation then anion) removes the bulk of dissolved ions but leaves a residual that limits purity. A mixed bed blends the two resins so the water sees many demineralisation stages at once, driving conductivity and silica much lower. High-purity duties use two-bed followed by a mixed bed.",
  ],
  [
    "What water quality can a mixed bed achieve?",
    "A mixed bed polishes demineralised water and condensate to very low conductivity and high resistivity with trace silica — ultrapure quality. The exact figures depend on your inlet water and vessel design.",
  ],
  [
    "Which AGRION grade is used for mixed bed and condensate polishing?",
    "AGRION MB-1151, a ready-mixed bed of strong acid cation and Type 1 strong base anion resin supplied in the working H⁺/OH⁻ forms.",
  ],
  [
    "Can I buy the cation and anion resins separately?",
    "Yes. MB-1151 is built from AGRION C-100 H (cation) and AGRION A-400 MB (anion), both of which we supply separately if you prefer to charge your own bed.",
  ],
  [
    "How do I know when to replace the polishing resin?",
    "Rising treated-water conductivity, earlier silica or sodium breakthrough, or shorter runs between regenerations all point to exhaustion. Share your outlet trends and we’ll advise whether a change is due.",
  ],
  [
    "Can AGRION MB-1151 replace my current mixed bed resin?",
    "In most cases, yes. Match the cation and anion resin types, the cation-to-anion ratio and the working forms and it drops into the same duty. Share your outlet spec and current TDS and we’ll confirm the equivalent.",
  ],
];

export const WATER_SOFTENING_FAQS = [
  [
    "How does water softening resin work?",
    "A sodium-form strong acid cation resin exchanges the calcium and magnesium hardness in the water for sodium. When the resin exhausts it is regenerated with common salt (brine), which recharges it with sodium and returns it to service.",
  ],
  [
    "Which AGRION grade should I use — C-60 or C-80?",
    "AGRION C-60 for standard softening, and AGRION C-80 — a higher-crosslink grade — for harder water, higher temperatures or heavier cycling where longer working life matters.",
  ],
  [
    "Why has my water softener stopped removing hardness?",
    "Usually the resin is fouled (iron, organics), degraded by chlorine or age, or simply exhausted beyond regeneration. A change to a fresh softening grade restores capacity — share your symptoms and water details and we’ll advise.",
  ],
  [
    "How is softening resin regenerated?",
    "On the sodium cycle, with a common salt (brine) solution. When hardness starts to break through, brine recharges the resin with sodium and it returns to service — a low-cost cycle repeated over many years.",
  ],
  [
    "Can I use softening for boiler feed or cooling water?",
    "Yes. Softening protects boilers, cooling towers and heat exchangers from scale. For higher-pressure boilers, softening is combined with demineralisation — see boiler feed water.",
  ],
  [
    "What bead size and capacity do the softening grades have?",
    "Particle size is 0.3–1.2 mm; AGRION C-60 has a total exchange capacity of 1.7 meq/ml and C-80 of 1.8 meq/ml. Full specifications are in each grade’s TDS.",
  ],
  [
    "Can AGRION softening resin replace the resin in my softener?",
    "In most cases, yes. Match on ionic form (sodium), capacity and bead size and an AGRION grade drops straight into your softener. Send us your current grade or datasheet and we’ll confirm the equivalent.",
  ],
];

// /applications - from Toyota_Chemicals_Applications_Hub_SEO_Kit.docx / applications (2).html
const APPLICATIONS_HUB = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.toyotachemicals.co.in/applications#webpage",
      "url": "https://www.toyotachemicals.co.in/applications",
      "name": "Ion Exchange Resin Applications | Toyota Chemical Industries",
      "description":
        "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for DM plants, softening, condensate polishing, boiler feed, dealkalisation & ETP. Made in GIDC Vapi.",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "breadcrumb": {
        "@id": "https://www.toyotachemicals.co.in/applications#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://www.toyotachemicals.co.in/applications#applications"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.toyotachemicals.co.in/applications#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://www.toyotachemicals.co.in/applications#applications",
      "name": "Ion exchange resin applications",
      "numberOfItems": 6,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/dm-plant-resin#webpage",
            "name": "DM Plant / Demineralisation",
            "url": "https://www.toyotachemicals.co.in/applications/dm-plant-resin",
            "description":
              "Cation, anion and mixed bed resins that demineralise water to low-conductivity purity.",
            "image":
              SITE_ASSETS.applications.dmPlant
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/water-softener-resin#webpage",
            "name": "Water Softening",
            "url": "https://www.toyotachemicals.co.in/applications/water-softener-resin",
            "description":
              "Sodium-cycle softening that removes hardness and protects boilers and process equipment.",
            "image":
              SITE_ASSETS.applications.waterSoftening
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/mixed-bed-condensate-polishing#webpage",
            "name": "Mixed Bed / Condensate Polishing",
            "url": "https://www.toyotachemicals.co.in/applications/mixed-bed-condensate-polishing",
            "description":
              "Ready-mixed polishing of DM water and returning condensate to ultrapure quality.",
            "image":
              SITE_ASSETS.applications.mixedBedPolishing
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/boiler-feed-water-treatment#webpage",
            "name": "Boiler Feed Water",
            "url": "https://www.toyotachemicals.co.in/applications/boiler-feed-water-treatment",
            "description":
              "Softening, dealkalisation, DM and condensate polishing to protect boilers and turbines.",
            "image":
              SITE_ASSETS.applications.boilerFeed
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/dealkalisation-resin#webpage",
            "name": "Dealkalisation",
            "url": "https://www.toyotachemicals.co.in/applications/dealkalisation-resin",
            "description":
              "Weak acid cation removal of alkalinity-linked hardness, cutting CO₂ and regenerant cost.",
            "image":
              SITE_ASSETS.applications.dealkalisation
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "WebPage",
            "@id": "https://www.toyotachemicals.co.in/applications/etp-wastewater-treatment#webpage",
            "name": "ETP / Wastewater",
            "url": "https://www.toyotachemicals.co.in/applications/etp-wastewater-treatment",
            "description":
              "Heavy-metal removal and recovery, organic removal and water reuse up to ZLD.",
            "image":
              SITE_ASSETS.applications.wastewater
          }
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.toyotachemicals.co.in/#website",
      "url": "https://www.toyotachemicals.co.in/",
      "name": "Toyota Chemical Industries",
      "publisher": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "alternateName": [
        "Toyota Chemicals",
        "Toyota Chemical Industries"
      ],
      "url": "https://www.toyotachemicals.co.in/",
      "logo":
        SITE_ASSETS.logo,
      "foundingDate": "1972",
      "brand": {
        "@type": "Brand",
        "name": "AGRION"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Plot No. 100, Vapi–Silvassa Road, GIDC",
        "addressLocality": "Vapi",
        "addressRegion": "Gujarat",
        "postalCode": "396195",
        "addressCountry": "IN"
      },
      "telephone": "+91-90167-11708",
      "email": "info@toyotachemicals.co.in",
      "hasCertification": [
        {
          "@type": "Certification",
          "name": "ISO 9001:2015 — Quality Management System"
        },
        {
          "@type": "Certification",
          "name": "ISO 14001:2015 — Environmental Management System"
        }
      ],
      "sameAs": [
        "https://in.linkedin.com/company/toyota-chemical-industries-pvt-ltd",
        "https://maps.google.com/?cid=10311074534491060084"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.toyotachemicals.co.in/applications#faq",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/applications#webpage"
      },
      "mainEntity": APPLICATIONS_HUB_FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": answer
        }
      }))
    }
  ]
};

// /applications/dm-plant-resin - from Toyota_Chemicals_Application_DM_Plant_SEO_Kit.docx / application-dm-plant-resin (6).html
const DM_PLANT_RESIN = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/dm-plant-resin#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/dm-plant-resin",
      "name": "DM Plant Resin — Demineralisation | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "DM Plant / Demineralisation",
          "item": "https://www.toyotachemicals.co.in/applications/dm-plant-resin"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which resins are used in a DM plant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A strong acid cation resin (AGRION C-100 H), a Type 1 strong base anion resin (AGRION A-400), and a mixed bed (AGRION MB-1151) for polishing. High-alkalinity feedwater may add a weak acid cation stage (AGRION WC-50)."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between two-bed and mixed-bed demineralisation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A two-bed system removes the bulk of dissolved ions; a mixed bed polishes that output to much lower conductivity and silica. High-purity duties use two-bed followed by a mixed bed."
          }
        },
        {
          "@type": "Question",
          "name": "Which anion resin removes silica in a DM plant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Type 1 strong base anion resin such as AGRION A-400, which gives the high silica and CO2 removal that boiler-feed demineralisation needs."
          }
        },
        {
          "@type": "Question",
          "name": "How does dealkalisation cut my regenerant cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On high-alkalinity feedwater, a weak acid cation resin (AGRION WC-50) ahead of the strong-acid bed removes alkalinity-linked hardness at high regeneration efficiency, reducing the acid demand on the downstream cation resin."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know when to replace DM plant resin?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rising treated-water conductivity, earlier silica breakthrough, shorter runs between regenerations or higher regenerant use point to exhaustion or degradation."
          }
        },
        {
          "@type": "Question",
          "name": "Do you supply the full DM resin set from one source?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, cation, anion, mixed bed and weak acid cation grades, all from Toyota Chemical Industries, 25 litres to bulk, each with its TDS."
          }
        },
        {
          "@type": "Question",
          "name": "Can AGRION DM resins replace the ones I run today?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match on resin type, ionic form, capacity and bead size and an AGRION grade drops into the same vessel. Send current grades or datasheets and we will confirm equivalents."
          }
        }
      ]
    }
  ]
};

// /applications/water-softener-resin - from Toyota_Chemicals_Application_Water_Softening_SEO_Kit.docx / application-water-softener-resin.html
const WATER_SOFTENING_RESIN = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/water-softener-resin#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/water-softener-resin",
      "name": "Water Softening Resin | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Water Softening",
          "item": "https://www.toyotachemicals.co.in/applications/water-softener-resin"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does water softening resin work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A sodium-form strong acid cation resin exchanges calcium and magnesium hardness for sodium. When exhausted it is regenerated with common salt (brine), which recharges it with sodium and returns it to service."
          }
        },
        {
          "@type": "Question",
          "name": "Which AGRION grade should I use, C-60 or C-80?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AGRION C-60 for standard softening; AGRION C-80, a higher-crosslink grade, for harder water, higher temperatures or heavier cycling."
          }
        },
        {
          "@type": "Question",
          "name": "Why has my water softener stopped removing hardness?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually the resin is fouled, degraded by chlorine or age, or exhausted beyond regeneration. A change to a fresh softening grade restores capacity."
          }
        },
        {
          "@type": "Question",
          "name": "How is softening resin regenerated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On the sodium cycle with a common salt (brine) solution, which recharges the resin with sodium and returns it to service."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use softening for boiler feed or cooling water?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Softening protects boilers, cooling towers and heat exchangers from scale. For higher-pressure boilers it is combined with demineralisation."
          }
        },
        {
          "@type": "Question",
          "name": "What bead size and capacity do the softening grades have?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Particle size is 0.3-1.2 mm; AGRION C-60 has a total exchange capacity of 1.7 meq/ml and C-80 of 1.8 meq/ml. Full specifications are in each grade's TDS."
          }
        },
        {
          "@type": "Question",
          "name": "Can AGRION softening resin replace the resin in my softener?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match on ionic form (sodium), capacity and bead size and an AGRION grade drops into your softener. Send your current grade or datasheet and we will confirm the equivalent."
          }
        }
      ]
    }
  ]
};

// /applications/mixed-bed-condensate-polishing - from Toyota_Chemicals_Application_Mixed_Bed_SEO_Kit.docx / application-mixed-bed-condensate-polishing.html
const MIXED_BED_CONDENSATE_POLISHING = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/mixed-bed-condensate-polishing#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/mixed-bed-condensate-polishing",
      "name": "Mixed Bed & Condensate Polishing Resin | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Mixed Bed / Condensate Polishing",
          "item": "https://www.toyotachemicals.co.in/applications/mixed-bed-condensate-polishing"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is condensate polishing, and why is it needed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Returning condensate carries corrosion products and dissolved ions from the steam cycle. A condensate polisher, a mixed bed of cation and anion resin, removes them before the water re-enters the boiler, protecting boilers and turbines and guarding against condenser leaks."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a two-bed DM plant and a mixed bed?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A two-bed train removes the bulk of dissolved ions but leaves a residual that limits purity. A mixed bed blends the two resins so water sees many demineralisation stages at once, driving conductivity and silica much lower. High-purity duties use two-bed followed by a mixed bed."
          }
        },
        {
          "@type": "Question",
          "name": "What water quality can a mixed bed achieve?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A mixed bed polishes demineralised water and condensate to very low conductivity and high resistivity with trace silica. Exact figures depend on inlet water and vessel design."
          }
        },
        {
          "@type": "Question",
          "name": "Which AGRION grade is used for mixed bed and condensate polishing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AGRION MB-1151, a ready-mixed bed of strong acid cation and Type 1 strong base anion resin supplied in the working H+/OH- forms."
          }
        },
        {
          "@type": "Question",
          "name": "Can I buy the cation and anion resins separately?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. MB-1151 is built from AGRION C-100 H cation and AGRION A-400 MB anion, both supplied separately to charge your own bed."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know when to replace the polishing resin?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rising treated-water conductivity, earlier silica or sodium breakthrough, or shorter runs between regenerations point to exhaustion."
          }
        },
        {
          "@type": "Question",
          "name": "Can AGRION MB-1151 replace my current mixed bed resin?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match the cation and anion resin types, the cation-to-anion ratio and working forms and it drops into the same duty. Share your outlet spec and current TDS and we will confirm the equivalent."
          }
        }
      ]
    }
  ]
};

// /applications/boiler-feed-water-treatment - from Toyota_Chemicals_Application_Boiler_Feed_SEO_Kit.docx / application-boiler-feed-water-treatment.html
const BOILER_FEED_WATER_TREATMENT = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/boiler-feed-water-treatment#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/boiler-feed-water-treatment",
      "name": "Boiler Feed Water Treatment Resin | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Boiler Feed Water Treatment",
          "item": "https://www.toyotachemicals.co.in/applications/boiler-feed-water-treatment"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which resins treat boiler feed water?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Softening (AGRION C-80 / C-60) and dealkalisation (AGRION WC-50) for the make-up, two-bed demineralisation (AGRION C-100 H + A-400) for higher-pressure boilers, and a mixed bed (AGRION MB-1151) for condensate polishing."
          }
        },
        {
          "@type": "Question",
          "name": "Why remove alkalinity from boiler feed water?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bicarbonate alkalinity breaks down to CO2 in the boiler, causing corrosion in the condensate lines. A weak acid cation resin removes it and cuts regenerant cost on the demineraliser."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need demineralisation, or is softening enough?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Low-pressure boilers may run on softened, dealkalised make-up. Higher-pressure boilers need demineralised feed water, as residual dissolved solids and silica cause scale and turbine deposits at pressure."
          }
        },
        {
          "@type": "Question",
          "name": "Which resin removes silica for high-pressure boilers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Type 1 strong base anion resin such as AGRION A-400, which gives the high silica and CO2 removal that high-pressure boiler feed water needs to protect turbine blades."
          }
        },
        {
          "@type": "Question",
          "name": "Do you supply resin for condensate polishing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The AGRION MB-1151 mixed bed polishes returning condensate to very low conductivity, removing corrosion products and dissolved ions before they re-enter the boiler."
          }
        },
        {
          "@type": "Question",
          "name": "How do I know when to replace boiler feed water resin?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rising treated-water conductivity, hardness or silica leakage, shorter runs between regenerations, or higher regenerant use point to exhaustion or degradation."
          }
        },
        {
          "@type": "Question",
          "name": "Can AGRION resins replace the ones we run today?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match on resin type, ionic form, capacity and bead size and an AGRION grade drops into the same vessel. Send current grades or datasheets and we will confirm equivalents."
          }
        }
      ]
    }
  ]
};

// /applications/dealkalisation-resin - from Toyota_Chemicals_Application_Dealkalisation_SEO_Kit.docx / application-dealkalisation-resin.html
const DEALKALISATION_RESIN = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/dealkalisation-resin#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/dealkalisation-resin",
      "name": "Dealkalisation Resin | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dealkalisation",
          "item": "https://www.toyotachemicals.co.in/applications/dealkalisation-resin"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What does a dealkalisation resin do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It removes the hardness associated with bicarbonate alkalinity. A weak acid cation resin in the hydrogen form converts that alkalinity to carbonic acid, which is then stripped as CO2, lowering feedwater alkalinity before softening or demineralisation."
          }
        },
        {
          "@type": "Question",
          "name": "Why is alkalinity a problem for boilers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bicarbonate alkalinity breaks down in the boiler to release carbon dioxide, which dissolves in the condensate and corrodes return lines. Removing it upstream protects the condensate system."
          }
        },
        {
          "@type": "Question",
          "name": "Does dealkalisation reduce my regenerant cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Run ahead of a demineraliser, a weak acid cation stage removes alkalinity-linked hardness at very high regeneration efficiency, cutting the acid demand on the downstream strong acid cation bed."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between softening and dealkalisation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Softening swaps hardness for sodium but leaves alkalinity in the water. Dealkalisation removes the alkalinity-linked hardness and, after degassing, lowers total dissolved solids as well. They are often used together."
          }
        },
        {
          "@type": "Question",
          "name": "Which AGRION grade is used for dealkalisation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AGRION WC-50, a weak acid cation resin with carboxylic acid groups, used in the hydrogen form ahead of a softener or the strong-acid stage of a DM plant."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a degasser after the dealkaliser?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually yes. The dealkaliser converts alkalinity to carbonic acid; a degasser then strips the CO2 so it does not reach the boiler or load the downstream anion resin."
          }
        },
        {
          "@type": "Question",
          "name": "Can AGRION WC-50 replace the resin we run today?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match on functional type, form, capacity and bead size and it drops into the same vessel. Send your current grade or datasheet and we will confirm the equivalent."
          }
        }
      ]
    }
  ]
};

// /applications/etp-wastewater-treatment - from Toyota_Chemicals_Application_ETP_SEO_Kit.docx / application-etp-wastewater-treatment.html
const ETP_WASTEWATER_TREATMENT = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.toyotachemicals.co.in/applications/etp-wastewater-treatment#webpage",
      "url": "https://www.toyotachemicals.co.in/applications/etp-wastewater-treatment",
      "name": "ETP & Wastewater Treatment Resin | Toyota Chemical Industries",
      "isPartOf": {
        "@id": "https://www.toyotachemicals.co.in/#website"
      },
      "about": {
        "@id": "https://www.toyotachemicals.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Organization",
      "@id": "https://www.toyotachemicals.co.in/#organization",
      "name": "Toyota Chemical Industries Pvt. Ltd.",
      "url": "https://www.toyotachemicals.co.in/",
      "foundingDate": "1972"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.toyotachemicals.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Applications",
          "item": "https://www.toyotachemicals.co.in/applications"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "ETP / Wastewater Treatment",
          "item": "https://www.toyotachemicals.co.in/applications/etp-wastewater-treatment"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which resins are used in effluent and wastewater treatment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Macroporous strong acid cation and chelating resins for heavy-metal removal and recovery, macroporous and weak base anion resins for organics and colour, and a two-bed demineraliser (AGRION C-100 H + A-400) to recover water for reuse or ZLD."
          }
        },
        {
          "@type": "Question",
          "name": "Which resin removes heavy metals from effluent?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A macroporous strong acid cation resin such as AGRION C-100 MP, and where selectivity against a high background is needed, a chelating resin that binds copper, nickel, zinc and lead even at low concentration."
          }
        },
        {
          "@type": "Question",
          "name": "Do you supply resins for zero liquid discharge (ZLD)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Macroporous cation, chelating and demineralisation resins are used in ZLD and water-recovery trains to remove metals and dissolved salts so treated water can be recycled."
          }
        },
        {
          "@type": "Question",
          "name": "Can ion exchange recover valuable metals, not just remove them?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Chelating and macroporous cation resins capture target metals selectively; on regeneration the metal is released in a concentrated stream, allowing recovery rather than disposal."
          }
        },
        {
          "@type": "Question",
          "name": "How does ion exchange help water reuse?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "After metals and organics are removed, a demineralisation stage strips the remaining dissolved salts, returning process-quality water that can be recycled instead of discharged."
          }
        },
        {
          "@type": "Question",
          "name": "Why macroporous resins for effluent duty?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Effluent streams are often high in organics and prone to fouling. Macroporous grades resist organic fouling and osmotic shock and regenerate more cleanly than gel resins."
          }
        },
        {
          "@type": "Question",
          "name": "Can you match the resin our ETP currently runs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In most cases yes. Match on functional type, form, capacity and bead size, or share your target contaminant and current datasheet, and we will confirm the equivalent AGRION grade."
          }
        }
      ]
    }
  ]
};
const RAW_APPLICATION_SCHEMAS = {
  "/applications": APPLICATIONS_HUB,
  "/applications/dm-plant-resin": DM_PLANT_RESIN,
  "/applications/water-softener-resin": WATER_SOFTENING_RESIN,
  "/applications/mixed-bed-condensate-polishing":
    MIXED_BED_CONDENSATE_POLISHING,
  "/applications/boiler-feed-water-treatment": BOILER_FEED_WATER_TREATMENT,
  "/applications/dealkalisation-resin": DEALKALISATION_RESIN,
  "/applications/etp-wastewater-treatment": ETP_WASTEWATER_TREATMENT,
};

const APPLICATION_FAQS_BY_PATH = {
  "/applications": APPLICATIONS_HUB_FAQS,
  "/applications/dm-plant-resin": DM_PLANT_FAQS,
  "/applications/water-softener-resin": WATER_SOFTENING_FAQS,
  "/applications/mixed-bed-condensate-polishing": MIXED_BED_CONDENSATE_FAQS,
  "/applications/boiler-feed-water-treatment": BOILER_FEED_WATER_FAQS,
  "/applications/dealkalisation-resin": DEALKALISATION_FAQS,
  "/applications/etp-wastewater-treatment": ETP_WASTEWATER_FAQS,
};

const APPLICATION_PAGE_DETAILS = {
  "/applications": {
    title: "Ion Exchange Resin Applications | Toyota Chemical Industries",
    description:
      "Toyota Chemical Industries Pvt. Ltd. — ion exchange resins for DM plants, softening, condensate polishing, boiler feed, dealkalisation & ETP. Made in GIDC Vapi.",
    ogTitle:
      "Ion Exchange Resins for Every Water Treatment Application | Toyota Chemical Industries",
    ogDescription:
      "DM plants, softening, condensate polishing, boiler feed, dealkalisation and ETP — how each process works and the AGRION resin for each stage. Made in GIDC Vapi.",
    twitterDescription:
      "Six water treatment applications and the AGRION resin for each stage — from DM plants to ZLD.",
    imageAlt:
      "Ion exchange resin applications by Toyota Chemical Industries, GIDC Vapi",
  },
  "/applications/dm-plant-resin": {
    title: "DM Plant Resin | Toyota Chemical Industries",
    description:
      "Cation, anion and mixed bed resins for demineralisation plants — selecting grades that match your feedwater and outlet specification.",
    imageAlt: "DM plant demineralisation with AGRION ion exchange resins",
  },
  "/applications/water-softener-resin": {
    title: "Water Softener Resin | Toyota Chemical Industries",
    description:
      "Sodium-cycle softening resin for hardness removal in boiler feed and process water — the AGRION grades and how to select them.",
    imageAlt: "Industrial water softening with AGRION resin",
  },
  "/applications/mixed-bed-condensate-polishing": {
    title: "Mixed Bed Condensate Polishing Resin | Toyota Chemical Industries",
    description:
      "Mixed bed resins for condensate polishing — removing corrosion products and dissolved ions to protect high-pressure boilers and turbines.",
    imageAlt: "Mixed bed resin for condensate polishing",
  },
  "/applications/boiler-feed-water-treatment": {
    title: "Boiler Feed Water Treatment Resin | Toyota Chemical Industries",
    description:
      "Softening, dealkalisation, demineralisation and condensate polishing resins that protect boilers and turbines from scale and corrosion.",
    imageAlt: "Ion exchange resins for boiler feed water treatment",
  },
  "/applications/dealkalisation-resin": {
    title: "Dealkalisation Resin | Toyota Chemical Industries",
    description:
      "Weak acid cation resin for alkalinity removal ahead of a demineraliser, cutting carbon dioxide load and regenerant cost.",
    imageAlt: "Weak acid cation resin for water dealkalisation",
  },
  "/applications/etp-wastewater-treatment": {
    title: "ETP Wastewater Treatment Resin | Toyota Chemical Industries",
    description:
      "Ion exchange resins for effluent treatment and zero liquid discharge — heavy-metal removal, recovery and organic scavenging.",
    imageAlt: "Ion exchange resins for ETP wastewater treatment",
  },
};

const ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GEO = {
  region: "IN-GJ",
  placename: "Vapi, Gujarat",
  position: "20.3594162;72.9252245",
  icbm: "20.3594162, 72.9252245",
};

const faqPageNode = (path, faqs) => ({
  "@type": "FAQPage",
  "@id": `${SITE_URL}${path}#faq`,
  isPartOf: { "@id": `${SITE_URL}${path}#webpage` },
  mainEntity: faqs.map((faq) => {
    const [question, answer] = Array.isArray(faq)
      ? faq
      : [faq.question, faq.answer];
    return {
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    };
  }),
});

const graphForPage = (path, details) => {
  const rawGraph = RAW_APPLICATION_SCHEMAS[path];
  const isHub = path === "/applications";
  const nodes = rawGraph["@graph"]
    .filter((node) => node["@type"] !== "FAQPage")
    .filter((node) => isHub || node["@type"] !== "Organization")
    .map((node) => {
      if (node["@type"] === "WebPage" || node["@type"] === "CollectionPage") {
        return {
          ...node,
          description: node.description || details.description,
          breadcrumb:
            node.breadcrumb || {
              "@id": `${SITE_URL}${path}#breadcrumb`,
            },
        };
      }

      if (node["@type"] === "BreadcrumbList") {
        return {
          ...node,
          "@id": node["@id"] || `${SITE_URL}${path}#breadcrumb`,
        };
      }

      return node;
    });

  if (!isHub) nodes.push(WEBSITE, BRAND, organizationWithBrand());
  nodes.push(faqPageNode(path, APPLICATION_FAQS_BY_PATH[path]));

  return { "@context": "https://schema.org", "@graph": nodes };
};

const pageSeo = (path, details) => {
  const canonical = `${SITE_URL}${path}`;
  const ogImage = {
    url: DEFAULT_OG_IMAGE,
    secureUrl: DEFAULT_OG_IMAGE,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: details.imageAlt,
  };
  const twitter = {
    card: "summary_large_image",
    title: details.twitterTitle || details.title,
    description: details.twitterDescription || details.description,
    image: DEFAULT_OG_IMAGE,
    imageAlt: details.imageAlt,
    url: canonical,
  };

  return {
    ...details,
    path,
    canonical,
    robots: ROBOTS,
    language: "en-IN",
    themeColor: THEME_COLOR,
    geo: GEO,
    ogType: "website",
    ogSiteName: SITE_NAME,
    ogLocale: "en_IN",
    ogUrl: canonical,
    ogTitle: details.ogTitle || details.title,
    ogDescription: details.ogDescription || details.description,
    ogImage,
    twitter,
    jsonLd: graphForPage(path, details),
  };
};

export const applicationSeoByPath = Object.fromEntries(
  Object.entries(APPLICATION_PAGE_DETAILS).map(([path, details]) => [
    path,
    pageSeo(path, details),
  ]),
);

export const applicationSeo = {
  hub: applicationSeoByPath["/applications"],
  boilerFeedWater: applicationSeoByPath[
    "/applications/boiler-feed-water-treatment"
  ],
  dealkalisation: applicationSeoByPath["/applications/dealkalisation-resin"],
  dmPlant: applicationSeoByPath["/applications/dm-plant-resin"],
  etpWastewater: applicationSeoByPath[
    "/applications/etp-wastewater-treatment"
  ],
  mixedBedCondensate: applicationSeoByPath[
    "/applications/mixed-bed-condensate-polishing"
  ],
  waterSoftening: applicationSeoByPath["/applications/water-softener-resin"],
};

export default applicationSeo;
