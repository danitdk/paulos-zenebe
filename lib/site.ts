/**
 * Site-wide constants: contact details, navigation and the layer scale.
 *
 * Contact details are the real ones carried over from the previous site. Route
 * slugs and primary nav labels are kept stable on purpose so the redesign does
 * not drop existing search ranking or break links people have bookmarked.
 */

export const company = {
  legalName: "Paulos Zenebe Import and Export",
  shortName: "Paulos Zenebe",
  established: 2011,
  summary:
    "A family-owned Ethiopian business importing medical equipment and supplies, and exporting home-grown oilseeds, pulses and spices.",
  address: {
    line: "Megenagna",
    city: "Addis Ababa",
    country: "Ethiopia",
    mapUrl: "https://maps.google.com/?q=Megenagna,+Addis+Ababa,+Ethiopia",
  },
  email: "pauloszenebe12@gmail.com",
  phones: ["+251 911 255 402", "+251 911 137 584"],
  social: [
    { label: "Telegram", href: "https://t.me/", icon: "Telegram" },
    { label: "Facebook", href: "https://facebook.com/", icon: "Facebook" },
  ],
  hours: "Monday to Saturday, 8:30 to 17:30 East Africa Time",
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
    heading: "Medical equipment",
    links: [
      { label: "Monitoring and infusion", href: "/products?category=monitors" },
      { label: "Laboratory", href: "/products?category=laboratory" },
      { label: "Imaging", href: "/products?category=imaging" },
      { label: "Surgical", href: "/products?category=surgical" },
      { label: "Life support", href: "/products?category=life-support" },
      { label: "Hospital furniture", href: "/products?category=hospital-furniture" },
    ],
  },
  {
    heading: "Export commodities",
    links: [
      { label: "Oilseeds", href: "/#commodities" },
      { label: "Pulses", href: "/#commodities" },
      { label: "Spices", href: "/#commodities" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Service and support", href: "/#capabilities" },
      { label: "Partner brands", href: "/#partners" },
      { label: "Request a quote", href: "/#quote" },
    ],
  },
] as const
