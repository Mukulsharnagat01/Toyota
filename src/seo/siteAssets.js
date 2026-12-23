import { SITE_URL } from "../config/site";
import logo from "../assets/toyota logo.png";
import cation from "../assets/images/cation exchange resin.jpg";
import anion from "../assets/images/anion-exchange-resins.jpg";
import mixedBed from "../assets/images/mixed-bed-resins.jpg";
import waterSoftener from "../assets/images/water softner resin.jpg";
import specialty from "../assets/images/speciality resin.jpg";
import manoj from "../assets/images/directors/manoj-g-oza.png";
import kumar from "../assets/images/directors/kumar-s-oza.png";
import pariksheet from "../assets/images/directors/pariksheet-m-oza.png";
import dmPlant from "../assets/images/generated/dm-plant-resin-system.png";
import waterSoftening from "../assets/images/generated/water-softening-system.png";
import mixedBedPolishing from "../assets/images/generated/mixed-bed-condensate-polishing.png";
import boilerFeed from "../assets/images/generated/boiler-feed-water-treatment.png";
import dealkalisation from "../assets/images/generated/dealkalisation-process.png";
import wastewater from "../assets/images/generated/wastewater-zld-treatment.png";

function assetUrl(asset) {
  const source = typeof asset === "string" ? asset : asset?.src;
  if (!source) throw new Error("A local SEO image asset has no source URL.");
  return new URL(source, SITE_URL).href;
}

export const SITE_ASSETS = {
  logo: assetUrl(logo),
  directors: {
    manoj: assetUrl(manoj),
    kumar: assetUrl(kumar),
    pariksheet: assetUrl(pariksheet),
  },
  products: {
    cation: assetUrl(cation),
    anion: assetUrl(anion),
    mixedBed: assetUrl(mixedBed),
    waterSoftener: assetUrl(waterSoftener),
    specialty: assetUrl(specialty),
  },
  applications: {
    dmPlant: assetUrl(dmPlant),
    waterSoftening: assetUrl(waterSoftening),
    mixedBedPolishing: assetUrl(mixedBedPolishing),
    boilerFeed: assetUrl(boilerFeed),
    dealkalisation: assetUrl(dealkalisation),
    wastewater: assetUrl(wastewater),
  },
};
