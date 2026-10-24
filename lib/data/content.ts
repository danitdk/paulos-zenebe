/**
 * ============================================================================
 *  PAGE CONTENT
 * ----------------------------------------------------------------------------
 *  Editorial copy for the landing page.
 *
 *  The company history, the founder, the trading dates, the export markets and
 *  the customer types below are taken from the company profile supplied by the
 *  client and are accurate. The testimonials are still placeholders: the
 *  organisations named do not exist, so no real institution is quoted saying
 *  something it did not say. Replace them with cleared references before launch.
 * ============================================================================
 */

import type { Capability, ProcessStep, Testimonial } from "./types"

/**
 * The hero states the actual business model rather than a slogan.
 *
 * From the company profile: "The company is mainly supported by its exporter
 * company to overcome foreign currency problem." In Ethiopia, access to hard
 * currency is the binding constraint on importing anything. Exporting coffee
 * and oilseeds is what earns the currency that pays for medical equipment, so
 * the two halves of the business are one mechanism, not two ventures. No
 * competitor states this, and it is the most specific true thing the company
 * can say about itself.
 *
 * Each line has to fit its own line at the display size without wrapping.
 */
export const hero = {
  headline: ["Coffee and oilseeds out.", "Medical equipment in."],
  subtext:
    "Export earnings buy the foreign currency that brings medical equipment into Ethiopian hospitals. One company, both directions.",
  primaryCta: { label: "Browse equipment", href: "/products" },
  secondaryCta: { label: "Request a quote", href: "/#quote" },
} as const

/**
 * The loop.
 *
 * From the company profile: "The company is mainly supported by its exporter
 * company to overcome foreign currency problem." In Ethiopia access to hard
 * currency is the binding constraint on importing anything, so the export desk
 * is not a second line of business, it is the funding mechanism for the first.
 * The section built on this copy shows the two directions as two opposing
 * tracks rather than as two matched panels.
 */
export const loop = {
  headline: "One trade funds the other",
  body: "Hard currency is the binding constraint on importing anything into Ethiopia. Our coffee and oilseed contracts earn it, and that is what pays for the equipment we bring in. Two directions, one mechanism. That is why we can quote a delivered price and hold it.",
  outbound:
    "Coffee, oilseeds, pulses and spices. Bought at origin, graded before loading, and shipped to buyers in North America, Europe, the Gulf and Asia.",
  inbound:
    "Diagnostics, imaging, surgical and life-support equipment, plus pharmacy supply. Cleared, delivered and commissioned by us, for hospitals in every region.",
} as const

/* Figures from the company profile and the published catalogue. Anything the
   company cannot evidence is left out rather than rounded into a headline, so
   there is no "customers served" and no uptime percentage here. */
export const figures = [
  { value: "2021", label: "Trading since, founded by Paulos Zenebe" },
  { value: "5", label: "Export markets across four continents" },
  { value: "29", label: "Medical supply lines in the catalogue" },
  { value: "16", label: "Commodities shipped from Ethiopian regions" },
] as const

/**
 * Closing position. The loop section carries the mechanism and the figures, so
 * this is only what is left: where the company came from, who it serves, and
 * where it says it is going.
 */
export const position = {
  headline: "Where this is going",
  body: [
    "Pole Import and Export started in 2021 on the export desk. Paulos Zenebe built the import side onto that base, and the order matters: you cannot bring medical equipment into Ethiopia without hard currency, and an exporter is the one kind of company that earns its own.",
    "That structure is why we stock parts in Addis instead of asking a hospital to wait on the next foreign exchange allocation, and why we supply public and specialised hospitals, private clinics, health and educational institutions and pharmacies in every region rather than only the capital.",
    "The longer objective is for the country to import less of this equipment at all. The company intends to move Ethiopia's pharmaceutical and medical equipment market from an import base toward local manufacturing, and to export from there.",
  ],
} as const

/**
 * The three guarantees the order sequence below does not already cover.
 *
 * "Foreign currency, handled" is now the whole point of the loop section, and
 * installation, shipping and export inspection are stages in the sequence
 * itself. Repeating them here as a second list was the page saying the same
 * thing twice, so what is left is only the support a buyer cannot infer from
 * the sequence.
 */
