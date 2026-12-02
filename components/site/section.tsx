import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/**
 * Section shell and heading.
 *
 * The heading stacks vertically on purpose. One focused message per section reads
 * better and survives a narrow viewport without special cases.
 */
export function Section({
  id,
  children,
  className,
  tone = "paper",
  size = "default",
}: {
  id?: string
  children: React.ReactNode
  className?: string
  /** All section tones stay within the unified Light Mode palette. */
  tone?: "paper" | "muted" | "ink"
  size?: "default" | "tight" | "flush"
}) {
  const tones = {
    paper: "bg-background",
    muted: "bg-[#F8FAFC]",
    ink: "bg-[#F1F5F9] text-foreground border-y border-border",
  }

  const sizes = {
    default: "py-20 md:py-28 lg:py-32",
    tight: "py-16 md:py-20 lg:py-24",
    flush: "",
  }

  return (
    <section
      id={id}
      className={cn("relative", tones[tone], sizes[size], className)}
      style={id ? { scrollMarginTop: "6rem" } : undefined}
    >
      {children}
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  headline,
  body,
  align = "start",
  className,
  tone = "paper",
  children,
}: {
  eyebrow?: string
  headline: string
  body?: string
  align?: "start" | "center"
  className?: string
  tone?: "paper" | "ink"
  /** Trailing controls, such as a "full catalogue" link. */
  children?: React.ReactNode
}) {
  return (
    <Reveal
      as="header"
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 font-mono text-[11px] tracking-[0.16em] uppercase",
            tone === "ink" ? "text-spruce" : "text-muted-foreground"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2 className="max-w-[26ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-[2.4rem] lg:text-[2.7rem]">
        {headline}
      </h2>

      {body ? (
        <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-muted-foreground">
          {body}
        </p>
      ) : null}

      {children ? <div className="mt-7">{children}</div> : null}
    </Reveal>
  )
}
