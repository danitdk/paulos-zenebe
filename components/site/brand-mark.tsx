import Link from "next/link"

import { cn } from "@/lib/utils"

/**
 * The company has no supplied logo, so the identity here is typographic: a
 * machined monogram plate set against the wordmark in the display face. It is
 * a placeholder in the same sense the photography is, and it is deliberately
 * simple enough to swap for a real mark without touching layout.
 */
export function BrandMark({
  className,
  variant = "full",
  href = "/",
}: {
  className?: string
  variant?: "full" | "mark"
  href?: string | null
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-sm bg-spruce font-display text-[13px] font-extrabold tracking-[-0.04em] text-[var(--spruce-ink)]"
      >
        PL
      </span>
      {variant === "full" ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] leading-none font-bold tracking-[-0.025em]">
            Pole
          </span>
          {/* The Amharic trading name, set in its own face. Ethiopic is not
              covered by the Latin display font, so without this it would fall
              back to whatever the operating system happens to ship.

              It steps back with opacity rather than with `muted-foreground`,
              which is tuned for the paper ground: the footer renders this mark
              on `--ink`, where that token falls to 2.9:1. Inheriting the current
              colour clears AA on both grounds. */}
          <span className="mt-1 font-ethiopic text-[10.5px] leading-none opacity-70">
            ፖል አስመጭ እና ላኪ
          </span>
        </span>
      ) : null}
      <span className="sr-only">Pole Import and Export, home</span>
    </span>
  )

  if (!href) return content

  return (
    <Link
      href={href}
      className="rounded-md transition-opacity duration-300 ease-out-expo hover:opacity-80"
    >
      {content}
    </Link>
  )
}
