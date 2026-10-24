import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

/**
 * Brand mark using the official logo from `/public/logo.png`.
 * Scaled cleanly to fit header and footer navigation with preserved aspect ratio.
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
      <Image
        src="/logo.png"
        alt="Pole Import and Export"
        width={44}
        height={44}
        priority
        className="h-10 w-auto sm:h-11 max-w-[48px] shrink-0 rounded-md object-contain"
      />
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
