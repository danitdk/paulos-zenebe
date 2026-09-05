/**
 * Central image registry.
 *
 * Static imports mean Next.js knows the intrinsic dimensions at build time and
 * generates a blur placeholder for each file, so every photo on the site can
 * use `placeholder="blur"` without hand-written base64. Data modules reference
 * images by the keys below rather than by path, which keeps the swap to a CMS
 * media library to this one file.
 *
 * All files were graded to a single art direction. See the notes in
 * `docs/assets.md` for provenance and the replacement checklist.
 */

import catFurniture from "@/public/img/cat-furniture.webp"
import catPharma from "@/public/img/cat-pharma.webp"
import catImaging from "@/public/img/cat-imaging.webp"
import catLaboratory from "@/public/img/cat-laboratory.webp"
import catLifeSupport from "@/public/img/cat-lifesupport.webp"
import catMonitors from "@/public/img/cat-monitors.webp"
import catSurgical from "@/public/img/cat-surgical.webp"
import cleanroom from "@/public/img/cleanroom.webp"
import coffeeBeans from "@/public/img/coffee-beans.webp"
import coffeeCherries from "@/public/img/coffee-cherries.webp"
import coffeeDrying from "@/public/img/coffee-drying.webp"
import coffeeSorting from "@/public/img/coffee-sorting.webp"
import coffeeWarehouse from "@/public/img/coffee-warehouse.webp"
import divisionAgri from "@/public/img/division-agri.webp"
import divisionMedical from "@/public/img/division-medical.webp"
import fieldPlough from "@/public/img/field-plough.webp"
import fieldSesame from "@/public/img/field-sesame.webp"
import harvest from "@/public/img/harvest.webp"
import heroColumnAgri from "@/public/img/hero-column-agri.webp"
import heroColumnMedical from "@/public/img/hero-column-medical.webp"
import heroTheatre from "@/public/img/hero-theatre.webp"
import logisticsPort from "@/public/img/logistics-port.webp"
import oilseedsSesame from "@/public/img/oilseeds-sesame.webp"
import processExport from "@/public/img/process-export.webp"
import processInstall from "@/public/img/process-install.webp"
import processService from "@/public/img/process-service.webp"
import processShip from "@/public/img/process-ship.webp"
import processSource from "@/public/img/process-source.webp"
import processSpecify from "@/public/img/process-specify.webp"
import productCouch from "@/public/img/product-couch.webp"
import pulsesChickpea from "@/public/img/pulses-chickpea.webp"
import serviceLab from "@/public/img/service-lab.webp"
import spicesCardamom from "@/public/img/spices-cardamom.webp"
import spicesGinger from "@/public/img/spices-ginger.webp"
import spicesTurmeric from "@/public/img/spices-turmeric.webp"
import warehouseGrain from "@/public/img/warehouse-grain.webp"
import warehouseStore from "@/public/img/warehouse-store.webp"

export const images = {
  // The hero runs two tall columns, one per direction of trade.
  heroColumnAgri,
  heroColumnMedical,
  heroTheatre,
  divisionMedical,
  divisionAgri,
  catMonitors,
  catLaboratory,
  catImaging,
  catSurgical,
  catLifeSupport,
  catFurniture,
  catPharma,
  microscope: serviceLab,
  cleanroom,
  productCouch,
  // Coffee leads the export book, so it leads the imagery.
  coffeeCherries,
  coffeeBeans,
  coffeeDrying,
  coffeeSorting,
  coffeeWarehouse,
  oilseedsSesame,
  pulsesChickpea,
  spicesTurmeric,
  spicesCardamom,
  spicesGinger,
  fieldSesame,
  fieldPlough,
  harvest,
  logisticsPort,
  warehouseGrain,
  warehouseStore,
  serviceLab,
  // The process sequence runs as one monochrome set. Mixing graded colour and
  // graphite inside a single five-card narrative read as unresolved.
  processExport,
  processSpecify,
  processSource,
  processShip,
  processInstall,
  processService,
} as const

export type ImageKey = keyof typeof images

/**
 * Alt text lives with the registry rather than at each call site, so the same
 * photo is always described the same way. Descriptions state what is in frame,
 * not what the section is about.
 */
export const imageAlt: Record<ImageKey, string> = {
  heroColumnAgri: "Workers sorting coffee beans by hand on a raised drying bed",
  heroColumnMedical: "An operating theatre with an operating table and ceiling lights",
  heroTheatre: "An operating theatre with an operating table, ceiling lights and anaesthesia trolley",
  divisionMedical: "A laboratory technician working at a binocular microscope",
  divisionAgri: "A farmer standing beside a pair of oxen ploughing a green field",
  catMonitors: "The screen and controls of a bedside patient monitor",
  catLaboratory: "A clinical chemistry analyser on a laboratory bench",
  catImaging: "The gantry and patient table of a medical imaging scanner",
  catSurgical: "An operating theatre prepared with table, lights and equipment trolleys",
  catLifeSupport: "The control panel and breathing circuit of a mechanical ventilator",
  catFurniture: "A hospital recovery bay with trolleys and bedside equipment",
  catPharma: "Blood sample tubes loaded into a laboratory centrifuge",
  microscope: "A laboratory worker at a microscope",
  cleanroom: "A laboratory cleanroom with a biological safety cabinet",
  productCouch: "A three-section examination couch on a height-adjustable base",
  coffeeCherries: "Ripening coffee cherries on the branch",
  coffeeBeans: "A close view of unroasted green coffee beans",
  coffeeDrying: "Workers spreading coffee across a raised drying bed",
  coffeeSorting: "Workers sorting coffee beans by hand on a raised drying bed",
  coffeeWarehouse: "Stacked sacks of coffee filling an export warehouse",
  oilseedsSesame: "A close view of hulled white sesame seeds",
  pulsesChickpea: "A close view of dried chickpeas",
  spicesTurmeric: "Dried turmeric fingers beside a spoon of ground turmeric",
  spicesCardamom: "A close view of green cardamom pods",
  spicesGinger: "A heap of fresh ginger rhizomes",
  fieldSesame: "A sesame field in flower",
  fieldPlough: "A farmer ploughing red soil behind a pair of oxen",
  harvest: "A farmer reaching into a crop tree during harvest",
  logisticsPort: "Container gantry cranes at a shipping port",
  warehouseGrain: "Stacked jute sacks of grain filling a warehouse bay",
  warehouseStore: "A warehouse aisle stacked with palletised goods",
  serviceLab: "A laboratory worker at a microscope in a district laboratory",
  processExport: "Stacked sacks of coffee filling an export warehouse",
  processSpecify: "A laboratory cleanroom with a biological safety cabinet",
  processSource: "A warehouse aisle stacked with palletised goods",
  processShip: "Container gantry cranes at a shipping port",
  processInstall: "A laboratory worker at a microscope",
  processService: "The control panel and breathing circuit of a mechanical ventilator",
}

export function image(key: ImageKey) {
  return { src: images[key], alt: imageAlt[key] }
}
