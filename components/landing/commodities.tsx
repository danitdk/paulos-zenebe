"use client"

import * as React from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { Cancel01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import {
  commodityGroups,
  commoditiesByGroup,
  commodities,
} from "@/lib/data/commodities"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Commodity } from "@/lib/data/types"

/**
 * Inner component wrapped in Suspense for useSearchParams support.
 */
function CommoditiesContent() {
  const searchParams = useSearchParams()
  const [selectedCommodity, setSelectedCommodity] = React.useState<Commodity | null>(null)
  const [activeGroup, setActiveGroup] = React.useState<(typeof commodityGroups)[number]>("Coffee")

  // Helper to resolve group and/or commodity and update state
  const applySelection = React.useCallback(
    (groupName?: string | null, commoditySlug?: string | null, shouldScroll = false) => {
      let resolvedGroup: (typeof commodityGroups)[number] | null = null
      let resolvedCommodity: Commodity | null = null

      if (commoditySlug) {
        const normalizedSlug = commoditySlug.toLowerCase().trim()
        const found = commodities.find(
          (c) =>
            c.slug.toLowerCase() === normalizedSlug ||
            c.name.toLowerCase().includes(normalizedSlug)
        )
        if (found) {
          resolvedCommodity = found
          resolvedGroup = found.group
        }
      }

      if (!resolvedGroup && groupName) {
        const normalizedGroup = groupName.toLowerCase().trim()
        const foundGroup = commodityGroups.find(
          (g) => g.toLowerCase() === normalizedGroup
        )
        if (foundGroup) {
          resolvedGroup = foundGroup
        }
      }

      if (resolvedGroup) {
        setActiveGroup(resolvedGroup)
      }

      if (resolvedCommodity) {
        setSelectedCommodity(resolvedCommodity)
      }

      if (shouldScroll && typeof window !== "undefined") {
        requestAnimationFrame(() => {
          const el = document.getElementById("commodities")
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        })
      }
    },
    []
  )

  // Listen to URL search parameters on mount and changes
  React.useEffect(() => {
    const groupParam =
      searchParams.get("group") ||
      searchParams.get("category") ||
      searchParams.get("family")
    const commodityParam =
      searchParams.get("commodity") ||
      searchParams.get("item") ||
      searchParams.get("slug")

    const hasCommoditiesHash =
      typeof window !== "undefined" && window.location.hash === "#commodities"

    if (groupParam || commodityParam) {
      applySelection(groupParam, commodityParam, true)
    } else if (hasCommoditiesHash) {
      const el = document.getElementById("commodities")
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }, [searchParams, applySelection])

  // Listen to same-page custom events from navigation
  React.useEffect(() => {
    const handleCustomSelect = (e: Event) => {
      const detail = (e as CustomEvent<{ group?: string; commoditySlug?: string }>).detail
      if (detail) {
        applySelection(detail.group, detail.commoditySlug, true)
      }
    }

    window.addEventListener("commodity-select", handleCustomSelect)
    return () => window.removeEventListener("commodity-select", handleCustomSelect)
  }, [applySelection])

  // Close modal and remove commodity query param from URL without reloading
  const handleCloseModal = React.useCallback(() => {
    setSelectedCommodity(null)
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      let changed = false
      for (const param of ["commodity", "item", "slug"]) {
        if (url.searchParams.has(param)) {
          url.searchParams.delete(param)
          changed = true
        }
      }
      if (changed) {
        const query = url.searchParams.toString()
        const newUrl =
          url.pathname + (query ? `?${query}` : "") + (url.hash || "#commodities")
        window.history.replaceState(null, "", newUrl)
      }
    }
  }, [])

  // Sync tab clicks with URL
  const handleTabChange = React.useCallback((val: string | number | null) => {
    if (typeof val === "string") {
      const newGroup = val as (typeof commodityGroups)[number]
      setActiveGroup(newGroup)
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href)
        url.searchParams.set("group", newGroup)
        url.searchParams.delete("commodity")
        url.searchParams.delete("item")
        url.searchParams.delete("slug")
        const query = url.searchParams.toString()
        const newUrl =
          url.pathname + (query ? `?${query}` : "") + (url.hash || "#commodities")
        window.history.replaceState(null, "", newUrl)
      }
    }
  }, [])

  return (
    <Section id="commodities">
      <div className="frame">
        <SectionHeading
          headline="Bought by region, graded before loading"
          body="Sixteen crops from the regions that grow them best. Every contract ships against an agreed specification with the inspection certificate the buyer's bank requires."
        />

        <Reveal className="mt-11 lg:mt-14">
          <Tabs
            value={activeGroup}
            onValueChange={handleTabChange}
            className="gap-8"
          >
            {/* Tactile 3D Pill Filter Tabs Bar inside Subtle Recessed Tray */}
            <div className="-mx-5 overflow-x-auto px-5 py-3 md:-mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <TabsPrimitive.List
                role="tablist"
                aria-label="Filter export commodities by family"
                activateOnFocus
                className={cn(
                  "inline-flex min-w-max items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-full",
                  "bg-muted/70 dark:bg-muted/30 border border-border/80 dark:border-border/60",
                  "shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(0,0,0,0.04)]",
                  "dark:shadow-[inset_0_2px_5px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(0,0,0,0.25)]"
                )}
              >
                {commodityGroups.map((group, index) => {
                  const isActive = activeGroup === group
                  const stepNumber = index + 1

                  return (
                    <TabsPrimitive.Tab
                      key={group}
                      value={group}
                      className={cn(
                        "group/tab relative inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 sm:px-6 sm:py-2.5",
                        "font-display text-[15px] sm:text-base font-semibold tracking-[-0.01em] cursor-pointer select-none",
                        "transition-all duration-150 ease-out",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spruce focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isActive
                          ? cn(
                              "bg-gradient-to-b from-[color-mix(in_oklch,var(--spruce)_93%,white)] to-[color-mix(in_oklch,var(--spruce)_87%,black)]",
                              "text-[var(--spruce-ink)]",
                              "border border-spruce/90",
                              "border-b-[3.5px] border-b-[oklch(0.32_0.085_158)] dark:border-b-[oklch(0.50_0.11_158)]",
                              "shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_3px_10px_-2px_color-mix(in_oklch,var(--spruce)_35%,transparent)]",
                              "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_12px_-2px_color-mix(in_oklch,var(--spruce)_40%,transparent)]",
                              "hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_5px_14px_-2px_color-mix(in_oklch,var(--spruce)_45%,transparent)]",
                              "active:translate-y-[2px] active:border-b-[1.5px] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)]"
                            )
                          : cn(
                              "bg-card dark:bg-card/90 text-foreground/85 dark:text-foreground/75",
                              "border border-border/90 dark:border-border/70",
                              "border-b-[3.5px] border-b-border dark:border-b-neutral-700/80",
                              "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(0,0,0,0.04)]",
                              "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_4px_rgba(0,0,0,0.25)]",
                              "hover:-translate-y-0.5 hover:border-spruce/40 hover:text-foreground",
                              "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_10px_rgba(0,0,0,0.07)]",
                              "dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_10px_rgba(0,0,0,0.4)]",
                              "active:translate-y-[2px] active:border-b-[1.5px] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]"
                            )
                      )}
                    >
                      <span
                        data-numeric
                        className={cn(
                          "inline-flex items-center justify-center size-5.5 rounded-full",
                          "text-[11.5px] font-bold tracking-tight transition-all duration-150",
                          isActive
                            ? "bg-black/15 dark:bg-black/25 text-[var(--spruce-ink)] border border-white/25 dark:border-white/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]"
                            : "bg-muted/90 dark:bg-muted/80 text-muted-foreground border border-border/70 group-hover/tab:border-spruce/30 group-hover/tab:text-foreground shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.25)]"
                        )}
                      >
                        {stepNumber}
                      </span>
                      <span>{group}</span>
                    </TabsPrimitive.Tab>
                  )
                })}
              </TabsPrimitive.List>
            </div>

            {commodityGroups.map((group) => (
              <TabsContent
                key={group}
                value={group}
                className="mt-8 animate-in fade-in-0 slide-in-from-bottom-2 duration-300 ease-spatial outline-none"
              >
                <RevealGroup
                  stagger={0.06}
                  amount={0.1}
                  className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
                >
                  {commoditiesByGroup(group).map((commodity) => (
                    <RevealItem as="div" key={commodity.slug} className="h-full">
                      <CompactCommodityCard
                        commodity={commodity}
                        onSelect={setSelectedCommodity}
                      />
                    </RevealItem>
                  ))}
                </RevealGroup>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        {/* Commodity Detail Modal */}
        <CommodityDetailModal
          commodity={selectedCommodity}
          isOpen={Boolean(selectedCommodity)}
          onClose={handleCloseModal}
        />
      </div>
    </Section>
  )
}

/**
 * Export commodities.
 *
 * Sixteen crops across four families (Coffee, Oilseeds, Pulses, Spices).
 * Category filter tabs are styled as prominent, interactive pills with clear
 * active/inactive/hover states, elevated shadows, and live count badges.
 *
 * Wrapped in React.Suspense to safely support useSearchParams in Next.js.
 */
export function Commodities() {
  return (
    <React.Suspense
      fallback={
        <Section id="commodities">
          <div className="frame min-h-[400px]">
            <SectionHeading
              headline="Bought by region, graded before loading"
              body="Sixteen crops from the regions that grow them best. Every contract ships against an agreed specification with the inspection certificate the buyer's bank requires."
            />
          </div>
        </Section>
      }
    >
      <CommoditiesContent />
    </React.Suspense>
  )
}

/**
 * Compact Commodity Card:
 * Displays ONLY the image, title, scientific name/subtitle, and a "Read Details" button.
 * Hides origin, season, description, spec box, and packaging from the card view.
 */
function CompactCommodityCard({
  commodity,
  onSelect,
}: {
  commodity: Commodity
  onSelect: (commodity: Commodity) => void
}) {
  const resolved = resolveImage(commodity.image, commodity.name)

  return (
    <article className="bezel group/card flex h-full flex-col transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(commodity)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onSelect(commodity)
          }
        }}
        className="flex flex-1 flex-col cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-spruce rounded-lg"
      >
        {/* Commodity image */}
        <div className="bezel-core relative aspect-[5/3] overflow-hidden bg-muted">
          <Image
            src={resolved.src}
            alt={resolved.alt || commodity.name}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 640px) 45vw, 100vw"
            placeholder={resolved.placeholder}
            blurDataURL={resolved.blurDataURL}
            className="object-cover transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.05]"
          />
        </div>

        {/* Card details: ONLY title, scientific name/subtitle, and Read Details button */}
        <div className="flex flex-1 flex-col p-4">
          <h3 className="font-display text-[17px] leading-tight font-bold tracking-[-0.02em] text-foreground">
            {commodity.name}
          </h3>
          <p className="mt-1 text-[12.5px] text-muted-foreground italic line-clamp-1">
            {commodity.tradeName}
          </p>

          {/* Action button aligned at the bottom */}
          <div className="mt-auto pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full text-[12.5px] font-medium border-border/80 transition-colors group-hover/card:border-spruce/40 group-hover/card:bg-[var(--spruce-surface)] group-hover/card:text-spruce"
              onClick={(e) => {
                e.stopPropagation()
                onSelect(commodity)
              }}
            >
              Read Details
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

