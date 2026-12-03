/**
 * Site-wide constants: contact details, navigation and the layer scale.
 *
 * Company facts strictly align to the official Pole Import and Export
 * Company Profile: trading name Pole Import and Export (ፖል አስመጭ እና ላኪ),
 * founded by Mr. Paulos Zenebe in Addis Ababa, Ethiopia, expanded into medical
 * supplies, devices, diagnostics and pharmaceuticals in 2021.
 */

export const company = {
  legalName: "Pole Import and Export",
  shortName: "Pole",
  /** Amharic trading name, as it appears on the company profile. */
  amharicName: "ፖል አስመጭ እና ላኪ",
  founder: "Mr. Paulos Zenebe",
  established: 2021,
  summary:
    "An Ethiopian trading company in Addis Ababa exporting coffee and oilseeds, and importing quality, affordable medical supplies, devices, equipment, diagnostic kits, and pharmaceuticals across Ethiopia.",
  address: {
    line: "Megenagna",
    city: "Addis Ababa",
    country: "Ethiopia",
    mapUrl: "https://maps.google.com/?q=Megenagna,+Addis+Ababa,+Ethiopia",
  },
  email: "info@pauloszenebe.com",
  phones: ["+251-909512222", "+251-911255402"],
  social: [
    { label: "Telegram", href: "https://t.me/Medicaequpmentimporter", icon: "Telegram" },
  ],
  hours: "Monday to Saturday, 8:30 to 17:30 East Africa Time",
  /** Export destination markets named in the company profile. */
  exportMarkets: ["America", "Europe", "Saudi Arabia", "UAE", "Asia"],
  /** Customer types named in the company profile across all regions of Ethiopia. */
  customers: [
    "Private and public (specialized) hospitals",
    "Private clinics",
    "Health and educational institutions",
    "Pharmacies",
  ],
} as const

/**
 * Layer scale. Nothing in the codebase should use a raw `z-[n]` outside this
 * list, so stacking stays predictable as sections are added.
 */
export const layer = {
  base: 0,
  sticky: 10,
  dropdown: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
  grain: 60,
} as const

export type NavGroup = {
  label: string
  href: string
  /** Present only on the two divisions, which open a panel. */
  panel?: "medical" | "agri"
}

export const primaryNav: NavGroup[] = [
  { label: "Medical equipment", href: "/products", panel: "medical" },
  { label: "Export commodities", href: "/#commodities", panel: "agri" },
  { label: "Service and support", href: "/#capabilities" },
  { label: "About", href: "/#about" },
]

export const footerNav = [
  {
    heading: "Medical supply",
    links: [
      { label: "Monitoring and infusion", href: "/products?category=monitors" },
      { label: "Laboratory", href: "/products?category=laboratory" },
      { label: "Imaging", href: "/products?category=imaging" },
      { label: "Surgical", href: "/products?category=surgical" },
      { label: "Life support", href: "/products?category=life-support" },
      { label: "Hospital furniture", href: "/products?category=hospital-furniture" },
      { label: "Pharmaceuticals", href: "/products?category=pharmaceuticals" },
    ],
  },
  {
    heading: "Export commodities",
    links: [
      { label: "Coffee", href: "/?group=Coffee#commodities" },
      { label: "Oilseeds", href: "/?group=Oilseeds#commodities" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Service and support", href: "/#capabilities" },
      { label: "Partner brands", href: "/#partners" },
      { label: "Contact Us", href: "/#quote" },
    ],
  },
] as const
