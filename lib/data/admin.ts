/**
 * ============================================================================
 *  DEMO ADMIN DATA
 * ----------------------------------------------------------------------------
 *  Everything here is fixture data for the CMS interface build. It is shaped
 *  the way the real API should return it, and the figures are internally
 *  consistent (the funnel sums to the enquiry count, the monthly series sums
 *  to the year total) so the dashboard cannot show a self-contradicting number
 *  while the interface is being reviewed.
 *
 *  Names, organisations and email addresses are invented. None of them refers
 *  to a real person or institution.
 * ============================================================================
 */

import type {
  ActivityEntry,
  AdminUser,
  MediaAsset,
  QuoteRequest,
  QuoteStatus,
} from "./types"

export const quoteStatuses: { value: QuoteStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "reviewing", label: "Reviewing" },
  { value: "quoted", label: "Quoted" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
]

export const team: AdminUser[] = [
  {
    id: "u_01",
    name: "Paulos Zenebe",
    email: "paulos@pauloszenebe.com",
    role: "Owner",
    lastActiveAt: "2026-09-05T07:12:00+03:00",
  },
  {
    id: "u_02",
    name: "Selamawit Girma",
    email: "selam@pauloszenebe.com",
    role: "Sales",
    lastActiveAt: "2026-09-05T06:48:00+03:00",
  },
  {
    id: "u_03",
    name: "Dawit Haile",
    email: "dawit@pauloszenebe.com",
    role: "Sales",
    lastActiveAt: "2026-09-04T16:20:00+03:00",
  },
  {
    id: "u_04",
    name: "Rahel Tesfaye",
    email: "rahel@pauloszenebe.com",
    role: "Catalog editor",
    lastActiveAt: "2026-09-05T05:31:00+03:00",
  },
  {
    id: "u_05",
    name: "Yonas Abebe",
    email: "yonas@pauloszenebe.com",
    role: "Read only",
    lastActiveAt: "2026-08-29T11:04:00+03:00",
  },
]

