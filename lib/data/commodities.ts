/**
 * ============================================================================
 *  DEMO EXPORT COMMODITY DATA
 * ----------------------------------------------------------------------------
 *  Crops, growing regions and packaging reflect what Ethiopia actually exports
 *  and how it is traded. Purity, moisture, screen size and cupping figures
 *  follow standard Ethiopian export grades but are indicative here: real values
 *  are agreed per contract and confirmed by the inspection certificate.
 *
 *  Coffee leads the list because it leads the business. The company profile
 *  names coffee first among the exports, and coffee is what earns most of the
 *  currency the import side runs on.
 * ============================================================================
 */

import type { Commodity } from "./types"

export const commodities: Commodity[] = [
  /* ----------------------------------------------------------------- coffee */
  {
    slug: "yirgacheffe-washed",
    name: "Yirgacheffe, washed",
    tradeName: "Coffea arabica, Yirgacheffe washed",
    group: "Coffee",
    origin: "Gedeo zone, southern Ethiopia",
    season: "Ships December to June",
    image: "coffeeCherries",
    spec: [
      { label: "Grade", value: "Grade 1 and 2" },
      { label: "Processing", value: "Fully washed, sun dried on raised beds" },
      { label: "Screen size", value: "15 and above" },
      { label: "Moisture", value: "11.5 percent maximum" },
      { label: "Defects", value: "0 to 3 full defects per 300 g at Grade 1" },
      { label: "Cup profile", value: "Floral and citric, tea-like body" },
    ],
    packaging: "60 kg jute bags, GrainPro liners on specialty lots",
    capacity: "The reference Ethiopian washed coffee for specialty roasters",
  },
  {
    slug: "sidama-washed",
    name: "Sidama, washed",
    tradeName: "Coffea arabica, Sidama washed",
    group: "Coffee",
    origin: "Sidama region, southern Ethiopia",
    season: "Ships December to June",
    image: "coffeeSorting",
    spec: [
      { label: "Grade", value: "Grade 2" },
      { label: "Processing", value: "Fully washed" },
      { label: "Screen size", value: "14 and above" },
      { label: "Moisture", value: "11.5 percent maximum" },
      { label: "Defects", value: "4 to 12 full defects per 300 g" },
      { label: "Cup profile", value: "Sweet citrus, balanced acidity" },
    ],
    packaging: "60 kg jute bags",
    capacity: "Volume washed lots for blending and single origin",
  },
  {
    slug: "guji-natural",
    name: "Guji, natural",
    tradeName: "Coffea arabica, Guji natural",
    group: "Coffee",
    origin: "Guji zone, Oromia",
    season: "Ships January to June",
    image: "coffeeDrying",
    spec: [
      { label: "Grade", value: "Grade 1 and 3" },
      { label: "Processing", value: "Natural, dried in cherry on raised beds" },
      { label: "Screen size", value: "15 and above" },
      { label: "Moisture", value: "11.5 percent maximum" },
      { label: "Cup profile", value: "Berry and stone fruit, heavy body" },
    ],
    packaging: "60 kg jute bags, GrainPro liners on specialty lots",
    capacity: "Naturals for roasters buying on cup score rather than screen",
  },
  {
    slug: "limu-washed",
    name: "Limu, washed",
    tradeName: "Coffea arabica, Limu washed",
    group: "Coffee",
    origin: "Limu and Jimma, Oromia",
    season: "Ships December to May",
    image: "coffeeBeans",
    spec: [
      { label: "Grade", value: "Grade 2" },
      { label: "Processing", value: "Fully washed" },
      { label: "Screen size", value: "14 and above" },
      { label: "Moisture", value: "11.5 percent maximum" },
      { label: "Cup profile", value: "Winey, spiced, medium body" },
    ],
    packaging: "60 kg jute bags",
    capacity: "Steady-volume washed origin for commercial roasting",
  },

  /* --------------------------------------------------------------- oilseeds */
  {
    slug: "sesame-humera",
    name: "Humera sesame",
    tradeName: "Sesamum indicum, Humera type",
    group: "Oilseeds",
    origin: "Humera and Metema, Tigray and Amhara",
    season: "Ships December to April",
    image: "oilseedsSesame",
    spec: [
      { label: "Purity", value: "99.5 percent minimum" },
      { label: "Moisture", value: "6 percent maximum" },
      { label: "Admixture", value: "0.5 percent maximum" },
      { label: "Oil content", value: "50 percent minimum" },
      { label: "Free fatty acid", value: "2 percent maximum" },
    ],
    packaging: "50 kg polypropylene bags, about 25 MT per twenty-foot container",
    capacity: "Whitish, sweet and prized for confectionery and tahini",
  },
  {
    slug: "sesame-wollega",
    name: "Wollega sesame",
    tradeName: "Sesamum indicum, Wollega type",
    group: "Oilseeds",
    origin: "East and West Wollega, Oromia",
    season: "Ships January to May",
    image: "fieldSesame",
    spec: [
      { label: "Purity", value: "98 percent minimum" },
      { label: "Moisture", value: "7 percent maximum" },
      { label: "Admixture", value: "2 percent maximum" },
      { label: "Oil content", value: "48 percent minimum" },
      { label: "Colour", value: "Mixed, reddish to brown" },
    ],
    packaging: "50 kg polypropylene bags, about 25 MT per twenty-foot container",
    capacity: "Higher oil yield, bought mainly for crushing",
  },
  {
    slug: "niger-seed",
    name: "Niger seed",
    tradeName: "Guizotia abyssinica",
    group: "Oilseeds",
    origin: "Gondar and Gojjam, Amhara",
    season: "Ships December to March",
    image: "fieldSesame",
    spec: [
      { label: "Purity", value: "98 percent minimum" },
      { label: "Moisture", value: "8 percent maximum" },
      { label: "Oil content", value: "38 to 42 percent" },
      { label: "Foreign matter", value: "2 percent maximum" },
    ],
    packaging: "50 kg polypropylene bags, about 22 MT per twenty-foot container",
    capacity: "Edible oil crushing and premium bird feed",
  },
  {
    slug: "soybean",
    name: "Soybean",
    tradeName: "Glycine max",
    group: "Oilseeds",
    origin: "Pawe and Assosa, Benishangul-Gumuz",
    season: "Ships January to April",
    image: "pulsesChickpea",
    spec: [
      { label: "Purity", value: "99 percent minimum" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Protein", value: "36 percent minimum" },
      { label: "Damaged grain", value: "2 percent maximum" },
    ],
    packaging: "50 kg polypropylene bags or bulk, about 25 MT per twenty-foot container",
    capacity: "Crushing, feed milling and food processing",
  },

  /* ----------------------------------------------------------------- pulses */
  {
    slug: "chickpea-kabuli",
    name: "Kabuli chickpea",
    tradeName: "Cicer arietinum, kabuli",
    group: "Pulses",
    origin: "Shewa and Gojjam highlands",
    season: "Ships February to June",
    image: "pulsesChickpea",
    spec: [
      { label: "Sizing", value: "Screened at 7, 8 and 9 mm" },
      { label: "Purity", value: "99 percent minimum" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Broken", value: "1 percent maximum" },
      { label: "Colour", value: "Cream to light beige" },
    ],
    packaging: "25 and 50 kg bags, about 25 MT per twenty-foot container",
    capacity: "Canning, hummus and retail packing",
  },
  {
    slug: "red-kidney-bean",
    name: "Red kidney bean",
    tradeName: "Phaseolus vulgaris",
    group: "Pulses",
    origin: "Rift Valley and East Shewa",
    season: "Ships January to May",
    image: "pulsesChickpea",
    spec: [
      { label: "Purity", value: "99 percent minimum" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Broken and damaged", value: "1.5 percent maximum" },
      { label: "Count", value: "About 260 to 290 seeds per 100 g" },
    ],
    packaging: "50 kg polypropylene bags, about 25 MT per twenty-foot container",
    capacity: "Canning and retail packing",
  },
  {
    slug: "white-pea-bean",
    name: "White pea bean",
    tradeName: "Phaseolus vulgaris, navy type",
    group: "Pulses",
    origin: "East Shewa and Arsi, Oromia",
    season: "Ships January to May",
    image: "pulsesChickpea",
    spec: [
      { label: "Purity", value: "99.5 percent minimum" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Broken", value: "1 percent maximum" },
      { label: "Count", value: "About 500 to 550 seeds per 100 g" },
    ],
    packaging: "50 kg polypropylene bags, about 25 MT per twenty-foot container",
    capacity: "The canning trade's baked-bean grade",
  },
  {
    slug: "green-mung-bean",
    name: "Green mung bean",
    tradeName: "Vigna radiata",
    group: "Pulses",
    origin: "North Shewa and Wollo",
    season: "Ships February to June",
    image: "pulsesChickpea",
    spec: [
      { label: "Purity", value: "99 percent minimum" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Admixture", value: "1 percent maximum" },
      { label: "Germination", value: "95 percent minimum on sprouting grade" },
    ],
    packaging: "25 and 50 kg bags, about 25 MT per twenty-foot container",
    capacity: "Sprouting, milling and retail packing",
  },

  /* ----------------------------------------------------------------- spices */
  {
    slug: "korarima",
    name: "Korarima",
    tradeName: "Aframomum corrorima, Ethiopian cardamom",
    group: "Spices",
    origin: "Kaffa, Sheka and Bench Maji, southwest forest",
    season: "Ships November to February",
    image: "spicesCardamom",
    spec: [
      { label: "Form", value: "Whole dried pods, or seed" },
      { label: "Moisture", value: "12 percent maximum" },
      { label: "Foreign matter", value: "1 percent maximum" },
      { label: "Volatile oil", value: "1.5 percent minimum" },
    ],
    packaging: "25 kg jute or polypropylene bags",
    capacity: "The defining spice in berbere and Ethiopian cooking",
  },
  {
    slug: "black-cumin",
    name: "Black cumin",
    tradeName: "Nigella sativa",
    group: "Spices",
    origin: "Gojjam and Gondar, Amhara",
    season: "Ships December to April",
    image: "spicesCardamom",
    spec: [
      { label: "Purity", value: "99 percent minimum" },
      { label: "Moisture", value: "8 percent maximum" },
      { label: "Foreign matter", value: "1 percent maximum" },
      { label: "Oil content", value: "35 percent minimum" },
    ],
    packaging: "25 and 50 kg bags",
    capacity: "Spice blending and cold-pressed oil extraction",
  },
  {
    slug: "turmeric",
    name: "Turmeric",
    tradeName: "Curcuma longa",
    group: "Spices",
    origin: "Sidama and Gedeo, southern highlands",
    season: "Ships January to April",
    image: "spicesTurmeric",
    spec: [
      { label: "Form", value: "Whole dried fingers, or ground" },
      { label: "Moisture", value: "10 percent maximum" },
      { label: "Curcumin", value: "3 percent minimum" },
      { label: "Ash", value: "7 percent maximum" },
    ],
    packaging: "25 kg bags, or 20 kg cartons when ground",
    capacity: "Food colouring, spice blending and extraction",
  },
  {
    slug: "ginger",
    name: "Ginger",
    tradeName: "Zingiber officinale",
    group: "Spices",
    origin: "Wolayita and Kembata, southern highlands",
    season: "Ships December to March",
    image: "spicesGinger",
    spec: [
      { label: "Form", value: "Dried split, or whole rhizome" },
      { label: "Moisture", value: "10 percent maximum" },
      { label: "Volatile oil", value: "2 percent minimum" },
      { label: "Foreign matter", value: "1 percent maximum" },
    ],
    packaging: "25 and 50 kg bags",
    capacity: "Oleoresin extraction, milling and spice blending",
  },
]

/* Coffee first: it leads the export book and funds the import side. */
export const commodityGroups = ["Coffee", "Oilseeds", "Pulses", "Spices"] as const

export function commoditiesByGroup(group: (typeof commodityGroups)[number]) {
  return commodities.filter((commodity) => commodity.group === group)
}

export function getCommodity(slug: string) {
  return commodities.find((commodity) => commodity.slug === slug)
}
