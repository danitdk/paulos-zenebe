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

import type { StaticImageData } from "next/image"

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

import warehouseStore from "@/public/img/warehouse-store.webp"
import beBiotechLogo from "@/public/logos/be-biotech.jpg"
import mindrayLogo from "@/public/logos/mindray.jpg"
import empLogo from "@/public/logos/emp.jpg"
import zybioLogo from "@/public/logos/zybio.jpg"
import contecLogo from "@/public/logos/contec.jpg"
import malariaRdtProduct from "@/public/products/malaria-rapid-diagnostic-kit.jpg"
import haematologyReagentProduct from "@/public/products/haematology-reagent-pack.jpg"
import pharmacySupplyProduct from "@/public/products/pharmacy-starter-supply.jpg"
import categoryFurniturePhoto from "@/public/categories/furniture.jpg"
import categoryLifeSupportPhoto from "@/public/categories/family-7.jpg"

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

  // Public path aliases for images located in /public
  "/img/cat-monitors.webp": catMonitors,
  "/img/cat-laboratory.webp": catLaboratory,
  "/img/cat-imaging.webp": catImaging,
  "/img/cat-surgical.webp": catSurgical,
  "/img/cat-lifesupport.webp": catLifeSupport,
  "/img/cat-furniture.webp": catFurniture,
  "/img/cat-pharma.webp": catPharma,
  "/img/product-couch.webp": productCouch,
  "/img/service-lab.webp": serviceLab,
  "/img/cleanroom.webp": cleanroom,

  // Manufacturer partner logos
  beBiotechLogo,
  mindrayLogo,
  empLogo,
  zybioLogo,
  contecLogo,
  "/logos/be-biotech.jpg": beBiotechLogo,
  "/logos/mindray.jpg": mindrayLogo,
  "/logos/emp.jpg": empLogo,
  "/logos/zybio.jpg": zybioLogo,
  "/logos/contec.jpg": contecLogo,

  // Product and category photos
  malariaRdtProduct,
  haematologyReagentProduct,
  pharmacySupplyProduct,
  categoryFurniturePhoto,
  categoryLifeSupportPhoto,
  "/products/malaria-rapid-diagnostic-kit.jpg": malariaRdtProduct,
  "/products/haematology-reagent-pack.jpg": haematologyReagentProduct,
  "/products/pharmacy-starter-supply.jpg": pharmacySupplyProduct,
  "/categories/furniture.jpg": categoryFurniturePhoto,
  "/categories/family-7.jpg": categoryLifeSupportPhoto,
} as const

export type ImageKey = keyof typeof images

/**
 * Public folder paths to ImageKey mapping.
 */
export const imagePaths: Record<string, ImageKey> = {
  "/img/cat-monitors.webp": "catMonitors",
  "/img/cat-laboratory.webp": "catLaboratory",
  "/img/cat-imaging.webp": "catImaging",
  "/img/cat-surgical.webp": "catSurgical",
  "/img/cat-lifesupport.webp": "catLifeSupport",
  "/img/cat-furniture.webp": "catFurniture",
  "/img/cat-pharma.webp": "catPharma",
  "/img/product-couch.webp": "productCouch",
  "/img/service-lab.webp": "serviceLab",
  "/img/cleanroom.webp": "cleanroom",
  "/img/coffee-beans.webp": "coffeeBeans",
  "/img/coffee-cherries.webp": "coffeeCherries",
  "/img/coffee-drying.webp": "coffeeDrying",
  "/img/coffee-sorting.webp": "coffeeSorting",
  "/img/coffee-warehouse.webp": "coffeeWarehouse",
  "/img/division-agri.webp": "divisionAgri",
  "/img/division-medical.webp": "divisionMedical",
  "/img/field-plough.webp": "fieldPlough",
  "/img/field-sesame.webp": "fieldSesame",
  "/img/harvest.webp": "harvest",
  "/img/hero-column-agri.webp": "heroColumnAgri",
  "/img/hero-column-medical.webp": "heroColumnMedical",
  "/img/hero-theatre.webp": "heroTheatre",
  "/img/logistics-port.webp": "logisticsPort",
  "/img/oilseeds-sesame.webp": "oilseedsSesame",
  "/img/pulses-chickpea.webp": "pulsesChickpea",
  "/img/spices-cardamom.webp": "spicesCardamom",
  "/img/spices-ginger.webp": "spicesGinger",
  "/img/spices-turmeric.webp": "spicesTurmeric",

  "/img/warehouse-store.webp": "warehouseStore",
  "/logos/be-biotech.jpg": "beBiotechLogo",
  "/logos/mindray.jpg": "mindrayLogo",
  "/logos/emp.jpg": "empLogo",
  "/logos/zybio.jpg": "zybioLogo",
  "/logos/contec.jpg": "contecLogo",
  "/products/malaria-rapid-diagnostic-kit.jpg": "malariaRdtProduct",
  "/products/haematology-reagent-pack.jpg": "haematologyReagentProduct",
  "/products/pharmacy-starter-supply.jpg": "pharmacySupplyProduct",
  "/categories/furniture.jpg": "categoryFurniturePhoto",
  "/categories/family-7.jpg": "categoryLifeSupportPhoto",
}

/**
 * Alt text lives with the registry rather than at each call site, so the same
 * photo is always described the same way. Descriptions state what is in frame,
 * not what the section is about.
 */
