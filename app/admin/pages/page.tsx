import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight01Icon, Edit02Icon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { categories, featuredProducts } from "@/lib/data/catalog"
import { commodityGroups } from "@/lib/data/commodities"
import {
  capabilities,
  figures,
  hero,
  loop,
  position,
  processSteps,
} from "@/lib/data/content"

export const metadata: Metadata = { title: "Landing page" }

const sections = [
  {
    id: "hero",
    name: "Hero",
    fields: "Two headline lines, subtext, two calls to action",
    preview: `${hero.headline.join(" ")} · ${hero.subtext}`,
    anchor: "/",
  },
  {
    id: "loop",
    name: "The loop",
    fields:
      "A heading, a paragraph, one caption per direction of trade and four profile figures",
    preview: `${loop.headline} · ${figures.map((figure) => figure.value).join(" · ")}`,
    anchor: "/",
  },
  {
    id: "catalogue",
    name: "Catalogue grid",
    fields:
      "Seven category tiles, ordered. Tiles read from the equipment categories",
    preview: categories.map((category) => category.name).join(" · "),
    anchor: "/#catalogue",
  },
  {
    id: "featured",
    name: "Featured equipment rail",
    fields: "Driven by the Featured switch on each equipment line",
    preview: `${featuredProducts().length} lines currently featured`,
    anchor: "/#equipment",
  },
  {
    id: "commodities",
    name: "Export divisions",
    fields: "Two verified export focuses: Coffee and Oilseeds",
    preview: commodityGroups.join(" · "),
    anchor: "/#commodities",
  },
  {
    id: "process",
    name: "Operational flow",
    fields: `${processSteps.length} stages covering export, representation, supply, and engineering support`,
    preview: processSteps.map((step) => step.label).join(" · "),
    anchor: "/#process",
  },
  {
    id: "capabilities",
    name: "Teams & representation",
    fields: `${capabilities.length} capability pillars covering teams, manufacturers, and nationwide reach`,
    preview: capabilities.map((capability) => capability.title).join(" · "),
    anchor: "/#capabilities",
  },
  {
    id: "about",
    name: "Company Profile",
    fields: "History since 2021, Vision, Mission, Philosophy, Export Markets, and Domestic Customers",
    preview: position.body[0],
    anchor: "/#about",
  },
  {
    id: "quote",
    name: "Enquiry form",
    fields: "Intro copy, contact cards, interactive office map and enquiry subject options",
    preview: "Tell us what the room needs",
    anchor: "/#quote",
  },
  {
    id: "partners",
    name: "Manufacturer trust bar",
    fields: "Five partner manufacturer logos positioned directly above the footer",
    preview: "B&E, Mindray, EMP, Zybio, Contec",
    anchor: "/#partners",
  },
]

export default function AdminPagesPage() {
  return (
    <>
      <AdminHeader
        title="Landing page"
        description="The landing page is a fixed sequence of sections aligned to the Pole Import and Export Company Profile."
      >
        <Button variant="outline" size="sm" render={<Link href="/" />}>
          <Icon icon={ArrowUpRight01Icon} size={15} />
          View live page
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <ul className="overflow-clip rounded-lg bg-card ring-1 ring-border">
        {sections.map((section, index) => (
          <li
            key={section.id}
            className="flex flex-wrap items-start gap-4 border-b border-border/60 px-5 py-4 last:border-b-0"
          >
            <span
              data-numeric
              aria-hidden
              className="mt-0.5 w-6 shrink-0 text-[12px] text-muted-foreground"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <h2 className="text-[14px] font-medium">{section.name}</h2>
              <p className="mt-1 text-[12.5px] text-muted-foreground">
                {section.fields}
              </p>
              <p className="mt-2 line-clamp-1 rounded-sm bg-muted/70 px-2 py-1 text-[11.5px] text-muted-foreground">
                {section.preview}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <Button
                variant="outline"
                size="sm"
                render={<Link href={section.anchor} />}
              >
                Preview
              </Button>
              <Button variant="ghost" size="sm">
                <Icon icon={Edit02Icon} size={15} />
                Edit
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