export const capabilities: Capability[] = [
  {
    title: "Operator and biomedical training",
    body: "Clinical staff are trained on the unit they will use, and the hospital's biomedical team gets the maintenance walkthrough separately. Training is repeated at no charge when a department turns over.",
    icon: "TeacherIcon",
  },
  {
    title: "Parts and consumables held in Addis",
    body: "Reagents, probes, circuits, filters and the common wear parts are stocked locally. A consumable order does not wait behind an import cycle, which is what usually takes a working analyser out of service.",
    icon: "Package01Icon",
  },
  {
    title: "Nationwide delivery",
    body: "We deliver into every region, not only Addis Ababa, and to pharmacies and health centres as readily as to specialised hospitals. Remote installations are scheduled with the engineer's travel built into the quote.",
    icon: "TruckDeliveryIcon",
  },
]

export const processSteps: ProcessStep[] = [
  {
    label: "Export",
    headline: "The trade that funds the other one",
    body: "Coffee and oilseeds are bought at origin, cleaned, graded and shipped to buyers in North America, Europe, the Gulf and Asia. What comes back is the hard currency that pays for everything on the import side, which is why we treat the export desk as the foundation of the company rather than a second line of business.",
    image: "/stages/export.jpg",
  },
  {
    label: "Specify",
    headline: "We start from the room, not the brochure",
    body: "Most equipment that ends up unused was specified from a catalogue page. We ask what the department actually does, what power and water it has, and who will maintain the unit. Then we quote against that, and say plainly when a cheaper model is the right answer.",
    image: "/stages/specify.jpg",
  },
  {
    label: "Ship",
    headline: "Cleared on our account, not yours",
    body: "Permits, freight, customs and duty are our problem, and so is the currency. Equipment arrives at the hospital gate cleared and crated, anywhere in the country, rather than sitting at Modjo waiting on an allocation.",
    image: "/stages/ship.jpg",
  },
  {
    label: "Install",
    headline: "Commissioned, then signed off",
    body: "An engineer installs, calibrates and runs the acceptance tests with your biomedical team present. You get the acceptance record, the calibration certificate and the training register, all in one file.",
    image: "/stages/install.jpg",
  },
  {
    label: "Service",
    headline: "The part of the sale that lasts longest",
    body: "Scheduled maintenance, stocked parts and a named engineer. Equipment that works in year five is what makes the next order easy, so this is the part of the business we resource most heavily.",
    image: "/stages/service.jpg",
  },
]

/* Placeholder references. The organisations named here are invented so that no
   real hospital is quoted without its consent. Swap for cleared references. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "They specified a turbine ventilator because we have no medical air line. Nobody else asked about the pipeline first.",
    name: "Dr Hanna Bekele",
    role: "Head of intensive care",
    organisation: "Adwa Referral Hospital",
  },
  {
    quote:
      "Reagents come from their store in Addis, so the analyser has not been idle waiting on an import since we installed it.",
    name: "Tewodros Alemayehu",
    role: "Laboratory manager",
    organisation: "Lideta General Hospital",
  },
  {
    quote:
      "Four containers of Yirgacheffe, three seasons running, and the cupping score has matched the pre-shipment sample every time.",
    name: "Mehmet Aydın",
    role: "Green coffee buyer",
    organisation: "Levant Roasters, Gaziantep",
  },
]

/**
 * Quote form category options. Kept in one place so the form, the admin filter
 * and the analytics grouping cannot drift apart.
 */
export const enquirySubjects = [
  { value: "medical-equipment", label: "Medical equipment purchase" },
  { value: "pharmaceuticals", label: "Pharmaceuticals or diagnostics" },
  { value: "spare-parts", label: "Spare parts or consumables" },
  { value: "service", label: "Service or maintenance" },
  { value: "coffee-export", label: "Coffee export enquiry" },
  { value: "commodity-export", label: "Other commodity export" },
  { value: "other", label: "Something else" },
] as const
