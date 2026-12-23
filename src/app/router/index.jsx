"use client";

import About from "../../site-pages/About/About";
import Servicearea from "../../site-pages/About/Servicearea";
import Applications from "../../site-pages/Applications/Applications";
import BoilerFeedWater from "../../site-pages/Applications/BoilerFeedWater";
import DealkalisationResin from "../../site-pages/Applications/DealkalisationResign";
import DMPlantResin from "../../site-pages/Applications/DMPlantresign";
import MixedBedCondensatePolishing from "../../site-pages/Applications/MixedBedCondensate";
import ETPWastewaterTreatment from "../../site-pages/Applications/WasteWater";
import WaterSoftening from "../../site-pages/Applications/WaterSoftening";
import Blog from "../../site-pages/Blog/Blog";
import BlogPost from "../../site-pages/Blog/BlogPost";
import Contact from "../../site-pages/Contact/Contact";
import Home from "../../site-pages/Home/Home";
import ChemicalIndustries from "../../site-pages/Industries/Chemical";
import FoodBeverage from "../../site-pages/Industries/Foodbeverages";
import Industries from "../../site-pages/Industries/Industries";
import PaperPulp from "../../site-pages/Industries/Paperpup";
import PowerThermalPlants from "../../site-pages/Industries/Powerthermalplant";
import SugarProcessing from "../../site-pages/Industries/Sugar";
import TextileDye from "../../site-pages/Industries/Textile";
import {
  LegalNotice,
  Partners,
  PrivacyPolicy,
  Resources,
  Sustainability,
} from "../../site-pages/Info/InfoPages";
import NotFound from "../../site-pages/NotFound/NotFound";
import Anion from "../../site-pages/Products/Anion";
import Cation from "../../site-pages/Products/Cationanion";
import Mixedbed from "../../site-pages/Products/Mixedbed";
import Product from "../../site-pages/Products/Product";
import Specialty from "../../site-pages/Products/Specialty";
import Watersoftener from "../../site-pages/Products/Watersoftener";
import QualityCertificate from "../../site-pages/Quality/QualityCertificate";
import { INDUSTRY_PATH, PRODUCT_PATH } from "../../config/routes";
import MainLayout from "../../components/layout/MainLayout";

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
