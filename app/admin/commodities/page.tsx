import type { Metadata } from "next"
import Image from "next/image"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { commoditiesByGroup, commodityGroups } from "@/lib/data/commodities"
import { images, type ImageKey } from "@/lib/images"

export const metadata: Metadata = { title: "Commodities" }

/**
 * Export commodities.
 *
 * Grouped by crop family rather than paginated in one table. Twelve records
 * across three families fit on a screen, and the trade specification is the
 * thing an exporter checks, so it is visible in the list rather than one click
 * away.
 */
export default function AdminCommoditiesPage() {
  return (
    <>
      <AdminHeader
        title="Commodities"
        description="Export lines with their origin, season and trade specification. Specification values are what the contract and the inspection certificate are written against."
      >
        <Button variant="spruce" size="sm">
          <Icon icon={PlusSignIcon} size={15} />
          New commodity
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <div className="flex flex-col gap-8">
        {commodityGroups.map((group) => (
          <section key={group}>
            <div className="mb-3 flex items-baseline gap-2.5">
              <h2 className="font-display text-[15px] font-bold tracking-[-0.015em]">
                {group}
              </h2>
              <span data-numeric className="text-[12px] text-muted-foreground">
                {commoditiesByGroup(group).length} lines
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {commoditiesByGroup(group).map((commodity) => (
                <article
                  key={commodity.slug}
                  className="flex flex-col overflow-clip rounded-lg bg-card ring-1 ring-border"
                >
                  <div className="relative aspect-[5/2]">
                    <Image
                      src={images[commodity.image as ImageKey]}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-[14.5px] leading-tight font-bold tracking-[-0.015em]">
                      {commodity.name}
                    </h3>
                    <p className="mt-1 text-[11.5px] text-muted-foreground italic">
                      {commodity.tradeName}
                    </p>

                    <dl className="mt-3 flex flex-col gap-1 text-[12px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">Origin</dt>
                        <dd className="text-right">{commodity.origin}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">Season</dt>
                        <dd className="text-right">
                          {commodity.season.replace("Ships ", "")}
                        </dd>
                      </div>
                    </dl>

                    <dl className="mt-3 flex flex-col gap-1 rounded-sm bg-muted/70 px-2.5 py-2 text-[11.5px]">
                      {commodity.spec.map((row) => (
                        <div key={row.label} className="flex justify-between gap-3">
                          <dt className="text-muted-foreground">{row.label}</dt>
                          <dd data-numeric className="text-right">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto pt-3">
                      <Button variant="outline" size="xs" className="w-full">
                        Edit specification
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
