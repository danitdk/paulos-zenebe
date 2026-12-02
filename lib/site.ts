/**
 * Site-wide constants: contact details, navigation and the layer scale.
 *
 * Company facts come from the company profile supplied by the client, which
 * corrects several things carried over from the old site: the trading name is
 * Pole Import and Export (Paulos Zenebe is the founder, not the company), the
 * business dates from 2021, and coffee is a primary export rather than an
 * afterthought.
 *
 * Route slugs and primary nav labels are kept stable on purpose so the redesign
 * does not drop existing search ranking or break links people have bookmarked.
 */

export const company = {
  legalName: "Pole Import and Export",
  shortName: "Pole",
  /** Amharic trading name, as it appears on the company profile. */
  amharicName: "ፖል አስመጭ እና ላኪ",
  founder: "Paulos Zenebe",
  established: 2021,
  summary:
    "An Ethiopian trading company exporting coffee and oilseeds, and importing medical equipment, diagnostics and pharmaceuticals for hospitals across the country.",
  address: {
    line: "Megenagna",
    city: "Addis Ababa",
    country: "Ethiopia",
    mapUrl: "https://maps.google.com/?q=Megenagna,+Addis+Ababa,+Ethiopia",
  },
  email: "info@pauloszenebe.com",
  phones: ["+251 909 512 222", "+251 911 255 402"],
  social: [
    { label: "Telegram", href: "https://t.me/", icon: "Telegram" },
    { label: "Facebook", href: "https://facebook.com/", icon: "Facebook" },
  ],
  hours: "Monday to Saturday, 8:30 to 17:30 East Africa Time",
  /** Export destination markets named in the company profile. */
  exportMarkets: ["North America", "Europe", "Saudi Arabia", "United Arab Emirates", "Asia"],
  /** Customer types named in the company profile. */
  customers: [
    "Public and specialised hospitals",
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
      { label: "Pulses", href: "/?group=Pulses#commodities" },
      { label: "Spices", href: "/?group=Spices#commodities" },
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