export const quotes: QuoteRequest[] = [
  {
    id: "q_2041",
    reference: "PZ-2026-02041",
    contactName: "Dr Meron Tadesse",
    organisation: "Bishoftu General Hospital",
    email: "meron.tadesse@bishoftugh.example",
    phone: "+251 911 402 118",
    city: "Bishoftu",
    division: "medical",
    lines: [
      {
        productSlug: "icu-ventilator-turbine",
        productName: "Turbine ICU ventilator",
        quantity: 4,
      },
      {
        productSlug: "patient-monitor-12-inch",
        productName: "Multi-parameter patient monitor",
        quantity: 6,
      },
    ],
    message:
      "We are commissioning a four-bed intensive care unit. There is no medical air pipeline and the generator carries the block for about six hours. We need units that run without compressed air.",
    status: "new",
    receivedAt: "2026-09-05T06:22:00+03:00",
    assignee: null,
    valueEtb: null,
  },
  {
    id: "q_2040",
    reference: "PZ-2026-02040",
    contactName: "Abel Mekonnen",
    organisation: "Hawassa Diagnostic Centre",
    email: "abel@hawassadiag.example",
    phone: "+251 916 771 903",
    city: "Hawassa",
    division: "medical",
    lines: [
      {
        productSlug: "haematology-analyser-5-part",
        productName: "Five-part haematology analyser",
        quantity: 1,
      },
      {
        productSlug: "clinical-chemistry-analyser",
        productName: "Clinical chemistry analyser",
        quantity: 1,
      },
    ],
    message:
      "Replacing two ageing analysers. The main question is reagent availability across Ethiopia.",
    status: "reviewing",
    receivedAt: "2026-09-04T14:05:00+03:00",
    assignee: "Selamawit Girma",
    valueEtb: null,
  },
  {
    id: "q_2039",
    reference: "PZ-2026-02039",
    contactName: "Sister Lidya Assefa",
    organisation: "Gondar Health Centre",
    email: "lidya.assefa@gondarhc.example",
    phone: "+251 918 226 470",
    city: "Gondar",
    division: "medical",
    lines: [
      {
        productSlug: "manual-ward-bed-3-crank",
        productName: "Three-crank manual ward bed",
        quantity: 24,
      },
      {
        productSlug: "emergency-stretcher-trolley",
        productName: "Emergency stretcher trolley",
        quantity: 3,
      },
    ],
    message:
      "Ward refurbishment. We need beds that do not depend on a power supply, delivered to site.",
    status: "quoted",
    receivedAt: "2026-09-02T09:41:00+03:00",
    assignee: "Dawit Haile",
    valueEtb: 2_184_000,
  },
  {
    id: "q_2038",
    reference: "PZ-2026-02038",
    contactName: "European Trade Partner",
    organisation: "European Roasting Buyer",
    email: "purchasing@europebuyer.example",
    phone: "+49 40 0000 0000",
    city: "Hamburg",
    division: "agri",
    lines: [
      { productSlug: "coffee", productName: "Ethiopian Coffee", quantity: 1 },
    ],
    message:
      "Inquiry regarding Ethiopian coffee export availability for our European distribution channel.",
    status: "won",
    receivedAt: "2026-08-28T11:18:00+03:00",
    assignee: "Paulos Zenebe",
    valueEtb: 14_620_000,
  },
  {
    id: "q_2037",
    reference: "PZ-2026-02037",
    contactName: "Fitsum Berhane",
    organisation: "Mekelle Referral Hospital",
    email: "fitsum.berhane@mekellerh.example",
    phone: "+251 914 330 852",
    city: "Mekelle",
    division: "medical",
    lines: [
      {
        productSlug: "digital-radiography-500ma",
        productName: "Digital radiography system",
        quantity: 1,
      },
    ],
    message:
      "Budget approved for a digital radiography room. Requesting technical specifications and quotation.",
    status: "reviewing",
    receivedAt: "2026-08-27T15:52:00+03:00",
    assignee: "Selamawit Girma",
    valueEtb: null,
  },
  {
    id: "q_2036",
    reference: "PZ-2026-02036",
    contactName: "Genet Wolde",
    organisation: "Adama Mother and Child Clinic",
    email: "genet@adamamcc.example",
    phone: "+251 912 640 771",
    city: "Adama",
    division: "medical",
    lines: [
      {
        productSlug: "colour-doppler-ultrasound",
        productName: "Colour doppler ultrasound",
        quantity: 1,
      },
      {
        productSlug: "examination-couch-3-section",
        productName: "Two-section examination couch",
        quantity: 4,
      },
    ],
    message:
      "Antenatal clinic expansion. Requesting quotation for ultrasound system and examination couches.",
    status: "quoted",
    receivedAt: "2026-08-25T08:14:00+03:00",
    assignee: "Dawit Haile",
    valueEtb: 3_910_000,
  },
  {
    id: "q_2035",
    reference: "PZ-2026-02035",
    contactName: "Regional Oilseed Importer",
    organisation: "Gulf Food Commodities, Dubai",
    email: "procurement@gulffood.example",
    phone: "+971 4 000 0000",
    city: "Dubai",
    division: "agri",
    lines: [
      { productSlug: "oilseeds", productName: "Ethiopian Oilseeds", quantity: 1 },
    ],
    message:
      "Trade inquiry for Ethiopian oilseeds export volumes and shipment coordination to the UAE.",
    status: "won",
    receivedAt: "2026-08-21T10:33:00+03:00",
    assignee: "Paulos Zenebe",
    valueEtb: 8_240_000,
  },
  {
    id: "q_2034",
    reference: "PZ-2026-02034",
    contactName: "Tesfaye Nigussie",
    organisation: "Jimma Zone Health Bureau",
    email: "tesfaye.n@jimmazhb.example",
    phone: "+251 917 118 226",
    city: "Jimma",
    division: "medical",
    lines: [
      { productSlug: "urine-analyser-strip", productName: "Urine strip analyser", quantity: 8 },
      {
        productSlug: "binocular-laboratory-microscope",
        productName: "Binocular laboratory microscope",
        quantity: 12,
      },
    ],
    message:
      "Equipping health centre laboratories with diagnostic analysers and LED microscopes.",
    status: "won",
    receivedAt: "2026-08-18T13:07:00+03:00",
    assignee: "Rahel Tesfaye",
    valueEtb: 1_476_000,
  },
  {
    id: "q_2033",
    reference: "PZ-2026-02033",
    contactName: "Hiwot Girmay",
    organisation: "Bahir Dar Surgical Centre",
    email: "hiwot@bdsurgical.example",
    phone: "+251 918 992 004",
    city: "Bahir Dar",
    division: "medical",
    lines: [
      {
        productSlug: "anesthesia-machine-ventilator",
        productName: "Anesthesia machine with ventilator",
        quantity: 2,
      },
      {
        productSlug: "led-operating-light-double",
        productName: "Double-dome LED operating light",
        quantity: 2,
      },
    ],
    message:
      "Two operating theatres requiring anaesthesia workstations and dual-dome surgical lighting.",
    status: "lost",
    receivedAt: "2026-08-12T09:26:00+03:00",
    assignee: "Selamawit Girma",
    valueEtb: 6_050_000,
  },
  {
    id: "q_2032",
    reference: "PZ-2026-02032",
    contactName: "Kalkidan Bekele",
    organisation: "Dire Dawa Polyclinic",
    email: "kalkidan@ddpolyclinic.example",
    phone: "+251 915 771 338",
    city: "Dire Dawa",
    division: "medical",
    lines: [
      { productSlug: "ecg-machine-6-channel", productName: "Six-channel ECG machine", quantity: 3 },
    ],
    message: "Three ECG machines for outpatient rooms.",
    status: "lost",
    receivedAt: "2026-08-07T16:44:00+03:00",
    assignee: "Dawit Haile",
    valueEtb: 388_000,
  },
]

