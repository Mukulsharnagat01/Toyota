import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "../../config/site";
import {
  BRAND,
  BRAND_ID,
  HOME_URL,
  ORGANIZATION,
  ORGANIZATION_ID,
  WEBSITE,
  WEBSITE_ID,
} from "../siteSchema";

const BLOG_URL = `${SITE_URL}/blog`;
const UPDATED = "2026-12-01";
const UPDATED_LABEL = "1 December 2026";

const guideList = [
  {
    slug: "how-to-select-cation-resin-dm-plant",
    title: "How to Select the Right Cation Resin for Your DM Plant",
  },
  {
    slug: "dm-plant-resin-replacement-guide",
    title: "DM Plant Resin Replacement: When and How to Change Resin",
  },
  {
    slug: "water-softener-not-removing-hardness",
    title: "Why Your Water Softener Stopped Removing Hardness",
  },
  {
    slug: "resin-specifications-explained",
    title: "Total Exchange Capacity, Bead Size & Sieve Analysis Explained",
  },
];

const organization = {
  ...ORGANIZATION,
  name: "Toyota Chemical Industries Pvt. Ltd.",
  alternateName: ["Toyota Chemicals", "Toyota Chemical Industries"],
  brand: { "@id": BRAND_ID },
};

const faqEntries = (items) =>
  items.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  }));

const pageUrl = (slug) => `${BLOG_URL}/${slug}`;
const articleId = (slug, fragment) => `${pageUrl(slug)}#${fragment}`;

const breadcrumb = (slug, title) => ({
  "@type": "BreadcrumbList",
  "@id": articleId(slug, "breadcrumb"),
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: HOME_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Knowledge Hub",
      item: BLOG_URL,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: title,
      item: pageUrl(slug),
    },
  ],
});

const productNode = (path, fragment, name, extra = {}) => ({
  "@type": "Thing",
  "@id": `${SITE_URL}${path}#${fragment}`,
  name,
  url: `${SITE_URL}${path}#${fragment}`,
  ...extra,
});

const articleGraph = (article) => {
  const url = pageUrl(article.slug);
  const webpageId = articleId(article.slug, "webpage");
  const primaryImage = DEFAULT_OG_IMAGE;
  const productNodes = (article.products || []).map((product) =>
    productNode(...product),
  );
  const terms = (article.definedTerms || []).map(([name, description]) => ({
    "@type": "DefinedTerm",
    name,
    description,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": articleId(article.slug, "article"),
        headline: article.headline,
        name: article.title,
        description: article.description,
        url,
        inLanguage: "en-IN",
        mainEntityOfPage: { "@id": webpageId },
        datePublished: article.published,
        dateModified: UPDATED,
        author: {
          "@type": "Organization",
          name: "Toyota Chemical Industries — Technical Team",
          url: `${SITE_URL}/about`,
        },
        publisher: { "@id": ORGANIZATION_ID },
        image: [primaryImage],
        articleSection: article.category,
        ...(article.readingTime
          ? { timeRequired: `PT${article.readingTime}M` }
          : {}),
        keywords: article.keywords,
        about: [
          ...article.about.map((name) => ({ "@type": "Thing", name })),
          ...terms,
        ],
        ...(article.mentions?.length
          ? {
              mentions: article.mentions.map((id) => ({ "@id": id })),
            }
          : {}),
        isPartOf: { "@id": `${BLOG_URL}#webpage` },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url,
        name: article.title,
        description: article.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        breadcrumb: { "@id": articleId(article.slug, "breadcrumb") },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: primaryImage,
        },
      },
      breadcrumb(article.slug, article.breadcrumbTitle),
      ...productNodes,
      BRAND,
      WEBSITE,
      organization,
      {
        "@type": "FAQPage",
        "@id": articleId(article.slug, "faq"),
        isPartOf: { "@id": webpageId },
        mainEntity: faqEntries(article.faqs),
      },
    ],
  };
};

const sharedSocial = (title, description, imageAlt, social = {}) => ({
  ogType: "article",
  ogSiteName: SITE_NAME,
  ogLocale: "en_IN",
  ogTitle: social.ogTitle || title,
  ogDescription: social.ogDescription || description,
  ogImage: {
    url: DEFAULT_OG_IMAGE,
    secureUrl: DEFAULT_OG_IMAGE,
    type: "image/jpeg",
    width: 1200,
    height: 630,
    alt: imageAlt,
  },
  twitter: {
    card: "summary_large_image",
    title: social.twitterTitle || title,
    description: social.twitterDescription || description,
    image: DEFAULT_OG_IMAGE,
    imageAlt,
  },
  language: "en-IN",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
});

