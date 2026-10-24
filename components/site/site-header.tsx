"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight01Icon,
  Call02Icon,
  Cancel01Icon,
  Menu02Icon,
} from "@hugeicons/core-free-icons"
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react"

import { BrandMark } from "@/components/site/brand-mark"
import { Cta } from "@/components/site/cta"
import { Icon } from "@/components/site/icon"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { categories } from "@/lib/data/catalog"
import { commodityGroups, commoditiesByGroup } from "@/lib/data/commodities"
import { resolveImage } from "@/lib/images"
import { company, layer, primaryNav } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Site header.
 *
 * Two rows at rest: a utility strip carrying the phone numbers, which is real
 * information for a procurement officer rather than atmosphere, and the nav row
 * itself. Once the page scrolls the strip collapses and the nav row picks up a
 * translucent backdrop, so the header settles to 64px and stops competing with
 * the content.
 *
 * Scroll state comes from Motion's `useScroll`, never a `scroll` event
 * listener, so it is batched with the frame loop.
 */
export function SiteHeader() {
  const [condensed, setCondensed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24
    // Only touch state on a threshold crossing, so scrolling does not re-render
    // the header on every frame.
    setCondensed((current) => (current === next ? current : next))
  })

  // Lock the page behind the mobile overlay.
  React.useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  return (
    <header
      className="sticky top-0"
      style={{ zIndex: layer.sticky }}
      data-condensed={condensed}
    >
      {/* Utility strip. Collapses on scroll via max-height rather than display,
          so it animates instead of snapping. */}
      <div
        className={cn(
          "overflow-clip border-b border-border bg-[var(--ink)] text-[var(--ink-foreground)]",
          "transition-[max-height,opacity] duration-500 ease-spatial",
          condensed ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        )}
      >
        <div className="frame flex h-9 items-center justify-between gap-4 text-[12.5px]">
          <p className="truncate text-[var(--ink-muted)]">
            Ethiopian coffee and oilseed exports, medical supply imports. {company.address.line},{" "}
            {company.address.city}
          </p>
          <div className="hidden items-center gap-4 sm:flex">
            {company.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 text-[var(--ink-foreground)] transition-colors duration-300 ease-out-expo hover:text-spruce"
              >
                <Icon icon={Call02Icon} size={14} />
                <span data-numeric>{phone}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Nav row. */}
      <div
        data-glass
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-spatial",
          condensed
            ? "border-border bg-background/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-border/70 bg-background"
        )}
      >
        <div className="frame flex h-16 items-center justify-between gap-4 xl:gap-6">
          <BrandMark />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) =>
              item.panel ? (
                <Popover key={item.label}>
                  <PopoverTrigger
                    openOnHover
                    delay={120}
                    closeDelay={140}
                    className={navItemClass}
                  >
                    {item.label}
                    <Icon
                      icon={ArrowRight01Icon}
                      size={14}
                      className="rotate-90 opacity-50 transition-transform duration-400 ease-spatial group-aria-expanded/nav:-rotate-90"
                    />
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    sideOffset={10}
                    className="w-auto max-w-[min(56rem,calc(100vw-3rem))] gap-0 rounded-xl p-0 ring-border"
                  >
                    {item.panel === "medical" ? <MedicalPanel /> : <AgriPanel />}
                  </PopoverContent>
                </Popover>
              ) : (
                <Link key={item.label} href={item.href} className={navItemClass}>
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Cta href="/#quote" size="md" className="hidden sm:inline-flex">
              Request a quote
            </Cta>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid size-10 place-items-center rounded-md ring-1 ring-border transition-colors duration-300 ease-out-expo hover:bg-muted lg:hidden"
            >
              <Icon icon={Menu02Icon} size={20} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}

const navItemClass =
  "group/nav inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-[13.5px] font-medium whitespace-nowrap text-muted-foreground transition-colors duration-300 ease-out-expo hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground xl:px-3 xl:text-[14px]"

/* -------------------------------------------------------------------------- */
/*  Mega menu panels                                                          */
/* -------------------------------------------------------------------------- */

function MedicalPanel() {
  return (
    <div className="grid w-[52rem] grid-cols-[1fr_15rem]">
      <div className="grid grid-cols-2 gap-x-6 gap-y-1 p-5">
        {categories.map((category) => {
          const resolved = resolveImage(category.image, category.name)
          return (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group/cat flex items-start gap-3 rounded-md p-2.5 transition-colors duration-300 ease-out-expo hover:bg-muted"
            >
              <span className="relative size-11 shrink-0 overflow-clip rounded-sm ring-1 ring-border">
                <Image
                  src={resolved.src}
                  alt={category.name}
                  fill
                  sizes="44px"
                  placeholder={resolved.placeholder}
                  blurDataURL={resolved.blurDataURL}
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-medium text-foreground">
                  {category.name}
                </span>
                <span className="mt-0.5 block text-[12px] leading-snug text-muted-foreground">
                  {category.blurb}
                </span>
              </span>
            </Link>
          )
        })}
      </div>

      <div className="flex flex-col justify-between gap-4 border-l border-border bg-muted/40 p-5">
        <div>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Every line is installed, commissioned and serviced by our own engineers, with
            parts held in Addis Ababa.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-spruce"
          >
            <span className="link-underline">Browse equipment</span>
            <Icon icon={ArrowRight01Icon} size={14} />
          </Link>
          <Link
            href="/#capabilities"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-300 ease-out-expo hover:text-foreground"
          >
            Service and support
          </Link>
        </div>
      </div>
    </div>
  )
}

function AgriPanel() {
  return (
    <div className="grid w-[40rem] grid-cols-3 gap-6 p-5">
      {commodityGroups.map((group) => (
        <div key={group}>
          <p className="pb-2 text-[13.5px] font-medium text-foreground">{group}</p>
          <div className="rule-fade" />
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {commoditiesByGroup(group).map((commodity) => (
              <li key={commodity.slug}>
                <Link
                  href="/#commodities"
                  className="text-[12.5px] text-muted-foreground transition-colors duration-300 ease-out-expo hover:text-spruce"
                >
                  {commodity.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Mobile overlay                                                            */
/* -------------------------------------------------------------------------- */

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion()

  React.useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  const links = [
    ...primaryNav,
    { label: "Browse equipment", href: "/products" },
    { label: "Request a quote", href: "/#quote" },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-glass
      className="fixed inset-0 flex flex-col bg-background/95 backdrop-blur-2xl lg:hidden"
      style={{ zIndex: layer.overlay }}
    >
      <div className="frame flex h-16 shrink-0 items-center justify-between border-b border-border">
        <BrandMark />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid size-10 place-items-center rounded-md ring-1 ring-border transition-colors duration-300 ease-out-expo hover:bg-muted"
        >
          <Icon icon={Cancel01Icon} size={20} />
        </button>
      </div>

      <nav aria-label="Primary" className="frame flex-1 overflow-y-auto py-8">
        <ul className="flex flex-col">
          {links.map((item, index) => (
            <motion.li
              key={item.label}
              initial={reduce ? false : { opacity: 0, transform: "translateY(18px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: reduce ? 0 : 0.05 + index * 0.055,
              }}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-[-0.02em]"
              >
                {item.label}
                <Icon icon={ArrowRight01Icon} size={20} className="text-muted-foreground" />
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-2 text-sm text-muted-foreground">
          {company.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} data-numeric>
              {phone}
            </a>
          ))}
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </div>
      </nav>
    </div>
  )
}
