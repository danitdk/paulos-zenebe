/**
 * ============================================================================
 *  PAGE CONTENT — OFFICIAL POLE IMPORT AND EXPORT PROFILE
 * ----------------------------------------------------------------------------
 *  Every company fact, market, customer group, team role, history note,
 *  vision, mission, and philosophy below is aligned strictly with the official
 *  Pole Import and Export Company Profile.
 * ============================================================================
 */

import type { Capability, ProcessStep } from "./types"

export const hero = {
  headline: ["Coffee and oilseeds out.", "Medical equipment in."],
  subtext:
    "Exporting Ethiopian coffee and oilseeds to fund quality, affordable medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals across Ethiopia.",
  primaryCta: { label: "Browse equipment", href: "/products" },
  secondaryCta: { label: "Contact Us", href: "/#quote" },
} as const

export const loop = {
  headline: "One trade funds the other",
  body: "Supported by our coffee and oilseed export operations to overcome foreign currency constraints, Pole Import and Export imports and distributes quality, affordable medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals across Ethiopia.",
  outbound:
    "Ethiopian coffee and oilseeds exported by our coffee specialists to buyers in America, Europe, Saudi Arabia, the UAE, and Asia.",
  inbound:
    "Medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals supplied to private and public (specialized) hospitals, private clinics, health and educational institutions, and pharmacies across all regions of Ethiopia.",
} as const

export const figures = [
  { value: "2021", label: "Expanded into medical equipment & pharmaceutical imports" },
  { value: "2", label: "Core agricultural exports: Coffee and Oilseeds" },
  { value: "5", label: "Export markets: America, Europe, Saudi Arabia, UAE & Asia" },
  { value: "All regions", label: "Nationwide medical supply coverage across Ethiopia" },
] as const

export const position = {
  eyebrow: "Company Profile · Addis Ababa, Ethiopia",
  headline: "Founded by Mr. Paulos Zenebe to strengthen Ethiopian healthcare supply",
  body: [
    "Pole Import and Export (ፖል አስመጭ እና ላኪ) was founded by Mr. Paulos Zenebe in Addis Ababa, Ethiopia. Building on prior operations in Ethiopian coffee and oilseeds export alongside automobile importing, the company expanded in 2021 into importing and distributing medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals.",
    "Because access to foreign currency is essential for importing medical technology, our export operations directly sustain our medical import division—allowing us to represent reputable international manufacturers with years of experience and deliver quality, affordable healthcare solutions.",
    "Supported by coffee specialists, biomedical engineers, sales, finance, and HR teams, Pole Import and Export serves private and public (specialized) hospitals, private clinics, health and educational institutions, and pharmacies across all regions of Ethiopia.",
  ],
  vision: {
    title: "Vision",
    body: "To transition Ethiopia's import-based medical and pharmaceutical market toward domestic local manufacturing and sustainable exports.",
  },
  mission: {
    title: "Mission",
    body: "To supply private and public (specialized) hospitals, private clinics, health and educational institutions, and pharmacies across all regions of Ethiopia with quality, affordable medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals backed by export foreign currency earnings.",
  },
  philosophy: {
    title: "Philosophy",
    body: "Connecting dependable Ethiopian coffee and oilseed exports with reputable global medical manufacturing—led by experienced coffee specialists, biomedical engineers, sales, finance, and HR teams.",
  },
} as const

export const capabilities: Capability[] = [
  {
    title: "Biomedical engineering & multi-team support",
    body: "Supported by coffee specialists, biomedical engineers, sales, finance, and HR teams to manage export trade, equipment supply, and technical assistance.",
    icon: "TeacherIcon",
  },
  {
    title: "Reputable global manufacturer representation",
    body: "Years of experience representing reputable international medical equipment, diagnostic, and healthcare manufacturers for Ethiopia's market.",
    icon: "Package01Icon",
  },
  {
    title: "Nationwide Ethiopian customer reach",
    body: "Serving private and public (specialized) hospitals, private clinics, health and educational institutions, and pharmacies across all regions of Ethiopia.",
    icon: "TruckDeliveryIcon",
  },
]

export const processSteps: ProcessStep[] = [
  {
    label: "Export",
    headline: "Coffee and oilseeds generating foreign currency",
    body: "Our coffee specialists export Ethiopian coffee and oilseeds to international markets across America, Europe, Saudi Arabia, the UAE, and Asia—generating the foreign currency that supports medical imports.",
    image: "/stages/export.jpg",
  },
  {
    label: "Represent",
    headline: "Sourcing from reputable international manufacturers",
    body: "With years of manufacturer representation experience, we import quality, affordable medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals.",
    image: "/stages/specify.jpg",
  },
  {
    label: "Supply",
    headline: "Serving healthcare facilities across all regions",
    body: "Coordinated sales, finance, and HR teams supply private and public (specialized) hospitals, private clinics, health and educational institutions, and pharmacies throughout Ethiopia.",
    image: "/stages/ship.jpg",
  },
  {
    label: "Support",
    headline: "Backed by our biomedical engineering team",
    body: "Our biomedical engineers support hospital and clinic deployments, clinical readiness, and long-term healthcare equipment performance.",
    image: "/stages/install.jpg",
  },
]

/**
 * Quote form category options. Kept in one place so the form, the admin filter
 * and the analytics grouping cannot drift apart.
 */
export const enquirySubjects = [
  { value: "medical-equipment", label: "Medical equipment & devices" },
  { value: "pharmaceuticals", label: "Diagnostics & pharmaceuticals" },
  { value: "spare-parts", label: "Medical supplies & consumables" },
  { value: "service", label: "Biomedical engineering support" },
  { value: "coffee-export", label: "Coffee export enquiry" },
  { value: "oilseeds-export", label: "Oilseeds export enquiry" },
  { value: "other", label: "General enquiry" },
] as const