const article = (entry) => {
  const canonical = pageUrl(entry.slug);
  const config = {
    ...sharedSocial(entry.title, entry.description, entry.imageAlt, entry),
    title: entry.title,
    description: entry.description,
    canonical,
    canonicalPath: `/blog/${entry.slug}`,
    ogUrl: canonical,
    publishedTime: entry.published,
    modifiedTime: UPDATED,
    articleSection: entry.category,
    articleAuthor: "Toyota Chemical Industries Technical Team",
    jsonLd: articleGraph(entry),
    updatedLabel: UPDATED_LABEL,
  };

  return config;
};

const hubTitle = "Ion Exchange Resin Blog & Guides | Toyota Chemical Industries";
const hubDescription =
  "Toyota Chemical Industries Pvt. Ltd. — engineer-first ion exchange resin guides: DM plant resin selection, softener troubleshooting, TDS specs & regeneration.";
const hubImageAlt = "Ion exchange resin knowledge hub by Toyota Chemical Industries";

const hubGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["CollectionPage", "Blog"],
      "@id": `${BLOG_URL}#webpage`,
      url: BLOG_URL,
      name: hubTitle,
      headline: "Ion Exchange Resin Knowledge Hub",
      description: hubDescription,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      breadcrumb: { "@id": `${BLOG_URL}#breadcrumb` },
      mainEntity: { "@id": `${BLOG_URL}#guides` },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Plant engineers, utilities managers and purchase managers",
      },
      about: [
        { "@type": "Thing", name: "Ion exchange resin selection" },
        {
          "@type": "Thing",
          name: "Ion exchange resin troubleshooting and maintenance",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BLOG_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: HOME_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Knowledge Hub",
          item: BLOG_URL,
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${BLOG_URL}#guides`,
      name: "Ion exchange resin guides",
      numberOfItems: guideList.length,
      itemListElement: guideList.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: pageUrl(guide.slug),
        name: guide.title,
      })),
    },
    WEBSITE,
    organization,
  ],
};

export const blogHubSeo = {
  ...sharedSocial(hubTitle, hubDescription, hubImageAlt),
  ogType: "website",
  ogTitle: "Ion Exchange Resin Knowledge Hub | Toyota Chemical Industries",
  ogDescription:
    "Engineer-first guides on selecting, running and troubleshooting ion exchange resins — DM plants, softeners, specifications and regeneration.",
  title: hubTitle,
  description: hubDescription,
  canonical: BLOG_URL,
  canonicalPath: "/blog",
  ogUrl: BLOG_URL,
  twitter: {
    card: "summary_large_image",
    title: "Ion Exchange Resin Knowledge Hub | Toyota Chemical Industries",
    description: "Practical guides for plant engineers and purchase managers.",
    image: DEFAULT_OG_IMAGE,
    imageAlt: hubImageAlt,
  },
  jsonLd: hubGraph,
};

const cationProducts = [
  ["/products/cation-exchange-resins", "c-100-h", "AGRION C-100 H"],
  ["/products/cation-exchange-resins", "c-100-na", "AGRION C-100 Na"],
  ["/products/cation-exchange-resins", "wc-50", "AGRION WC-50"],
  ["/products/cation-exchange-resins", "c-100-mp", "AGRION C-100 MP"],
  ["/products/anion-exchange-resins", "a-400", "AGRION A-400"],
  ["/products/mixed-bed-resins", "mb-1151", "AGRION MB-1151"],
];