export const imageAlt: Record<string, string> = {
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

  warehouseStore: "A warehouse aisle stacked with palletised goods",
  serviceLab: "A laboratory worker at a microscope in a district laboratory",
  processExport: "Stacked sacks of coffee filling an export warehouse",
  processSpecify: "A laboratory cleanroom with a biological safety cabinet",
  processSource: "A warehouse aisle stacked with palletised goods",
  processShip: "Container gantry cranes at a shipping port",
  processInstall: "A laboratory worker at a microscope",
  processService: "The control panel and breathing circuit of a mechanical ventilator",

  // Public path aliases
  "/img/cat-monitors.webp": "The screen and controls of a bedside patient monitor",
  "/img/cat-laboratory.webp": "A clinical chemistry analyser on a laboratory bench",
  "/img/cat-imaging.webp": "The gantry and patient table of a medical imaging scanner",
  "/img/cat-surgical.webp": "An operating theatre prepared with table, lights and equipment trolleys",
  "/img/cat-lifesupport.webp": "The control panel and breathing circuit of a mechanical ventilator",
  "/img/cat-furniture.webp": "A hospital recovery bay with trolleys and bedside equipment",
  "/img/cat-pharma.webp": "Blood sample tubes loaded into a laboratory centrifuge",
  "/img/product-couch.webp": "A three-section examination couch on a height-adjustable base",
  "/img/service-lab.webp": "A laboratory worker at a microscope in a district laboratory",
  "/img/cleanroom.webp": "A laboratory cleanroom with a biological safety cabinet",

  // Category card background images
  "/categories/monitoring.jpg": "Bedside vital signs and patient monitor setup",
  "/categories/laboratory.jpg": "Clinical laboratory benches, samples, and pipetting",
  "/categories/imaging.jpg": "Radiology room with MRI/CT scanner and patient table",
  "/categories/surgical.jpg": "Clean operating theatre with surgical table and ceiling lights",
  "/categories/furniture.jpg": "Hospital ward room with adjustable clinical bed and furniture",
  "/categories/pharmaceuticals.jpg": "Pharmaceutical vaccine vial and diagnostic injection syringe",
  "/categories/family-7.jpg": "Nebulizer and respiratory life support therapy system",

  // Five stages process background images
  "/stages/export.jpg": "Ethiopian coffee beans in a burlap sack in a warehouse",
  "/stages/specify.jpg": "Hospital architectural planning and room setup blueprint drafting",
  "/stages/ship.jpg": "Container ship at an international cargo port terminal with gantry cranes",
  "/stages/install.jpg": "Biomedical engineers calibrating and testing hospital equipment",
  "/stages/service.jpg": "Medical maintenance engineers servicing a laboratory microscope",

  // Manufacturer partner logos
  beBiotechLogo: "B&E Bio-Tech manufacturer logo",
  mindrayLogo: "Mindray manufacturer logo",
  empLogo: "EMP manufacturer logo",
  zybioLogo: "Zybio manufacturer logo",
  contecLogo: "Contec manufacturer logo",
  "/logos/be-biotech.jpg": "B&E Bio-Tech manufacturer logo",
  "/logos/mindray.jpg": "Mindray manufacturer logo",
  "/logos/emp.jpg": "EMP manufacturer logo",
  "/logos/zybio.jpg": "Zybio manufacturer logo",
  "/logos/contec.jpg": "Contec manufacturer logo",
  malariaRdtProduct: "Malaria rapid antigen diagnostic test kit box, sealed pouches, cassette, buffer bottle, lancets and pipettes",
  haematologyReagentProduct: "5-part haematology analyser 20L diluent cubitainer, lyse, rinse and cleanser bottles with three-level QC vials",
  pharmacySupplyProduct: "Pharmacy consumable supply assortment with nitrile gloves, sterile syringes, IV cannulae, gauze swabs and giving set",
  categoryFurniturePhoto: "Hospital ward room with adjustable clinical bed and furniture",
  categoryLifeSupportPhoto: "Nebulizer and respiratory life support therapy system",
  "/products/malaria-rapid-diagnostic-kit.jpg": "Malaria rapid antigen diagnostic test kit box, sealed pouches, cassette, buffer bottle, lancets and pipettes",
  "/products/haematology-reagent-pack.jpg": "5-part haematology analyser 20L diluent cubitainer, lyse, rinse and cleanser bottles with three-level QC vials",
  "/products/pharmacy-starter-supply.jpg": "Pharmacy consumable supply assortment with nitrile gloves, sterile syringes, IV cannulae, gauze swabs and giving set",
}

export function image(key: ImageKey) {
  return { src: images[key], alt: imageAlt[key] }
}

/**
 * Resolves any image key, public path (e.g. "/img/cat-monitors.webp"),
 * or custom public URL to a Next.js-compatible Image src, alt, and blur placeholder.
 */
export function resolveImage(keyOrPath: string, fallbackAlt = ""): {
  src: StaticImageData | string
  alt: string
  blurDataURL?: string
  placeholder?: "blur" | "empty"
} {
  if (keyOrPath in images) {
    const key = keyOrPath as ImageKey
    const staticImg: StaticImageData = images[key]
    return {
      src: staticImg,
      alt: imageAlt[key] || fallbackAlt,
      blurDataURL: staticImg.blurDataURL,
      placeholder: staticImg.blurDataURL ? "blur" : "empty",
    }
  }

  const mappedKey = imagePaths[keyOrPath]
  if (mappedKey && mappedKey in images) {
    const staticImg: StaticImageData = images[mappedKey]
    return {
      src: staticImg,
      alt: imageAlt[mappedKey] || fallbackAlt,
      blurDataURL: staticImg.blurDataURL,
      placeholder: staticImg.blurDataURL ? "blur" : "empty",
    }
  }

  return {
    src: keyOrPath,
    alt: imageAlt[keyOrPath] || fallbackAlt,
    placeholder: "empty",
  }
}

