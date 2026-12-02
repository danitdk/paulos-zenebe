"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  Certificate01Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { availabilityLabel, getCategory } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data/types"

/**
 * Compact Product Card:
 * Renders only the product image, title, short subtitle/category, and a
 * "Read Details" button aligned at the bottom of the card.
 */
export function CompactProductCard({
  product,
  onSelect,
}: {
  product: Product
  onSelect: (product: Product) => void
}) {
  const [imgError, setImgError] = React.useState(false)
  const resolved = resolveImage(product.image, `${product.brand} ${product.name}`)
  const category = getCategory(product.category)

  return (
    <article className="bezel group/card flex h-full flex-col transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(product)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onSelect(product)
          }
        }}
        className="flex flex-1 flex-col cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-spruce rounded-lg"
      >
        {/* Product image */}
        <div className="bezel-core relative aspect-[4/3] w-full overflow-hidden bg-white">
          {imgError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-muted/40 p-4 text-center">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                {product.brand}
              </span>
              <span className="text-[12px] font-medium text-foreground/70 line-clamp-2">
                {product.model}
              </span>
            </div>
          ) : (
            <Image
              src={resolved.src}
              alt={resolved.alt || `${product.brand} ${product.name}`}
              fill
              sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
              placeholder={resolved.placeholder}
              blurDataURL={resolved.blurDataURL}
              onError={() => setImgError(true)}
              className={cn(
                "transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.05]",
                product.image.startsWith("/product-2.jpg")
                  ? "object-contain p-2.5"
                  : "object-cover"
              )}
            />
          )}
        </div>

        {/* Card details */}
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center justify-between gap-1.5">
            <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted-foreground uppercase truncate">
              {product.brand} · {product.model}
            </p>
            {category ? (
              <span className="shrink-0 text-[10.5px] font-medium text-spruce truncate max-w-[48%]">
                {category.name}
              </span>
            ) : null}
          </div>

          <h3 className="mt-1.5 font-display text-[15.5px] leading-snug font-bold tracking-[-0.02em] text-foreground line-clamp-2">
            {product.name}
          </h3>

          {/* Action button aligned at the bottom */}
          <div className="mt-auto pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full text-[12.5px] font-medium border-border/80 transition-colors group-hover/card:border-spruce/40 group-hover/card:bg-[var(--spruce-surface)] group-hover/card:text-spruce"
              onClick={(e) => {
                e.stopPropagation()
                onSelect(product)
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
 * Product Detail Modal:
 * Displays all detailed descriptions, technical specifications, scope of
 * supply, certifications, and availability in a fully responsive dialog.
 * Supports Escape key close and click-outside close.
 */
export function ProductDetailModal({
  product,
  isOpen,
  onClose,
}: {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}) {
  React.useEffect(() => {
    if (!isOpen || !product) return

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
  }, [isOpen, product, onClose])

  if (!isOpen || !product) return null

  const resolved = resolveImage(product.image, `${product.brand} ${product.name}`)
  const category = getCategory(product.category)
  const inStock = product.availability === "in-stock"

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in-0 duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="relative flex flex-col w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl ring-1 ring-border animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border p-5 md:px-7 md:py-4.5 bg-card/95 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex-1 pr-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted-foreground uppercase">
                {product.brand} · {product.model}
              </span>
              {category ? (
                <span className="inline-flex items-center rounded bg-spruce/10 px-2 py-0.5 text-[11px] font-medium text-spruce">
                  {category.name}
                </span>
              ) : null}
            </div>
            <h2
              id="modal-product-title"
              className="mt-1 font-display text-[1.35rem] sm:text-[1.65rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-foreground"
            >
              {product.name}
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

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-7 space-y-6">
          {/* Top Section: Photo + Overview Details */}
          <div className="grid gap-6 md:grid-cols-2 md:gap-8 items-start">
            {/* Left: Product Photo & Certification Badges */}
            <div className="space-y-3">
              <div className="bezel-core relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white border border-border p-3">
                <Image
                  src={resolved.src}
                  alt={resolved.alt || `${product.brand} ${product.name}`}
                  fill
                  sizes="(min-width: 1024px) 35vw, (min-width: 768px) 45vw, 100vw"
                  placeholder={resolved.placeholder}
                  blurDataURL={resolved.blurDataURL}
                  className={cn(
                    product.image.startsWith("/product-2.jpg")
                      ? "object-contain p-2"
                      : "object-cover"
                  )}
                />
              </div>

              {product.marks.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {product.marks.map((mark) => (
                    <span
                      key={mark}
                      className="inline-flex items-center gap-1 rounded bg-muted/80 px-2 py-1 text-[11px] font-medium text-muted-foreground border border-border/50"
                    >
                      <Icon icon={Certificate01Icon} size={13} className="text-spruce" />
                      {mark}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Availability, Summary, Description */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-md bg-muted/50 p-3 border border-border/60 text-[12.5px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-medium",
                    inStock ? "text-spruce" : "text-muted-foreground"
                  )}
                >
                  {inStock ? (
                    <span aria-hidden className="size-1.5 rounded-full bg-spruce" />
                  ) : null}
                  {availabilityLabel[product.availability]}
                </span>
                <span className="text-muted-foreground">
                  <span data-numeric className="font-semibold text-foreground">
                    {product.leadTimeDays}
                  </span>{" "}
                  day lead time
                </span>
              </div>

              <p className="text-[14.5px] font-medium leading-relaxed text-foreground">
                {product.summary}
              </p>

              <div className="space-y-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
                {product.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="rounded-md border border-spruce/20 bg-[var(--spruce-surface)]/60 p-3 text-[12px] leading-snug text-foreground/80">
                <span className="font-semibold text-spruce">Quoted per project:</span> Covers delivered equipment, on-site installation, engineering calibration, and staff training.
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          {product.specs.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-[15px] font-bold tracking-[-0.01em] text-foreground">
                Technical Specifications
              </h3>
              <dl className="grid gap-x-6 gap-y-2 rounded-lg bg-muted/60 p-4 border border-border/60 text-[13px] sm:grid-cols-2">
                {product.specs.map((row) => (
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

          {/* Included in Quoted Price */}
          {product.included.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-[15px] font-bold tracking-[-0.01em] text-foreground">
                Included in Quoted Price
              </h3>
              <ul className="grid gap-2 text-[13px] sm:grid-cols-2">
                {product.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-foreground/90">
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

        {/* Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5 md:px-7 bg-muted/30 sticky bottom-0 z-20">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-[12.5px] text-muted-foreground hover:text-foreground"
              onClick={onClose}
            >
              ← Back to showcase
            </Button>
            <Link
              href={`/products/${product.slug}`}
              className="hidden sm:inline-flex items-center gap-1 text-[12px] text-muted-foreground hover:text-spruce transition-colors"
            >
              Direct link
              <Icon icon={ArrowUpRight01Icon} size={13} />
            </Link>
          </div>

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
                href={`/#quote?subject=${encodeURIComponent(product.name)}`}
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

/**
 * Catalog Grid Component:
 * Reusable client component for displaying a list of products using CompactProductCard
 * with integrated ProductDetailModal state.
 */
export function CatalogGrid({ products }: { products: Product[] }) {
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null)

  return (
    <>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 animate-in fade-in-0 duration-200">
        {products.map((product) => (
          <div key={product.slug} className="h-full">
            <CompactProductCard
              product={product}
              onSelect={setSelectedProduct}
            />
          </div>
        ))}
      </div>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
