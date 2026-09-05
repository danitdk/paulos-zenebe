"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Analytics01Icon,
  Cancel01Icon,
  DashboardSquare01Icon,
  Image02Icon,
  Invoice01Icon,
  Logout01Icon,
  Menu02Icon,
  Note01Icon,
  Package01Icon,
  Search01Icon,
  Settings02Icon,
  WheatIcon,
} from "@hugeicons/core-free-icons"

import { CommandPalette } from "@/components/admin/command-palette"
import { BrandMark } from "@/components/site/brand-mark"
import { Icon } from "@/components/site/icon"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { team } from "@/lib/data/admin"
import { layer } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * Admin shell.
 *
 * Dense product furniture rather than marketing layout: a fixed 15rem rail, a
 * 3.5rem top bar, and content on the page ground. The sidebar sits one step off
 * the page so the hierarchy reads without a drop shadow.
 *
 * The signed-in user is the first team record. Wiring real auth replaces that
 * one line.
 */

const nav = [
  { href: "/admin", label: "Dashboard", icon: DashboardSquare01Icon },
  { href: "/admin/quotes", label: "Enquiries", icon: Invoice01Icon },
  { href: "/admin/products", label: "Equipment", icon: Package01Icon },
  { href: "/admin/commodities", label: "Commodities", icon: WheatIcon },
  { href: "/admin/pages", label: "Landing page", icon: Note01Icon },
  { href: "/admin/media", label: "Media", icon: Image02Icon },
  { href: "/admin/reports", label: "Reports", icon: Analytics01Icon },
  { href: "/admin/settings", label: "Settings", icon: Settings02Icon },
]

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileNav, setMobileNav] = React.useState(false)
  const [paletteOpen, setPaletteOpen] = React.useState(false)
  const pathname = usePathname()
  const user = team[0]

  // Close the mobile rail on navigation, so a tap does not leave it covering
  // the page it just opened.
  React.useEffect(() => setMobileNav(false), [pathname])

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div className="min-h-svh bg-background lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* Rail */}
      <aside
        className={cn(
          "flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
          "lg:sticky lg:top-0 lg:h-svh",
          mobileNav ? "fixed inset-0 z-30" : "hidden lg:flex"
        )}
        style={mobileNav ? { zIndex: layer.overlay } : undefined}
      >
        <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-sidebar-border px-4">
          <BrandMark href="/admin" />
          <button
            type="button"
            onClick={() => setMobileNav(false)}
            aria-label="Close navigation"
            className="grid size-8 place-items-center rounded-md hover:bg-sidebar-accent lg:hidden"
          >
            <Icon icon={Cancel01Icon} size={17} />
          </button>
        </div>

        <nav aria-label="Admin" className="flex-1 overflow-y-auto p-3">
          <ul className="flex flex-col gap-0.5">
            {nav.map((item) => {
              // Exact match for the dashboard root, prefix match for sections,
              // so a detail page keeps its section highlighted.
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href)

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13.5px]",
                      "transition-colors duration-300 ease-out-expo",
                      active
                        ? "bg-[var(--spruce-surface)] font-medium text-spruce"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                  >
                    <Icon icon={item.icon} size={17} />
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-sidebar-border p-3">
          <div className="flex items-center gap-2.5 rounded-md px-2 py-2">
            <span
              aria-hidden
              className="grid size-8 shrink-0 place-items-center rounded-full bg-spruce font-display text-[11px] font-bold text-[var(--spruce-ink)]"
            >
              {user.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium">{user.name}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">
                {user.role}
              </span>
            </span>
            <Link
              href="/login"
              aria-label="Sign out"
              className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
            >
              <Icon icon={Logout01Icon} size={16} />
            </Link>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex min-w-0 flex-col">
        <header
          data-glass
          className="sticky top-0 flex h-14 items-center gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-xl md:px-6"
          style={{ zIndex: layer.sticky }}
        >
          <button
            type="button"
            onClick={() => setMobileNav(true)}
            aria-label="Open navigation"
            className="grid size-9 place-items-center rounded-md ring-1 ring-border hover:bg-muted lg:hidden"
          >
            <Icon icon={Menu02Icon} size={18} />
          </button>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex h-9 flex-1 items-center gap-2.5 rounded-md bg-muted/70 px-3 text-left text-[13px] text-muted-foreground ring-1 ring-transparent transition-colors duration-300 ease-out-expo hover:ring-border md:max-w-sm"
          >
            <Icon icon={Search01Icon} size={16} />
            <span className="flex-1">Search enquiries, equipment, media</span>
            <kbd
              data-numeric
              className="hidden rounded-sm bg-background px-1.5 py-0.5 text-[10.5px] ring-1 ring-border md:inline-block"
            >
              ⌘K
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/"
              className="hidden rounded-md px-2.5 py-1.5 text-[13px] text-muted-foreground transition-colors duration-300 ease-out-expo hover:bg-muted hover:text-foreground sm:inline-block"
            >
              View site
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-6 md:py-8">{children}</main>
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  )
}

/** Page header used by every admin route, so titles and actions line up. */
export function AdminHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.025em]">
          {title}
        </h1>
        {description ? (
          <p className="mt-1.5 max-w-[62ch] text-[13.5px] text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
    </header>
  )
}
