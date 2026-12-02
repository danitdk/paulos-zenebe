/**
 * Shared shapes for the whole site and the admin.
 *
 * These are written the way a headless CMS would return them, so swapping the
 * mock modules in `lib/data/*` for real fetches later is a one-file change per
 * collection rather than a refactor of the components.
 */

export type Division = "medical" | "agri"

export type Availability = "in-stock" | "lead-time" | "indent-order"

export type ProductCategory = {
  slug: string
  name: string
  /** Short line used on the catalog tiles. Never longer than one sentence. */
  blurb: string
  /** Key from `lib/images.ts`. */
  image: string
  productCount: number
}

export type SpecRow = {
  label: string
  value: string
}

export type Product = {
  slug: string
  name: string
  /** Manufacturer as listed in the partner roster. */
  brand: string
  model: string
  category: string
  /** One sentence. Shown on cards and in search results. */
  summary: string
  /** Two or three short paragraphs. Shown on the detail page. */
  description: string[]
  image: string
  availability: Availability
  /** Working days from purchase order to delivery in Addis Ababa. */
  leadTimeDays: number
  specs: SpecRow[]
  /** Everything shipped in the box or included in the installed price. */
  included: string[]
  featured: boolean
  /** Certification marks the unit carries. */
  marks: string[]
}

export type Commodity = {
  slug: string
  name: string
  /** Botanical or trade name, for buyers matching against a contract. */
  tradeName: string
  group: "Coffee" | "Oilseeds" | "Pulses" | "Spices"
  /** Growing region inside Ethiopia. */
  origin: string
  /** Months the crop ships in. */
  season: string
  image: string
  /** Indicative trade specification. Confirmed per contract. */
  spec: SpecRow[]
  packaging: string
  /** Rough annual capacity. Indicative, confirmed per contract. */
  capacity: string
}

export type Partner = {
  slug: string
  name: string
  /** Logo asset path or key resolved via `lib/images.ts`. */
  logo: string
  /** Visual surface polarity matching the logo artwork background. */
  logoSurface: "light" | "dark"
  /** Optional partnership start year/label. */
  since?: string | number
}

export type Capability = {
  title: string
  body: string
  /** Hugeicons export name, resolved in the component. */
  icon: string
}

export type ProcessStep = {
  /** Verb-noun label. No "Stage 1 / Step 2" numbering. */
  label: string
  headline: string
  body: string
  image: string
}

export type Testimonial = {
  quote: string
  name: string
  role: string
  organisation: string
}

/* -------------------------------------------------------------------------- */
/*  Admin                                                                     */
/* -------------------------------------------------------------------------- */

export type QuoteStatus = "new" | "reviewing" | "quoted" | "won" | "lost"

export type QuoteLine = {
  productSlug: string
  productName: string
  quantity: number
}

export type QuoteRequest = {
  id: string
  reference: string
  contactName: string
  organisation: string
  email: string
  phone: string
  city: string
  division: Division
  lines: QuoteLine[]
  message: string
  status: QuoteStatus
  /** ISO date. */
  receivedAt: string
  /** Team member the request is assigned to, or null when unassigned. */
  assignee: string | null
  /** Indicative value in ETB. Set by the team once a quote is prepared. */
  valueEtb: number | null
}

export type AdminUser = {
  id: string
  name: string
  email: string
  role: "Owner" | "Sales" | "Catalog editor" | "Read only"
  lastActiveAt: string
}

export type ActivityEntry = {
  id: string
  actor: string
  action: string
  target: string
  at: string
}

export type MediaAsset = {
  id: string
  filename: string
  /** Key from `lib/images.ts` so the library previews real files. */
  image: string
  widthPx: number
  heightPx: number
  bytes: number
  usedIn: string[]
  uploadedAt: string
}
