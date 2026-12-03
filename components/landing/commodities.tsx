"use client"

import * as React from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { Cancel01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"

import { Reveal } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { Button, buttonVariants } from "@/components/ui/button"
import { commodities, commodityGroups } from "@/lib/data/commodities"
import { resolveImage } from "@/lib/images"
import type { Commodity } from "@/lib/data/types"

/**
 * Inner component wrapped in Suspense for useSearchParams support.
 */
function CommoditiesContent() {
  const searchParams = useSearchParams()
  const [selectedCommodity, setSelectedCommodity] = React.useState<Commodity | null>(null)
  const [highlightedGroup, setHighlightedGroup] = React.useState<(typeof commodityGroups)[number] | null>(
    null
  )

  const applySelection = React.useCallback(
    (groupName?: string | null, commoditySlug?: string | null, shouldScroll = false) => {
      let resolvedCommodity: Commodity | null = null
      let resolvedGroup: (typeof commodityGroups)[number] | null = null

      if (commoditySlug) {
        const normalizedSlug = commoditySlug.toLowerCase().trim()
        const found = commodities.find(
          (c) =>
            c.slug.toLowerCase() === normalizedSlug ||
            c.group.toLowerCase() === normalizedSlug ||
            c.name.toLowerCase().includes(normalizedSlug)
        )
        if (found) {
          resolvedCommodity = found
          resolvedGroup = found.group
        }
      }

      if (!resolvedGroup && groupName) {
        const normalizedGroup = groupName.toLowerCase().trim()
        const foundGroup = commodityGroups.find((g) => g.toLowerCase() === normalizedGroup)
        if (foundGroup) {
          resolvedGroup = foundGroup
        }
      }

      if (resolvedGroup) {
        setHighlightedGroup(resolvedGroup)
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

  return (
    <Section id="commodities" size="tight">
      <div className="frame">
        <SectionHeading
          headline="Coffee and oilseeds exported directly"
          body="Supported by our Ethiopian coffee specialists, our agricultural export division supplies buyers across America, Europe, Saudi Arabia, the UAE, and Asia—earning the foreign currency that funds our medical imports."
        />

        {/* Balanced 2-card grid matching the two official export divisions */}
        <Reveal className="mt-11 lg:mt-14">
          <div className="grid gap-6 md:grid-cols-2">
            {commodities.map((commodity) => (
              <ExportCard
                key={commodity.slug}
                commodity={commodity}
                highlighted={highlightedGroup === commodity.group}
                onSelect={setSelectedCommodity}
              />
            ))}
          </div>
        </Reveal>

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
 * Export commodities section (Coffee and Oilseeds).
 * Wrapped in React.Suspense to safely support useSearchParams in Next.js.
 */
export function Commodities() {
  return (
    <React.Suspense
      fallback={
        <Section id="commodities" size="tight">
          <div className="frame min-h-[320px]">
            <SectionHeading
              headline="Coffee and oilseeds exported directly"
              body="Supported by our Ethiopian coffee specialists, our agricultural export division supplies buyers across America, Europe, Saudi Arabia, the UAE, and Asia."
            />
          </div>
        </Section>
      }
    >
      <CommoditiesContent />
    </React.Suspense>
  )
}

function ExportCard({
  commodity,
  highlighted,
  onSelect,
}: {
  commodity: Commodity
  highlighted: boolean
  onSelect: (commodity: Commodity) => void
}) {
  const resolved = resolveImage(commodity.image, commodity.name)

  return (
    <article
      className={[
        "bezel group/card flex h-full flex-col transition-[transform,box-shadow,border-color] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised",
        highlighted ? "ring-2 ring-spruce/50" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        onClick={() => onSelect(commodity)}
        className="flex flex-1 flex-col text-left cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-spruce rounded-t-lg"
      >
        <div className="bezel-core relative aspect-[16/9] w-full overflow-hidden bg-muted">
          <Image
            src={resolved.src}
            alt={resolved.alt || commodity.name}
            fill
            sizes="(min-width: 768px) 46vw, 100vw"
            placeholder={resolved.placeholder}
            blurDataURL={resolved.blurDataURL}
            className="object-cover transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.04]"
          />
        </div>

        <div className="flex w-full flex-1 flex-col px-5 pt-5 pb-3">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-spruce uppercase">
            {commodity.group} Export
          </p>
          <h3 className="mt-1.5 font-display text-[1.35rem] leading-tight font-extrabold tracking-[-0.025em] text-foreground">
            {commodity.name}
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
            {commodity.summary}
          </p>
        </div>
      </button>

      <div className="px-5 pt-2 pb-5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full text-[13px] font-medium border-border/80 transition-colors group-hover/card:border-spruce/40 group-hover/card:bg-[var(--spruce-surface)] group-hover/card:text-spruce"
          onClick={() => onSelect(commodity)}
        >
          View export details
        </Button>
      </div>
    </article>
  )
}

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/50 backdrop-blur-xs animate-in fade-in-0 duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="relative flex flex-col w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl ring-1 ring-border animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 md:px-7 md:py-4.5 bg-card sticky top-0 z-20">
          <div className="flex-1 pr-2">
            <span className="inline-flex items-center rounded bg-spruce/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase text-spruce">
              {commodity.group} Export
            </span>
            <h2
              id="commodity-modal-title"
              className="mt-1.5 font-display text-[1.45rem] sm:text-[1.7rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground"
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

        <div className="flex-1 overflow-y-auto p-5 md:p-7 space-y-6">
          <div className="bezel-core relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted border border-border">
            <Image
              src={resolved.src}
              alt={resolved.alt || commodity.name}
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              placeholder={resolved.placeholder}
              blurDataURL={resolved.blurDataURL}
              className="object-cover"
            />
          </div>

          <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {commodity.description.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-lg bg-muted/60 p-4 border border-border/60 text-[13.5px]">
            <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Destination Markets
            </p>
            <p className="mt-1 font-medium text-foreground">{commodity.markets}</p>
          </div>

          {commodity.highlights.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="font-display text-[15px] font-bold tracking-[-0.01em] text-foreground">
                Key Operations
              </h3>
              <ul className="space-y-2">
                {commodity.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] text-foreground/90"
                  >
                    <Icon
                      icon={CheckmarkCircle02Icon}
                      size={16}
                      className="mt-0.5 shrink-0 text-spruce"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5 md:px-7 bg-muted/30 sticky bottom-0 z-20">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-[12.5px] text-muted-foreground hover:text-foreground"
            onClick={onClose}
          >
            ← Back to exports
          </Button>

          <div className="flex items-center gap-2.5">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <a
              href={`/?subject=${encodeURIComponent(commodity.name)}#quote`}
              onClick={onClose}
              className={buttonVariants({ variant: "spruce", size: "sm" })}
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
