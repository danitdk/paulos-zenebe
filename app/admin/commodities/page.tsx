import type { Metadata } from "next"
import Image from "next/image"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { commodities } from "@/lib/data/commodities"
import { images, type ImageKey } from "@/lib/images"

export const metadata: Metadata = { title: "Commodities" }

/**
 * Export commodities.
 * Strictly aligned to Ethiopian Coffee and Oilseeds export operations.
 */
export default function AdminCommoditiesPage() {
  return (
    <>
      <AdminHeader
        title="Commodities"
        description="Official Ethiopian export lines: Coffee and Oilseeds serving America, Europe, Saudi Arabia, UAE, and Asia."
      >
        <Button variant="spruce" size="sm">
          <Icon icon={PlusSignIcon} size={15} />
          New commodity
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <div className="grid gap-4 md:grid-cols-2">
        {commodities.map((commodity) => (
          <article
            key={commodity.slug}
            className="flex flex-col overflow-clip rounded-lg bg-card ring-1 ring-border"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={images[commodity.image as ImageKey]}
                alt={commodity.name}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-spruce uppercase">
                {commodity.group} Export
              </p>
              <h2 className="mt-1 font-display text-[17px] leading-tight font-bold tracking-[-0.015em]">
                {commodity.name}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {commodity.summary}
              </p>

              <div className="mt-4 rounded-sm bg-muted/70 px-3 py-2 text-[12px]">
                <span className="text-muted-foreground">Markets: </span>
                <span className="font-medium text-foreground">{commodity.markets}</span>
              </div>

              <div className="mt-auto pt-4">
                <Button variant="outline" size="xs" className="w-full">
                  Edit export profile
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
