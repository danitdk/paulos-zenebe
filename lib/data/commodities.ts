/**
 * ============================================================================
 *  OFFICIAL EXPORT COMMODITIES DATA
 * ----------------------------------------------------------------------------
 *  Aligned strictly to the Pole Import and Export Company Profile:
 *  Ethiopian Coffee and Oilseeds exported to America, Europe, Saudi Arabia,
 *  UAE, and Asia.
 * ============================================================================
 */

import type { Commodity } from "./types"

export const commodities: Commodity[] = [
  {
    slug: "coffee",
    name: "Ethiopian Coffee",
    group: "Coffee",
    summary:
      "Ethiopian coffee export operations led by our experienced coffee specialists for international buyers.",
    image: "coffeeBeans",
    markets: "America, Europe, Saudi Arabia, UAE, and Asia",
    description: [
      "Pole Import and Export exports Ethiopian coffee across international markets including America, Europe, Saudi Arabia, the UAE, and Asia.",
      "Led by dedicated coffee specialists, coffee exports form a primary pillar of the company's foreign currency generation—directly supporting our medical supply and equipment import operations in Ethiopia.",
    ],
    highlights: [
      "Managed by dedicated Ethiopian coffee specialists",
      "Exported to America, Europe, Saudi Arabia, UAE, and Asia",
      "Generates foreign currency supporting healthcare supply imports",
    ],
  },
  {
    slug: "oilseeds",
    name: "Ethiopian Oilseeds",
    group: "Oilseeds",
    summary:
      "Agricultural oilseeds export serving international trade partners across key global markets.",
    image: "divisionAgri",
    markets: "America, Europe, Saudi Arabia, UAE, and Asia",
    description: [
      "Alongside coffee, Pole Import and Export exports Ethiopian oilseeds to international partners across America, Europe, Saudi Arabia, the UAE, and Asia.",
      "Together with our established export background prior to the 2021 healthcare expansion, oilseeds remain a core export line sustaining foreign exchange access for medical imports.",
    ],
    highlights: [
      "Core agricultural export focus alongside Ethiopian coffee",
      "Exported to America, Europe, Saudi Arabia, UAE, and Asia",
      "Supports sustainable foreign currency access for medical equipment imports",
    ],
  },
]

export const commodityGroups = ["Coffee", "Oilseeds"] as const

export function commoditiesByGroup(group: (typeof commodityGroups)[number]) {
  return commodities.filter((commodity) => commodity.group === group)
}

export function getCommodity(slug: string) {
  return commodities.find((commodity) => commodity.slug === slug)
}
