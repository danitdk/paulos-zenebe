import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/**
 * Section shell and heading.
 *
 * The heading stacks vertically on purpose. The "big headline left, small
 * explainer paragraph floating right" arrangement is the templated default and
 * it splits a section's message in two; one focused message per section reads
 * better and survives a narrow viewport without special cases.
 *
 * `eyebrow` exists but is rationed. Across the whole landing page only three
 * sections carry one. A section's position on the page already categorises it.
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
  /** `ink` is a deeper step of the same palette, not a theme inversion. */
  tone?: "paper" | "muted" | "ink"
  size?: "default" | "tight" | "flush"
}) {
  const tones = {
    paper: "bg-background",
    muted: "bg-muted/45",
    ink: "bg-[var(--ink)] text-[var(--ink-foreground)]",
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
            tone === "ink" ? "text-[var(--spruce-bright)]" : "text-muted-foreground"
          )}
        >
          {eyebrow}
        </p>
      ) : null}

      <h2 className="max-w-[26ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance sm:text-[2.4rem] lg:text-[2.7rem]">
        {headline}
      </h2>

      {body ? (
        <p
          className={cn(
            "mt-5 max-w-[52ch] text-[16px] leading-relaxed",
            tone === "ink" ? "text-[var(--ink-muted)]" : "text-muted-foreground"
          )}
        >
          {body}
        </p>
      ) : null}

      {children ? <div className="mt-7">{children}</div> : null}
    </Reveal>
  )
}
