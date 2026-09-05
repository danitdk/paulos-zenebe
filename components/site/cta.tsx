import Link from "next/link"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { cn } from "@/lib/utils"

/**
 * The site's primary call to action.
 *
 * The trailing arrow sits in its own recessed plate rather than floating beside
 * the label, and travels diagonally on hover while the whole control takes a
 * small press on `:active`. Both are pure CSS, so this stays a Server Component
 * and ships no JavaScript.
 *
 * Radii follow the shape lock: 6px shell, 4px inner plate. Nothing is a pill.
 */
export function Cta({
  href,
  children,
  tone = "spruce",
  size = "lg",
  className,
}: {
  href: string
  children: React.ReactNode
  tone?: "spruce" | "ink" | "outline"
  size?: "lg" | "md"
  className?: string
}) {
  const tones = {
    spruce:
      "bg-spruce text-[var(--spruce-ink)] shadow-raised hover:bg-spruce-hover [--plate:oklch(0_0_0/0.14)]",
    ink: "bg-foreground text-background shadow-raised hover:bg-foreground/90 [--plate:oklch(1_0_0/0.14)]",
    outline:
      "bg-card text-foreground shadow-ambient ring-1 ring-border hover:ring-[var(--spruce-hairline)] [--plate:color-mix(in_oklch,var(--foreground)_7%,transparent)]",
  }

  return (
    <Link
      href={href}
      className={cn(
        "group/cta inline-flex items-center gap-3 rounded-md font-medium whitespace-nowrap",
        "transition-[background-color,box-shadow,transform] duration-400 ease-spatial",
        "active:scale-[0.985]",
        size === "lg" ? "h-12 pr-2 pl-5 text-[15px]" : "h-10 pr-1.5 pl-4 text-sm",
        tones[tone],
        className
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          "grid place-items-center rounded-sm bg-[var(--plate)]",
          "transition-transform duration-400 ease-spatial",
          "group-hover/cta:translate-x-[3px] group-hover/cta:-translate-y-[2px]",
          size === "lg" ? "size-8" : "size-7"
        )}
      >
        <Icon icon={ArrowUpRight01Icon} size={size === "lg" ? 17 : 15} />
      </span>
    </Link>
  )
}

/**
 * Text link with an arrow that steps forward on hover. Used where a full
 * control would be too loud, such as inside catalogue tiles.
 */
export function CtaLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-1.5 text-sm font-medium",
        "text-spruce transition-colors duration-300 ease-out-expo",
        className
      )}
    >
      <span className="link-underline">{children}</span>
      <Icon
        icon={ArrowUpRight01Icon}
        size={15}
        className="transition-transform duration-400 ease-spatial group-hover/link:translate-x-[3px] group-hover/link:-translate-y-[2px]"
      />
    </Link>
  )
}