const articles = {
  "how-to-select-cation-resin-dm-plant": article({
    slug: "how-to-select-cation-resin-dm-plant",
    title: "Select Cation Resin for DM Plant | Toyota Chemical Industries",
    headline: "How to select the right cation resin for your DM plant",
    breadcrumbTitle: "How to Select Cation Resin for a DM Plant",
    description:
      "Toyota Chemical Industries guide: how to select cation resin for a DM plant — feedwater, SAC vs WAC, capacity, bead size, bed sizing and the right grade.",
    category: "Selection guide",
    published: "2026-01-12",
    readingTime: 7,
    imageAlt: "Amber strong acid cation resin beads for DM plant service",
    ogTitle: "How to Select the Right Cation Resin for Your DM Plant",
    ogDescription:
      "Feedwater, SAC vs WAC, the three specs that decide the grade, bed sizing and common mistakes — a plant engineer’s guide from Toyota Chemical Industries.",
    twitterTitle: "How to Select the Right Cation Resin for Your DM Plant",
    twitterDescription:
      "SAC vs WAC, capacity, bead size, bed sizing and the right grade — a plant engineer’s guide.",
    keywords: [
      "cation resin for DM plant",
      "how to select cation resin",
      "strong acid cation resin",
      "weak acid cation resin",
      "DM plant resin",
      "total exchange capacity",
      "bead size",
    ],
    about: ["Cation exchange resin selection", "Demineralisation (DM) plant"],
    products: cationProducts,
    mentions: cationProducts.map(
      ([path, fragment]) => `${SITE_URL}${path}#${fragment}`,
    ),
    faqs: [
      [
        "Which cation resin is used in a DM plant?",
        "A strong acid cation resin in the hydrogen form — for example AGRION C-100 H. On high-alkalinity feedwater, a weak acid cation resin (AGRION WC-50) is added ahead of it to cut acid consumption.",
      ],
      [
        "How do I size the cation stage?",
        "Size it on total cations (hardness plus sodium and potassium), not hardness alone, using the resin’s total exchange capacity to set run length and vessel volume.",
      ],
      [
        "What is the difference between DM cation and softener resin?",
        "Both are strong acid cation resins, but the DM cation stage runs in the hydrogen form and the softener runs in the sodium form. Ordering the wrong form means an unnecessary conversion.",
      ],
      [
        "Can I match my current cation resin without naming the brand?",
        "Yes. Match on ionic form, total exchange capacity and bead size — or share your current TDS — and we’ll confirm the equivalent AGRION grade for your DM plant cation stage.",
      ],
      [
        "Does free chlorine affect cation resin for DM plant use?",
        "Yes. Free chlorine and other oxidants slowly attack the resin’s crosslinked structure, causing capacity loss and bead breakdown. Remove chlorine upstream to protect the life of the cation resin in your DM plant.",
      ],
      [
        "How long does a DM plant cation charge last?",
        "Run within its rated conditions and regenerated consistently, a cation resin for DM plant service lasts several years. Fouling, oxidant attack or physical breakdown shorten it — rising conductivity or sodium leakage signals a change is due.",
      ],
    ],
  }),
  "dm-plant-resin-replacement-guide": article({
    slug: "dm-plant-resin-replacement-guide",
    title: "DM Plant Resin Replacement Guide | Toyota Chemical Industries",
    headline: "DM plant resin replacement: when and how to change resin",
    breadcrumbTitle: "DM Plant Resin Replacement Guide",
    description:
      "Toyota Chemical Industries guide to DM plant resin replacement — signs a change is due, regenerate or replace, top-up vs full change and planning the job.",
    category: "Maintenance guide",
    published: "2026-01-20",
    readingTime: 8,
    imageAlt: "DM plant ion exchange vessels due for a resin replacement",
    ogTitle: "DM Plant Resin Replacement: When and How to Change Resin",
    ogDescription:
      "The signs a resin change is due, how to test before you replace, top-up vs full change, and a step-by-step plan — from Toyota Chemical Industries.",
    twitterTitle: "DM Plant Resin Replacement: When and How to Change Resin",
    twitterDescription:
      "Signs a change is due, regenerate or replace, top-up vs full change — a plant engineer’s guide.",
    keywords: [
      "DM plant resin replacement",
      "when to replace DM plant resin",
      "ion exchange resin replacement",
      "regenerate or replace resin",
      "resin top-up",
      "DM plant resin change procedure",
      "resin life",
    ],
    about: [
      "Ion exchange resin replacement",
      "Demineralisation (DM) plant maintenance",
    ],
    products: [
      ["/products/cation-exchange-resins", "c-100-h", "AGRION C-100 H"],
      ["/products/anion-exchange-resins", "a-400", "AGRION A-400"],
      ["/products/mixed-bed-resins", "mb-1151", "AGRION MB-1151"],
    ],
    mentions: [
      `${SITE_URL}/products/cation-exchange-resins#c-100-h`,
      `${SITE_URL}/products/anion-exchange-resins#a-400`,
      `${SITE_URL}/products/mixed-bed-resins#mb-1151`,
    ],
    faqs: [
      [
        "How often does DM plant resin need replacing?",
        "Run within its rated conditions and regenerated consistently, a charge lasts several years. Oxidation, fouling or osmotic shock shorten that. The trigger for a DM plant resin replacement is a sustained trend of shorter runs, rising conductivity and higher regenerant use that regeneration no longer corrects.",
      ],
      [
        "How do I know whether to regenerate or replace?",
        "Give the bed a full, correct regeneration. If capacity and outlet quality recover, the resin was exhausted — just regenerate. If runs stay short and leakage stays high, the resin has degraded and a DM plant resin replacement is due.",
      ],
      [
        "Do I replace the cation and anion resin together?",
        "Not necessarily. The two beds age differently — the anion often faster, due to organic fouling. Test each separately and replace only what needs it.",
      ],
      [
        "How long does a resin change take?",
        "A single vessel change is usually a few hours — isolate, remove spent resin, load and backwash the new charge, condition and regenerate, then verify. Planned into maintenance, it need not disrupt production.",
      ],
      [
        "Can I match my current resin for the replacement?",
        "Yes. Match on ionic form, total exchange capacity and bead size, or share your current TDS, and we’ll confirm the equivalent AGRION grade — no competitor brand name required.",
      ],
      [
        "How can I make the next charge last longer?",
        "Remove oxidants and control fouling upstream, regenerate consistently, and trend your outlet numbers so the next DM plant resin replacement is planned rather than forced.",
      ],
    ],
  }),
  "water-softener-not-removing-hardness": article({
    slug: "water-softener-not-removing-hardness",
    title: "Water Softener Not Removing Hardness | Toyota Chemical Industries",
    headline: "Why your water softener stopped removing hardness",
    breadcrumbTitle: "Water Softener Not Removing Hardness",
    description:
      "Toyota Chemical Industries guide: water softener not removing hardness? Find the cause — regeneration, salt bridge, iron, chlorine, channelling — and the fix.",
    category: "Troubleshooting guide",
    published: "2026-01-27",
    readingTime: 8,
    imageAlt: "Softened water flowing beside amber water softener resin beads",
    ogTitle: "Why Your Water Softener Stopped Removing Hardness",
    ogDescription:
      "Salt bridge, brine faults, iron, chlorine or channelling? A symptom-to-cause table and step-by-step fix from Toyota Chemical Industries.",
    twitterTitle: "Why Your Water Softener Stopped Removing Hardness",
    twitterDescription:
      "Find the cause and the fix — a plant engineer’s softener troubleshooting guide.",
    keywords: [
      "water softener not removing hardness",
      "water softener not working",
      "softener hardness leakage",
      "industrial water softener troubleshooting",
      "softener regeneration problems",
      "salt bridge in brine tank",
      "softener resin replacement",
    ],
    about: [
      "Industrial water softener troubleshooting",
      "Water softening with ion exchange resin",
    ],
    products: [
      [
        "/products/water-softener-resins",
        "c-60",
        "AGRION C-60",
        { category: "Water softener resin" },
      ],
      [
        "/products/water-softener-resins",
        "c-80",
        "AGRION C-80",
        { category: "Water softener resin" },
      ],
    ],
    mentions: [
      `${SITE_URL}/products/water-softener-resins#c-60`,
      `${SITE_URL}/products/water-softener-resins#c-80`,
    ],
    faqs: [
      [
        "Why is my water softener not removing hardness?",
        "Most often the softener is not regenerating properly — no salt, a salt bridge, a stuck brine valve or wrong timing. Other common causes are iron or organic fouling, chlorine degradation of the resin, channelling in the bed, or simply exhausted resin. Check regeneration first, then feedwater, then the resin condition.",
      ],
      [
        "Can I fix a softener without replacing the resin?",
        "Very often, yes. Regeneration faults, salt bridges, channelling and light fouling are all fixable without new resin. Replacement is only needed when the resin is chlorine-degraded, heavily fouled or genuinely exhausted.",
      ],
      [
        "Does iron damage softener resin?",
        "Iron precipitates coat the beads and block exchange, and brine will not fully remove it. Light iron fouling can sometimes be cleaned; heavy fouling means a resin change. Upstream iron removal prevents it recurring.",
      ],
      [
        "Why does chlorine ruin softener resin?",
        "Free chlorine attacks the resin’s crosslinked structure, cutting capacity and breaking beads into fines. A chlorine-degraded softener will show a water softener not removing hardness even with perfect regeneration, and the resin must be replaced. Remove chlorine upstream to prevent it.",
      ],
      [
        "How do I know if the resin is exhausted or just needs regenerating?",
        "Give it a full, correct regeneration. If soft water returns, it was just exhausted. If hardness still breaks through early, the resin is degraded or fouled and a change is due — a resin sample analysis confirms it.",
      ],
      [
        "Which softening resin should I use as a replacement?",
        "A sodium-form strong acid cation grade — a standard grade for normal feedwater, or a higher-crosslink grade for harder water, higher temperatures or heavier cycling. Share your water and we’ll confirm the grade and its TDS.",
      ],
    ],
  }),
  "resin-specifications-explained": article({
    slug: "resin-specifications-explained",
    title: "Ion Exchange Resin Specifications | Toyota Chemical Industries",
    headline: "Total exchange capacity, bead size & sieve analysis explained",
    breadcrumbTitle: "Ion Exchange Resin Specifications Explained",
    description:
      "Toyota Chemical Industries explains ion exchange resin specifications — total exchange capacity, bead size, sieve analysis and uniformity coefficient.",
    category: "Technical explainer",
    published: "2026-02-03",
    readingTime: 9,
    imageAlt: "Amber ion exchange resin beads used to explain resin specifications",
    ogTitle:
      "Total Exchange Capacity, Bead Size & Sieve Analysis Explained",
    ogDescription:
      "The three ion exchange resin specifications every engineer checks first — and how to use them to compare grades, from Toyota Chemical Industries.",
    twitterTitle:
      "Total Exchange Capacity, Bead Size & Sieve Analysis Explained",
    twitterDescription: "The three resin specs that decide a grade — explained for plant engineers.",
    keywords: [
      "ion exchange resin specifications",
      "total exchange capacity of ion exchange resin",
      "ion exchange resin bead size",
      "sieve analysis of ion exchange resin",
      "uniformity coefficient of resin",
      "effective size of resin",
      "total vs operating capacity",
      "how to compare resin grades",
    ],
    about: ["Ion exchange resin specifications"],
    definedTerms: [
      [
        "Total exchange capacity",
        "The maximum amount of ions an ion exchange resin can exchange per unit volume or weight.",
      ],
      [
        "Bead size",
        "The particle-size range of the resin beads, which influences flow, pressure drop and exchange kinetics.",
      ],
      [
        "Sieve analysis",
        "A measured distribution of resin bead sizes obtained by screening the resin through standard mesh sizes.",
      ],
      [
        "Uniformity coefficient",
        "The ratio of the 60%-passing particle size to the 10%-passing particle size.",
      ],
    ],
    products: [
      [
        "/products/cation-exchange-resins",
        "c-100-h",
        "AGRION C-100 H",
        {
          category: "Cation exchange resin",
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Ionic form",
              value: "Hydrogen",
            },
            {
              "@type": "PropertyValue",
              name: "Total exchange capacity",
              value: "1.8 meq/ml",
            },
            {
              "@type": "PropertyValue",
              name: "Particle size range",
              value: "0.3–1.2 mm",
            },
          ],
        },
      ],
    ],
    mentions: [`${SITE_URL}/products/cation-exchange-resins#c-100-h`],
    faqs: [
      [
        "What are the most important ion exchange resin specifications?",
        "Total exchange capacity, bead (particle) size and sieve analysis — they answer how much work the resin can do, how it behaves hydraulically, and how consistent that behaviour is. Everything else on the datasheet supports these three.",
      ],
      [
        "What is the difference between total and operating exchange capacity?",
        "Total exchange capacity is the resin’s theoretical maximum; operating capacity is what you actually get at your regeneration level, and it is always lower. Size your bed on operating capacity.",
      ],
      [
        "What does the uniformity coefficient tell me?",
        "It is the ratio of the 60%-passing size to the 10%-passing size, from the sieve analysis. A value near 1.0 means a very uniform bead — more even flow, lower pressure drop and more predictable performance. A higher value means a wider size spread.",
      ],
      [
        "Why does bead size matter?",
        "Too fine raises pressure drop and loses fines; too coarse slows kinetics and raises leakage. The right bead size, with a tight uniformity coefficient, balances low pressure drop and fast exchange.",
      ],
      [
        "Can I use specifications to match my current resin?",
        "Yes — that is the most reliable way. Match ionic form, exchange capacity and bead/effective size, or share your current TDS, and we’ll confirm the equivalent AGRION grade without needing a brand name.",
      ],
      [
        "Where do I find these specifications?",
        "On the resin’s technical data sheet (TDS). Request the TDS for any AGRION grade, and see how to read a resin TDS for the full sheet.",
      ],
    ],
  }),
};

export const blogSeoByPath = {
  "/blog": blogHubSeo,
  ...Object.fromEntries(
    Object.entries(articles).map(([slug, seo]) => [`/blog/${slug}`, seo]),
  ),
};

export const blogPostSeoBySlug = articles;

export const BLOG_UPDATED_LABEL = UPDATED_LABEL;

export const BLOG_ITEM_LIST = guideList;
