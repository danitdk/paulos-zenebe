"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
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
import { categories } from "@/lib/data/catalog"
import { commodityGroups, commoditiesByGroup } from "@/lib/data/commodities"
import { resolveImage } from "@/lib/images"
import { company, layer, primaryNav } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Watches route changes (`pathname` and `searchParams`) inside a Suspense
 * boundary so any open mega-menu or mobile drawer closes automatically on
 * navigation.
 */
function RouteChangeMenuCloser({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const searchKey = searchParams.toString()

  React.useEffect(() => {
    onNavigate()
  }, [pathname, searchKey, onNavigate])

  return null
}

/**
 * Site header.
 *
 * Two rows at rest: a utility strip carrying the phone numbers and the primary
 * navigation row. Once the page scrolls the strip collapses and the nav row
 * picks up a translucent backdrop.
 *
 * Desktop mega-menus are controlled explicitly via React state with click
 * suppression so clicking any category link closes the dropdown immediately
 * and will not reopen until the pointer leaves and re-enters the trigger.
 */
export function SiteHeader() {
  const [condensed, setCondensed] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [openPanel, setOpenPanel] = React.useState<string | null>(null)
  const { scrollY } = useScroll()

  const navRef = React.useRef<HTMLElement>(null)
  const openPanelRef = React.useRef<string | null>(null)
  const suppressedPanelRef = React.useRef<string | null>(null)
  const openTimerRef = React.useRef<number | null>(null)
  const closeTimerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    openPanelRef.current = openPanel
  }, [openPanel])

  const clearTimers = React.useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closePanelImmediately = React.useCallback(
    (suppressLabel?: string) => {
      clearTimers()
      if (suppressLabel) {
        suppressedPanelRef.current = suppressLabel
      } else if (openPanelRef.current) {
        suppressedPanelRef.current = openPanelRef.current
      }
      setOpenPanel(null)
    },
    [clearTimers]
  )

  const handleRouteNavigate = React.useCallback(() => {
    clearTimers()
    if (openPanelRef.current) {
      suppressedPanelRef.current = openPanelRef.current
    }
    setOpenPanel(null)
    setMobileOpen(false)
  }, [clearTimers])

  const handleItemMouseEnter = React.useCallback(
    (label: string) => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
      if (suppressedPanelRef.current === label) return
      if (openPanelRef.current === label) return

      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current)
      }
      // Switch instantaneously if another menu is already open; otherwise add a
      // brief hover intent delay.
      const delay = openPanelRef.current ? 0 : 90
      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null
        setOpenPanel(label)
      }, delay)
    },
    []
  )

  const handleItemMouseLeave = React.useCallback((label: string) => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    if (suppressedPanelRef.current === label) {
      suppressedPanelRef.current = null
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      setOpenPanel((current) => (current === label ? null : current))
    }, 120)
  }, [])

  const handleTriggerClick = React.useCallback(
    (label: string) => {
      clearTimers()
      suppressedPanelRef.current = null
      setOpenPanel((current) => (current === label ? null : label))
    },
    [clearTimers]
  )

  React.useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  // Close open desktop mega-menu on Escape or outside click.
  React.useEffect(() => {
    if (!openPanel) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePanelImmediately(openPanel ?? undefined)
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closePanelImmediately()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [openPanel, closePanelImmediately])

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24
    setCondensed((current) => (current === next ? current : next))
  })

  // Lock page scroll behind the mobile overlay.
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
      <React.Suspense fallback={null}>
        <RouteChangeMenuCloser onNavigate={handleRouteNavigate} />
      </React.Suspense>

      {/* Utility strip. Collapses on scroll via max-height rather than display,
          so it animates instead of snapping. */}
      <div
        className={cn(
          "overflow-clip border-b border-border bg-[#F8FAFC] text-foreground",
          "transition-[max-height,opacity] duration-500 ease-spatial",
          condensed ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        )}
      >
        <div className="frame flex h-9 items-center justify-between gap-4 text-[12.5px]">
          <p className="truncate text-muted-foreground">
            Ethiopian coffee and oilseed exports, medical supply imports. {company.address.line},{" "}
            {company.address.city}
          </p>
          <div className="hidden items-center gap-4 sm:flex">
            {company.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors duration-300 ease-out-expo hover:text-spruce"
              >
                <Icon icon={Call02Icon} size={14} className="text-spruce" />
                <span>Call Us:</span>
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

          <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) =>
              item.panel ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleItemMouseEnter(item.label)}
                  onMouseLeave={() => handleItemMouseLeave(item.label)}
                >
                  <button
                    type="button"
                    aria-expanded={openPanel === item.label}
                    aria-haspopup="true"
                    onClick={() => handleTriggerClick(item.label)}
                    className={cn(
                      navItemClass,
                      "cursor-pointer",
                      openPanel === item.label && "bg-muted text-foreground"
                    )}
                  >
                    {item.label}
                    <Icon
                      icon={ArrowRight01Icon}
                      size={14}
                      className={cn(
                        "rotate-90 opacity-50 transition-transform duration-400 ease-spatial",
                        openPanel === item.label && "-rotate-90 opacity-80"
                      )}
                    />
                  </button>

                  {openPanel === item.label ? (
                    <div
                      role="region"
                      aria-label={item.label}
                      style={{ zIndex: layer.dropdown }}
                      className={cn(
                        "absolute top-full pt-2.5 animate-in fade-in-0 zoom-in-95 duration-150",
                        item.panel === "medical"
                          ? "left-0 w-[min(52rem,calc(100vw-14rem))] xl:w-[52rem]"
                          : "lg:-left-24 xl:left-0 w-[min(54rem,calc(100vw-10rem))] xl:w-[54rem]"
                      )}
                    >
                      <div className="overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border">
                        {item.panel === "medical" ? (
                          <MedicalPanel onClose={() => closePanelImmediately(item.label)} />
                        ) : (
                          <AgriPanel onClose={() => closePanelImmediately(item.label)} />
                        )}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => closePanelImmediately()}
                  className={navItemClass}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Cta href="/#quote" size="md" className="hidden sm:inline-flex">
              Contact Us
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

function MedicalPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="grid w-full grid-cols-[1fr_14rem] xl:grid-cols-[1fr_15rem]">
      <div className="grid grid-cols-2 gap-x-5 gap-y-1 p-5">
        {categories.map((category) => {
          const resolved = resolveImage(category.image, category.name)
          return (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              onClick={onClose}
              className="group/cat flex items-start gap-3 rounded-md p-2.5 transition-colors duration-300 ease-out-expo hover:bg-muted cursor-pointer"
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
                <span className="block text-[13.5px] font-medium text-foreground group-hover/cat:text-spruce transition-colors">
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
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-spruce cursor-pointer"
          >
            <span className="link-underline">Browse equipment</span>
            <Icon icon={ArrowRight01Icon} size={14} />
          </Link>
          <Link
            href="/#capabilities"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-300 ease-out-expo hover:text-foreground cursor-pointer"
          >
            Service and support
          </Link>
        </div>
      </div>
    </div>
  )
}

function AgriPanel({ onClose }: { onClose: () => void }) {
  function handleLinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    group?: string,
    commoditySlug?: string
  ) {
    onClose()

    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault()
      window.history.pushState(null, "", href)
      window.dispatchEvent(
        new CustomEvent("commodity-select", {
          detail: { group, commoditySlug },
        })
      )
      const el = document.getElementById("commodities")
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  return (
    <div className="w-full p-5 md:p-6">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {commodityGroups.map((group) => {
          const items = commoditiesByGroup(group)
          const groupHref = `/?group=${encodeURIComponent(group)}#commodities`

          return (
            <div key={group} className="flex flex-col">
              {/* Category Header Link */}
              <Link
                href={groupHref}
                onClick={(e) => handleLinkClick(e, groupHref, group)}
                className="group/head flex items-center justify-between pb-2 text-[14px] font-bold text-foreground transition-colors duration-200 hover:text-spruce cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <span>{group}</span>
                  <span className="text-[11.5px] font-medium text-muted-foreground group-hover/head:text-spruce">
                    ({items.length})
                  </span>
                </span>
                <Icon
                  icon={ArrowRight01Icon}
                  size={14}
                  className="opacity-0 -translate-x-1 transition-all duration-200 group-hover/head:opacity-100 group-hover/head:translate-x-0 text-spruce"
                />
              </Link>
              <div className="rule-fade" />

              {/* Individual Commodity Items */}
              <ul className="mt-2.5 flex flex-col gap-1">
                {items.map((commodity) => {
                  const itemHref = `/?group=${encodeURIComponent(group)}&commodity=${encodeURIComponent(commodity.slug)}#commodities`

                  return (
                    <li key={commodity.slug}>
                      <Link
                        href={itemHref}
                        onClick={(e) => handleLinkClick(e, itemHref, group, commodity.slug)}
                        className="group/link flex items-center justify-between rounded-md px-2 py-1.5 text-[12.5px] text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground cursor-pointer"
                      >
                        <span className="truncate group-hover/link:text-spruce transition-colors">
                          {commodity.name}
                        </span>
                        <Icon
                          icon={ArrowRight01Icon}
                          size={12}
                          className="shrink-0 opacity-0 -translate-x-1 transition-all duration-200 group-hover/link:opacity-80 group-hover/link:translate-x-0 text-spruce"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>

      {/* Bottom Info Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-[12.5px]">
        <span className="text-muted-foreground">
          Direct export from Ethiopia · Inspection & quality certified prior to loading
        </span>
        <Link
          href="/#commodities"
          onClick={(e) => handleLinkClick(e, "/#commodities")}
          className="inline-flex items-center gap-1.5 font-medium text-spruce transition-colors hover:text-spruce-hover cursor-pointer"
        >
          <span className="link-underline">View all 16 export crops</span>
          <Icon icon={ArrowRight01Icon} size={14} />
        </Link>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Mobile overlay                                                            */
/* -------------------------------------------------------------------------- */

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [medicalExpanded, setMedicalExpanded] = React.useState(false)
  const [agriExpanded, setAgriExpanded] = React.useState(false)
  const reduce = useReducedMotion()

  React.useEffect(() => {
    if (!open) {
      setMedicalExpanded(false)
      setAgriExpanded(false)
      return
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose])

  if (!open) return null

  function handleMobileCommodityClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    group?: string,
    commoditySlug?: string
  ) {
    onClose()
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault()
      window.history.pushState(null, "", href)
      window.dispatchEvent(
        new CustomEvent("commodity-select", {
          detail: { group, commoditySlug },
        })
      )
      const el = document.getElementById("commodities")
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  const otherLinks = [
    { label: "Browse equipment", href: "/products" },
    { label: "Contact Us", href: "/#quote" },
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

      <nav aria-label="Primary" className="frame flex-1 overflow-y-auto py-6">
        <ul className="flex flex-col">
          {primaryNav.map((item, index) => (
            <motion.li
              key={item.label}
              initial={reduce ? false : { opacity: 0, transform: "translateY(18px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: reduce ? 0 : 0.05 + index * 0.05,
              }}
              className="border-b border-border"
            >
              {item.label === "Medical equipment" ? (
                <div className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={onClose}
                      className="py-3 font-display text-[22px] font-semibold tracking-[-0.02em] hover:text-spruce"
                    >
                      Medical equipment
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMedicalExpanded(!medicalExpanded)}
                      aria-label="Toggle medical equipment categories"
                      aria-expanded={medicalExpanded}
                      className="grid size-10 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Icon
                        icon={ArrowRight01Icon}
                        size={20}
                        className={cn(
                          "transition-transform duration-300 ease-spatial",
                          medicalExpanded && "rotate-90 text-spruce"
                        )}
                      />
                    </button>
                  </div>

                  {medicalExpanded && (
                    <div className="mb-3 space-y-1.5 rounded-xl bg-muted/40 p-3 border border-border/70 animate-in fade-in-0 duration-200">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/products?category=${category.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between rounded-md px-2.5 py-2 text-[14px] font-medium text-foreground hover:bg-muted hover:text-spruce"
                        >
                          <span>{category.name}</span>
                          <span data-numeric className="text-[11.5px] text-muted-foreground">
                            {category.productCount}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : item.label === "Export commodities" ? (
                <div className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      href="/#commodities"
                      onClick={(e) => handleMobileCommodityClick(e, "/#commodities")}
                      className="py-3 font-display text-[22px] font-semibold tracking-[-0.02em] hover:text-spruce"
                    >
                      Export commodities
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAgriExpanded(!agriExpanded)}
                      aria-label="Toggle export commodities list"
                      aria-expanded={agriExpanded}
                      className="grid size-10 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <Icon
                        icon={ArrowRight01Icon}
                        size={20}
                        className={cn(
                          "transition-transform duration-300 ease-spatial",
                          agriExpanded && "rotate-90 text-spruce"
                        )}
                      />
                    </button>
                  </div>

                  {agriExpanded && (
                    <div className="mb-3 space-y-4 rounded-xl bg-muted/40 p-4 border border-border/70 animate-in fade-in-0 duration-200">
                      {commodityGroups.map((group, gIdx) => (
                        <div key={group} className="space-y-1.5">
                          <Link
                            href={`/?group=${encodeURIComponent(group)}#commodities`}
                            onClick={(e) =>
                              handleMobileCommodityClick(
                                e,
                                `/?group=${encodeURIComponent(group)}#commodities`,
                                group
                              )
                            }
                            className="flex items-center gap-2 text-[14.5px] font-bold text-foreground hover:text-spruce"
                          >
                            <span className="flex size-5.5 items-center justify-center rounded-full bg-spruce/15 text-spruce text-[11px] font-bold">
                              {gIdx + 1}
                            </span>
                            <span>{group}</span>
                          </Link>
                          <ul className="grid grid-cols-2 gap-1.5 pl-7">
                            {commoditiesByGroup(group).map((commodity) => (
                              <li key={commodity.slug}>
                                <Link
                                  href={`/?group=${encodeURIComponent(group)}&commodity=${encodeURIComponent(commodity.slug)}#commodities`}
                                  onClick={(e) =>
                                    handleMobileCommodityClick(
                                      e,
                                      `/?group=${encodeURIComponent(group)}&commodity=${encodeURIComponent(commodity.slug)}#commodities`,
                                      group,
                                      commodity.slug
                                    )
                                  }
                                  className="block py-1 text-[13px] text-muted-foreground hover:text-spruce truncate"
                                >
                                  {commodity.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-[-0.02em] hover:text-spruce"
                >
                  {item.label}
                  <Icon icon={ArrowRight01Icon} size={20} className="text-muted-foreground" />
                </Link>
              )}
            </motion.li>
          ))}

          {otherLinks.map((item, index) => (
            <motion.li
              key={item.label}
              initial={reduce ? false : { opacity: 0, transform: "translateY(18px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                delay: reduce ? 0 : 0.25 + index * 0.05,
              }}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-[-0.02em] text-muted-foreground hover:text-foreground"
              >
                {item.label}
                <Icon icon={ArrowRight01Icon} size={20} />
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground">
          {company.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replace(/\s/g, "")}`}
              data-numeric
              className="hover:text-spruce"
            >
              Call Us · {phone}
            </a>
          ))}
          <a href={`mailto:${company.email}`} className="hover:text-spruce">
            Email Us · {company.email}
          </a>
        </div>
      </nav>
    </div>
  )
}