/**
 * Commodity Detail Modal:
 * Displays all detailed origin, season, capacity description, full specification
 * attributes, and packaging specifications in a responsive light/dark dialog.
 */
function CommodityDetailModal({
  commodity,
  isOpen,
  onClose,
}: {
  commodity: Commodity | null
  isOpen: boolean
  onClose: () => void
}) {
  React.useEffect(() => {
    if (!isOpen || !commodity) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, commodity, onClose])

  if (!isOpen || !commodity) return null

  const resolved = resolveImage(commodity.image, commodity.name)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="commodity-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in-0 duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="relative flex flex-col w-full max-w-3xl max-h-[92vh] overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl ring-1 ring-border animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 md:px-7 md:py-4.5 bg-card/95 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex-1 pr-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded bg-spruce/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase text-spruce">
                {commodity.group}
              </span>
              <span className="text-[12px] text-muted-foreground italic">
                {commodity.tradeName}
              </span>
            </div>
            <h2
              id="commodity-modal-title"
              className="mt-1 font-display text-[1.4rem] sm:text-[1.7rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground"
            >
              {commodity.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground active:scale-95"
            aria-label="Close dialog"
          >
            <Icon icon={Cancel01Icon} size={18} />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-5 md:p-7 space-y-6">
          {/* Top Overview: Photo + Origin/Season & Capacity */}
          <div className="grid gap-6 sm:grid-cols-2 items-start">
            <div className="bezel-core relative aspect-[5/3] sm:aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted border border-border">
              <Image
                src={resolved.src}
                alt={resolved.alt || commodity.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                placeholder={resolved.placeholder}
                blurDataURL={resolved.blurDataURL}
                className="object-cover"
              />
            </div>

            <div className="space-y-3.5">
              <div className="rounded-lg bg-muted/60 p-4 border border-border/60 space-y-2.5 text-[13px]">
                <div className="flex items-start justify-between gap-3 border-b border-border/40 pb-2">
                  <span className="text-muted-foreground">Origin</span>
                  <span className="font-medium text-foreground text-right">{commodity.origin}</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="text-muted-foreground">Shipping Season</span>
                  <span className="font-medium text-foreground text-right">{commodity.season}</span>
                </div>
              </div>

              {commodity.capacity && (
                <p className="text-[14px] font-medium leading-relaxed text-foreground/90">
                  {commodity.capacity}
                </p>
              )}

              <div className="rounded-md border border-spruce/20 bg-[var(--spruce-surface)]/60 p-3 text-[12px] leading-snug text-foreground/80">
                <span className="font-semibold text-spruce">Trade Note:</span> Export contracts are quoted FOB Djibouti or CFR destination port with certified third-party pre-shipment quality and weight inspections.
              </div>
            </div>
          </div>

          {/* Trade Specification Table */}
          {commodity.spec && commodity.spec.length > 0 && (
            <div className="space-y-3 pt-1">
              <h3 className="font-display text-[15.5px] font-bold tracking-[-0.01em] text-foreground">
                Trade Specification
              </h3>
              <dl className="grid gap-x-6 gap-y-2 rounded-lg bg-muted/60 p-4 border border-border/60 text-[13px] sm:grid-cols-2">
                {commodity.spec.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-0.5 border-b border-border/40 pb-1.5 last:border-none sm:last:border-none"
                  >
                    <dt className="text-[11.5px] text-muted-foreground">{row.label}</dt>
                    <dd data-numeric className="font-medium text-foreground">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Packaging & Logistics */}
          {commodity.packaging && (
            <div className="space-y-2 pt-1">
              <h3 className="font-display text-[15.5px] font-bold tracking-[-0.01em] text-foreground">
                Packaging & Loading Details
              </h3>
              <div className="rounded-lg bg-muted/50 p-3.5 border border-border/60 text-[13px] text-foreground/90 flex items-start gap-2.5">
                <Icon
                  icon={CheckmarkCircle02Icon}
                  size={16}
                  className="mt-0.5 shrink-0 text-spruce"
                />
                <p className="leading-relaxed">{commodity.packaging}</p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5 md:px-7 bg-muted/30 sticky bottom-0 z-20">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-[12.5px] text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            ← Back to commodities
          </Button>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              asChild
              variant="spruce"
              size="sm"
            >
              <a
                href={`/#quote?subject=${encodeURIComponent(commodity.name)}`}
                onClick={onClose}
              >
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
