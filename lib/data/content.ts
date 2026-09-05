/**
 * ============================================================================
 *  DEMO PAGE CONTENT
 * ----------------------------------------------------------------------------
 *  Editorial copy for the landing page. Written from the company's own
 *  description of itself and the product range on the previous site. The
 *  testimonials are placeholders: the organisations named do not exist, so no
 *  real institution is quoted saying something it did not say. Replace them
 *  with real, cleared references before launch.
 * ============================================================================
 */

import type { Capability, ProcessStep, Testimonial } from "./types"

/* Two short lines. Each one has to fit its own line at the display size without
   wrapping, which is what keeps the hero inside the first viewport. */
export const hero = {
  headline: ["Equipment for hospitals.", "Harvests for the world."],
  subtext:
    "A family business in Addis Ababa importing medical equipment and exporting Ethiopian oilseeds, pulses and spices.",
  primaryCta: { label: "Browse equipment", href: "/products" },
  secondaryCta: { label: "Request a quote", href: "/#quote" },
} as const

export const about = {
  headline: "Two trades, one standard.",
  body: [
    "Paulos Zenebe Import and Export has run on the same footing since it started: know the product, stand behind it, and answer the phone afterwards. That is what has kept hospitals and international buyers coming back rather than shopping the market each season.",
    "On the import side we bring in diagnostic, surgical and life-support equipment from manufacturers we have represented for a decade or more, and we install and service what we sell. On the export side we buy oilseeds, pulses and spices from the regions that grow them best and ship against a specification the buyer has signed.",
  ],
  /* Figures the company can evidence. Anything not evidenced is left out. */
  facts: [
    { value: "2011", label: "Family-owned and trading since" },
    { value: "5", label: "Manufacturers represented in Ethiopia" },
    { value: "26", label: "Equipment lines in the current catalogue" },
    { value: "12", label: "Commodities shipped from Ethiopian regions" },
  ],
} as const

export const capabilities: Capability[] = [
  {
    title: "Installation and commissioning",
    body: "Our engineers uncrate, install and commission on site, then hand over a signed acceptance record. Imaging and anaesthesia installations include the room survey and the gas or shielding checks before the unit is switched on.",
    icon: "Wrench01Icon",
  },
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
    title: "Preventive maintenance contracts",
    body: "Scheduled visits with a written condition report, so a hospital budgets for maintenance instead of for emergencies. Response times are set in the contract, not left to goodwill.",
    icon: "CalendarCheckIn01Icon",
  },
  {
    title: "Import documentation and clearance",
    body: "We handle the permits, the customs formalities and the duty position on our own account. The hospital receives delivered, installed equipment rather than a container sitting at Modjo.",
    icon: "FileValidationIcon",
  },
  {
    title: "Export inspection and shipping",
    body: "Commodity lots are cleaned, graded and inspected before loading, and ship with the certificates the destination requires. Contracts are quoted FOB Djibouti or CIF to the buyer's port.",
    icon: "TruckDeliveryIcon",
  },
]

export const processSteps: ProcessStep[] = [
  {
    label: "Specify",
    headline: "We start from the room, not the brochure",
    body: "Most equipment that ends up unused was specified from a catalogue page. We ask what the department actually does, what power and water it has, and who will maintain the unit. Then we quote against that, and say plainly when a cheaper model is the right answer.",
    image: "processSpecify",
  },
  {
    label: "Source",
    headline: "Five manufacturers, held for a decade",
    body: "We represent a small number of manufacturers rather than broking whatever is cheapest that month. That is what makes parts availability and firmware support a promise we can keep in year six of a machine's life.",
    image: "processSource",
  },
  {
    label: "Ship",
    headline: "Cleared on our account, not yours",
    body: "Permits, freight, customs and duty are our problem. Equipment arrives at the hospital gate cleared and crated, and export lots leave Djibouti with the inspection certificate the buyer's bank asked for.",
    image: "processShip",
  },
  {
    label: "Install",
    headline: "Commissioned, then signed off",
    body: "An engineer installs, calibrates and runs the acceptance tests with your biomedical team present. You get the acceptance record, the calibration certificate and the training register, all in one file.",
    image: "processInstall",
  },
  {
    label: "Service",
    headline: "The part of the sale that lasts longest",
    body: "Scheduled maintenance, stocked parts and a named engineer. Equipment that works in year five is what makes the next order easy, so this is the part of the business we resource most heavily.",
    image: "processService",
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
      "Six containers of Humera sesame, three seasons running, and the loading inspection has matched the contract every time.",
    name: "Mehmet Aydın",
    role: "Procurement director",
    organisation: "Levant Tahin, Gaziantep",
  },
]

/**
 * Quote form category options. Kept in one place so the form, the admin filter
 * and the analytics grouping cannot drift apart.
 */
export const enquirySubjects = [
  { value: "medical-equipment", label: "Medical equipment purchase" },
  { value: "spare-parts", label: "Spare parts or consumables" },
  { value: "service", label: "Service or maintenance" },
  { value: "commodity-export", label: "Commodity export enquiry" },
  { value: "other", label: "Something else" },
] as const