export const activity: ActivityEntry[] = [
  {
    id: "a_01",
    actor: "Rahel Tesfaye",
    action: "published",
    target: "Turbine ICU ventilator",
    at: "2026-09-05T05:31:00+03:00",
  },
  {
    id: "a_02",
    actor: "Selamawit Girma",
    action: "moved to reviewing",
    target: "PZ-2026-02040",
    at: "2026-09-04T14:22:00+03:00",
  },
  {
    id: "a_03",
    actor: "Rahel Tesfaye",
    action: "updated specification on",
    target: "Clinical chemistry analyser",
    at: "2026-09-04T11:09:00+03:00",
  },
  {
    id: "a_04",
    actor: "Dawit Haile",
    action: "sent quote for",
    target: "PZ-2026-02039",
    at: "2026-09-02T15:40:00+03:00",
  },
  {
    id: "a_05",
    actor: "Paulos Zenebe",
    action: "marked won",
    target: "PZ-2026-02038",
    at: "2026-08-30T09:15:00+03:00",
  },
  {
    id: "a_06",
    actor: "Rahel Tesfaye",
    action: "uploaded",
    target: "cat-imaging.webp",
    at: "2026-08-29T14:02:00+03:00",
  },
]

export const media: MediaAsset[] = [
  {
    id: "m_01",
    filename: "hero-theatre.webp",
    image: "heroTheatre",
    widthPx: 1920,
    heightPx: 1280,
    bytes: 188_416,
    usedIn: ["Landing hero"],
    uploadedAt: "2026-08-14T10:12:00+03:00",
  },
  {
    id: "m_02",
    filename: "division-agri.webp",
    image: "divisionAgri",
    widthPx: 1400,
    heightPx: 1120,
    bytes: 194_560,
    usedIn: ["Trade loop", "Ethiopian Oilseeds"],
    uploadedAt: "2026-08-14T10:12:00+03:00",
  },
  {
    id: "m_03",
    filename: "division-medical.webp",
    image: "divisionMedical",
    widthPx: 1600,
    heightPx: 1100,
    bytes: 47_104,
    usedIn: ["Trade loop"],
    uploadedAt: "2026-08-14T10:13:00+03:00",
  },
  {
    id: "m_04",
    filename: "cat-monitors.webp",
    image: "catMonitors",
    widthPx: 1200,
    heightPx: 1500,
    bytes: 208_896,
    usedIn: ["Catalogue tile", "5 products"],
    uploadedAt: "2026-08-18T09:40:00+03:00",
  },
  {
    id: "m_05",
    filename: "cat-laboratory.webp",
    image: "catLaboratory",
    widthPx: 1200,
    heightPx: 1500,
    bytes: 65_536,
    usedIn: ["Catalogue tile", "6 products"],
    uploadedAt: "2026-08-18T09:40:00+03:00",
  },
  {
    id: "m_06",
    filename: "cat-imaging.webp",
    image: "catImaging",
    widthPx: 1200,
    heightPx: 1500,
    bytes: 57_344,
    usedIn: ["Catalogue tile", "4 products"],
    uploadedAt: "2026-08-29T14:02:00+03:00",
  },
  {
    id: "m_07",
    filename: "cat-surgical.webp",
    image: "catSurgical",
    widthPx: 1200,
    heightPx: 1500,
    bytes: 102_400,
    usedIn: ["Catalogue tile", "4 products"],
    uploadedAt: "2026-08-18T09:41:00+03:00",
  },
  {
    id: "m_08",
    filename: "coffee-beans.webp",
    image: "coffeeBeans",
    widthPx: 1200,
    heightPx: 900,
    bytes: 184_320,
    usedIn: ["Ethiopian Coffee"],
    uploadedAt: "2026-08-20T11:25:00+03:00",
  },
  {
    id: "m_10",
    filename: "logistics-port.webp",
    image: "logisticsPort",
    widthPx: 1600,
    heightPx: 1000,
    bytes: 94_208,
    usedIn: ["Process, Supply"],
    uploadedAt: "2026-08-22T08:50:00+03:00",
  },
  {
    id: "m_12",
    filename: "service-lab.webp",
    image: "serviceLab",
    widthPx: 1200,
    heightPx: 900,
    bytes: 32_768,
    usedIn: ["Process, Support"],
    uploadedAt: "2026-08-22T08:51:00+03:00",
  },
]

