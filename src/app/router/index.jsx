"use client";

import dynamic from "next/dynamic";

import { INDUSTRY_PATH, PRODUCT_PATH } from "../../config/routes";
import MainLayout from "../../components/layout/MainLayout";

const About = dynamic(() => import("../../site-pages/About/About"));
const Servicearea = dynamic(() => import("../../site-pages/About/Servicearea"));
const Applications = dynamic(
  () => import("../../site-pages/Applications/Applications"),
);
const BoilerFeedWater = dynamic(
  () => import("../../site-pages/Applications/BoilerFeedWater"),
);
const DealkalisationResin = dynamic(
  () => import("../../site-pages/Applications/DealkalisationResign"),
);
const DMPlantResin = dynamic(
  () => import("../../site-pages/Applications/DMPlantresign"),
);
const MixedBedCondensatePolishing = dynamic(
  () => import("../../site-pages/Applications/MixedBedCondensate"),
);
const ETPWastewaterTreatment = dynamic(
  () => import("../../site-pages/Applications/WasteWater"),
);
const WaterSoftening = dynamic(
  () => import("../../site-pages/Applications/WaterSoftening"),
);
const Blog = dynamic(() => import("../../site-pages/Blog/Blog"));
const BlogPost = dynamic(() => import("../../site-pages/Blog/BlogPost"));
const Contact = dynamic(() => import("../../site-pages/Contact/Contact"));
const Home = dynamic(() => import("../../site-pages/Home/Home"));
const ChemicalIndustries = dynamic(
  () => import("../../site-pages/Industries/Chemical"),
);
const FoodBeverage = dynamic(
  () => import("../../site-pages/Industries/Foodbeverages"),
);
const Industries = dynamic(() => import("../../site-pages/Industries/Industries"));
const PaperPulp = dynamic(() => import("../../site-pages/Industries/Paperpup"));
const PowerThermalPlants = dynamic(
  () => import("../../site-pages/Industries/Powerthermalplant"),
);
const SugarProcessing = dynamic(
  () => import("../../site-pages/Industries/Sugar"),
);
const TextileDye = dynamic(() => import("../../site-pages/Industries/Textile"));
const LegalNotice = dynamic(() =>
  import("../../site-pages/Info/InfoPages").then((module) => module.LegalNotice),
);
const Partners = dynamic(() =>
  import("../../site-pages/Info/InfoPages").then((module) => module.Partners),
);
const PrivacyPolicy = dynamic(() =>
  import("../../site-pages/Info/InfoPages").then((module) => module.PrivacyPolicy),
);
const Resources = dynamic(() =>
  import("../../site-pages/Info/InfoPages").then((module) => module.Resources),
);
const Sustainability = dynamic(() =>
  import("../../site-pages/Info/InfoPages").then((module) => module.Sustainability),
);
const NotFound = dynamic(() => import("../../site-pages/NotFound/NotFound"));
const Anion = dynamic(() => import("../../site-pages/Products/Anion"));
const Cation = dynamic(() => import("../../site-pages/Products/Cationanion"));
const Mixedbed = dynamic(() => import("../../site-pages/Products/Mixedbed"));
const Product = dynamic(() => import("../../site-pages/Products/Product"));
const Specialty = dynamic(() => import("../../site-pages/Products/Specialty"));
const Watersoftener = dynamic(
  () => import("../../site-pages/Products/Watersoftener"),
);
const QualityCertificate = dynamic(
  () => import("../../site-pages/Quality/QualityCertificate"),
);

const PAGE_BY_PATH = {
  "/": Home,
  "/about": About,
  "/manufacturers-in-india": About,
  "/service-area": Servicearea,
  "/contact": Contact,
  "/products": Product,
  [PRODUCT_PATH.cation]: Cation,
  [PRODUCT_PATH.anion]: Anion,
  [PRODUCT_PATH.mixedBed]: Mixedbed,
  [PRODUCT_PATH.waterSoftener]: Watersoftener,
  [PRODUCT_PATH.specialty]: Specialty,
  "/blog": Blog,
  "/applications": Applications,
  "/applications/water-softener-resin": WaterSoftening,
  "/applications/boiler-feed-water-treatment": BoilerFeedWater,
  "/applications/dm-plant-resin": DMPlantResin,
  "/applications/mixed-bed-condensate-polishing": MixedBedCondensatePolishing,
  "/applications/dealkalisation-resin": DealkalisationResin,
  "/applications/etp-wastewater-treatment": ETPWastewaterTreatment,
  "/applications/ultrapure-water": Applications,
  "/industries": Industries,
  [INDUSTRY_PATH.chemical]: ChemicalIndustries,
  [INDUSTRY_PATH.foodBeverage]: FoodBeverage,
  [INDUSTRY_PATH.paperPulp]: PaperPulp,
  [INDUSTRY_PATH.powerThermal]: PowerThermalPlants,
  [INDUSTRY_PATH.sugarRefinery]: SugarProcessing,
  [INDUSTRY_PATH.textile]: TextileDye,
  "/partners": Partners,
  "/resources": Resources,
  "/quality-compliance": QualityCertificate,
  "/sustainability": Sustainability,
  "/legal-notice": LegalNotice,
  "/privacy-policy": PrivacyPolicy,
};

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export default function AppRouter({ pathname: currentPath }) {
  const pathname = normalizePath(currentPath);
  const isBlogPost = /^\/blog\/[^/]+$/.test(pathname);
  const Page =
    PAGE_BY_PATH[pathname] || (isBlogPost ? BlogPost : NotFound);
  const slug = isBlogPost ? pathname.slice("/blog/".length) : undefined;

  return (
    <MainLayout>
      <Page
        {...(Page === About ? { pathname } : {})}
        {...(slug ? { slug } : {})}
      />
    </MainLayout>
  );
}
