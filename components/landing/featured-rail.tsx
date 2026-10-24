"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { availabilityLabel, featuredProducts } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data/types"

/**
 * Featured equipment as a horizontal rail.
 *
 * A rail rather than a grid for two reasons: it is a different layout family
 * from the bento above it, and breadth is the point here. Scrolling is native
 * CSS scroll-snap, so it works with a trackpad, a touch swipe, the arrow keys
 * and the buttons, and needs no carousel dependency.
 */
export function FeaturedRail() {
  const railRef = React.useRef<HTMLDivElement>(null)
  const [edges, setEdges] = React.useState({ start: true, end: false })
  // Ready to install medical equipment lines
  const products = featuredProducts()

  const measure = React.useCallback(() => {
    const rail = railRef.current
    if (!rail) return
    const { scrollLeft, scrollWidth, clientWidth } = rail
    setEdges({
      start: scrollLeft < 8,
      end: scrollLeft + clientWidth > scrollWidth - 8,
    })
  }, [])

  React.useEffect(() => {
    measure()
    const rail = railRef.current
    if (!rail) return
    // Scoped to the rail element, not the window, and passive so it never
    // blocks the scroll itself.
    rail.addEventListener("scroll", measure, { passive: true })
    const observer = new ResizeObserver(measure)
    observer.observe(rail)
    return () => {
      rail.removeEventListener("scroll", measure)
      observer.disconnect()
    }
  }, [measure])

  function nudge(direction: -1 | 1) {
    const rail = railRef.current
    if (!rail) return
    // One card plus its gap, so a click always lands on a snap point.
    const card = rail.querySelector<HTMLElement>("[data-card]")
    const step = card ? card.offsetWidth + 12 : rail.clientWidth * 0.8
    rail.scrollBy({ left: step * direction, behavior: "smooth" })
  }

  return (
    <Section tone="muted" size="tight">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            headline="On the floor and ready to install"
            body="Lines we hold or bring in on a short cycle. Every one is quoted with installation, commissioning and training included."
          />

          <div className="flex gap-2">
            <RailButton
              direction="left"
              disabled={edges.start}
              onClick={() => nudge(-1)}
            />
            <RailButton direction="right" disabled={edges.end} onClick={() => nudge(1)} />
          </div>
        </div>

        {/* `-mx` plus matching padding lets the rail bleed past the frame edge,
            so a card is visibly cut off and the row reads as scrollable. */}
        <div
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Featured equipment, scrollable"
          className={cn(
            "mt-10 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-4",
            "md:-mx-10 md:px-10",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </Section>
  )
}

function RailButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right"
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Previous equipment" : "Next equipment"}
      className={cn(
        "grid size-10 place-items-center rounded-md bg-card ring-1 ring-border",
        "transition-[opacity,background-color,transform] duration-300 ease-out-expo",
        "hover:bg-muted active:scale-[0.96]",
        "disabled:pointer-events-none disabled:opacity-35"
      )}
    >
      <Icon icon={direction === "left" ? ArrowLeft01Icon : ArrowRight01Icon} size={18} />
    </button>
  )
}

function ProductCard({ product }: { product: Product }) {
  const resolved = resolveImage(product.image, `${product.brand} ${product.name}`)

  return (
    <article
      data-card
      className="w-[17rem] shrink-0 snap-start sm:w-[19rem]"
    >
      <Link
        href={`/products/${product.slug}`}
        className="bezel group/card block h-full transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised"
      >
        <div className="bezel-core relative aspect-[4/3] overflow-clip bg-white">
          <Image
            src={resolved.src}
            alt={resolved.alt || `${product.brand} ${product.name}`}
            fill
            sizes="19rem"
            placeholder={resolved.placeholder}
            blurDataURL={resolved.blurDataURL}
            className={cn(
              "transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.05]",
              product.image.startsWith("/product-2.jpg")
                ? "object-contain p-2"
                : "object-cover"
            )}
          />
        </div>

        <div className="px-3.5 pt-4 pb-3.5">
          <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted-foreground uppercase">
            {product.brand} · {product.model}
          </p>
          <h3 className="mt-2 font-display text-[16px] leading-snug font-bold tracking-[-0.02em]">
            {product.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-muted-foreground">
            {product.summary}
          </p>

          <div className="rule-fade mt-4" />

          <div className="mt-3 flex items-center justify-between gap-3">
            <Availability value={product.availability} />
            <span data-numeric className="text-[11px] text-muted-foreground">
              {product.leadTimeDays} day lead
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

/**
 * Stock state is the one place on this page that earns a status dot: it carries
 * real information a buyer acts on, rather than decorating a list.
 */
function Availability({ value }: { value: Product["availability"] }) {
  const inStock = value === "in-stock"

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11.5px] font-medium",
        inStock ? "text-spruce" : "text-muted-foreground"
      )}
    >
      {inStock ? (
        <span aria-hidden className="size-1.5 rounded-full bg-spruce" />
      ) : null}
      {availabilityLabel[value]}
    </span>
  )
}