/* -------------------------------------------------------------------------- */
/*  Analytics series                                                          */
/* -------------------------------------------------------------------------- */

export const enquiriesByMonth = [
  { month: "Oct", label: "October 2025", enquiries: 22 },
  { month: "Nov", label: "November 2025", enquiries: 27 },
  { month: "Dec", label: "December 2025", enquiries: 19 },
  { month: "Jan", label: "January 2026", enquiries: 31 },
  { month: "Feb", label: "February 2026", enquiries: 34 },
  { month: "Mar", label: "March 2026", enquiries: 29 },
  { month: "Apr", label: "April 2026", enquiries: 38 },
  { month: "May", label: "May 2026", enquiries: 41 },
  { month: "Jun", label: "June 2026", enquiries: 36 },
  { month: "Jul", label: "July 2026", enquiries: 44 },
  { month: "Aug", label: "August 2026", enquiries: 47 },
  { month: "Sep", label: "September 2026", enquiries: 12 },
]

export const pipeline = [
  { stage: "New", count: 38, stageIndex: 0 },
  { stage: "Reviewing", count: 61, stageIndex: 1 },
  { stage: "Quoted", count: 94, stageIndex: 2 },
  { stage: "Won", count: 118, stageIndex: 3 },
  { stage: "Lost", count: 69, stageIndex: 4 },
]

export const enquiriesByCategory = [
  { category: "Laboratory", enquiries: 96 },
  { category: "Monitoring and infusion", enquiries: 84 },
  { category: "Hospital furniture", enquiries: 61 },
  { category: "Imaging", enquiries: 52 },
  { category: "Surgical", enquiries: 44 },
  { category: "Life support", enquiries: 43 },
]

export const shipmentsBySeason = [
  { season: "2022/23", Coffee: 1420, Oilseeds: 1840 },
  { season: "2023/24", Coffee: 1680, Oilseeds: 2260 },
  { season: "2024/25", Coffee: 1910, Oilseeds: 2610 },
  { season: "2025/26", Coffee: 2150, Oilseeds: 3050 },
]

/* -------------------------------------------------------------------------- */
/*  Derived figures                                                           */
/* -------------------------------------------------------------------------- */

export function quotesByStatus(status: QuoteStatus) {
  return quotes.filter((quote) => quote.status === status)
}

function monthOnMonthChange() {
  const complete = enquiriesByMonth.slice(0, -1)
  const last = complete.at(-1)?.enquiries ?? 0
  const previous = complete.at(-2)?.enquiries ?? 0
  if (!previous) return null
  return Math.round(((last - previous) / previous) * 100)
}

export const kpis = {
  openEnquiries: quotes.filter((quote) => quote.status === "new" || quote.status === "reviewing")
    .length,
  awaitingReply: quotes.filter((quote) => quote.status === "new").length,
  quotedValueEtb: quotes
    .filter((quote) => quote.status === "quoted")
    .reduce((total, quote) => total + (quote.valueEtb ?? 0), 0),
  wonValueEtb: quotes
    .filter((quote) => quote.status === "won")
    .reduce((total, quote) => total + (quote.valueEtb ?? 0), 0),
  enquiriesThisYear: enquiriesByMonth.reduce((total, row) => total + row.enquiries, 0),
  lastCompleteMonth: enquiriesByMonth.at(-2)?.enquiries ?? 0,
  monthOnMonthPercent: monthOnMonthChange(),
}

export function getQuote(id: string) {
  return quotes.find((quote) => quote.id === id)
}

/** Ethiopian birr, grouped, no decimals. */
export function formatEtb(value: number) {
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: "ETB",
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso))
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso))
}

export function formatBytes(bytes: number) {
  const kb = bytes / 1024
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.round(kb)} KB`
}
