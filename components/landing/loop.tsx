"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { cn } from "@/lib/utils"
import { figures, loop } from "@/lib/data/content"
import { resolveImage, type ImageKey } from "@/lib/images"

/**
 * The loop.
 *
 * This replaces the pair of matched import / export panels that used to sit
 * here. Those panels pre-listed every equipment category and every crop family,
 * which the catalogue grid and the commodity tabs then listed again a screen
 * later; the page was reading its own contents page aloud twice.
 *
 * What is left is the one claim no competitor makes: the export desk earns the
 * hard currency the import desk runs on. Two full-bleed tracks carry the two
 * directions, and they move against each other as the section passes. That is
 * the whole reason the motion is here. Two flat strips drifting the same way
 * would be decoration; drifting apart, they are the mechanism the copy is
 * describing.
 *
 * Tracks are wider than the viewport and never translate far enough to expose
 * an edge, so the drift stays a pure `transform` on the compositor.
 */
export function Loop() {
  const ref = React.useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // Opposite signs, and neither range reaches 0, so a clipped edge is never
  // uncovered at either end of the pass.
  const outbound = useTransform(scrollYProgress, [0, 1], ["-11%", "-2%"])
  const inbound = useTransform(scrollYProgress, [0, 1], ["-2%", "-11%"])

  return (
    <section
      ref={ref}
      aria-labelledby="loop-heading"
      className="overflow-clip bg-[var(--ink)] text-[var(--ink-foreground)]"
    >
      <div className="frame pt-20 md:pt-28 lg:pt-32">
        <Reveal className="max-w-[46rem]">
          <h2
            id="loop-heading"
            className="max-w-[15ch] font-display text-[2.2rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-[2.9rem] lg:text-[3.4rem]"
          >
            {loop.headline}
          </h2>
          <p className="mt-6 max-w-[54ch] text-[16.5px] leading-relaxed text-[var(--ink-muted)]">
            {loop.body}
          </p>
        </Reveal>
      </div>

      {/* Outbound. Portrait cells, drifting right, caption on the left where
          the track is heading from. */}
      <div className="mt-14 lg:mt-20">
        <Track
          drift={outbound}
          keys={[
            "fieldPlough",
            "coffeeCherries",
            "harvest",
            "coffeeDrying",
            "divisionAgri",
          ]}
          ratio="aspect-[3/4]"
          width="lg:w-[23vw]"
        />
        <div className="frame mt-5">
          <Caption direction="out">{loop.outbound}</Caption>
        </div>
      </div>

      {/* Inbound. Landscape cells so the two tracks are not a matched pair, and
          the caption sits in the right-hand column. Four cells against the
          outbound five, and wider, so the two runs never read as a matched
          pair. Every frame is a room in use: the catalogue's own product and
          category photographs are cut-outs and spruce duotones, and either one
          dropped into this strip reads as a tile that wandered in. */}
      <div className="mt-12 lg:mt-16">
        <Track
          drift={inbound}
          keys={[
            "heroTheatre",
            "divisionMedical",
            "warehouseStore",
            "cleanroom",
          ]}
          ratio="aspect-[4/3]"
          width="lg:w-[29vw]"
        />
        <div className="frame mt-5 flex lg:justify-end">
          <Caption direction="in">{loop.inbound}</Caption>
        </div>
      </div>

      {/* What the loop has produced so far. Four figures, divided by hairlines
          rather than boxed, because they are one set and not four cards. */}
      <div className="frame pt-16 pb-20 md:pb-28 lg:pt-24 lg:pb-32">
        <RevealGroup
          as="ul"
          stagger={0.07}
          className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[var(--ink-hairline)]"
        >
          {figures.map((figure) => (
            <RevealItem
              as="li"
              key={figure.label}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <p
                data-numeric
                className="font-display text-[2.5rem] leading-none font-extrabold tracking-[-0.045em] lg:text-[3rem]"
              >
                {figure.value}
              </p>
              <p className="mt-3.5 max-w-[22ch] text-[13.5px] leading-snug text-[var(--ink-muted)]">
                {figure.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

/**
 * One direction of trade. The row is deliberately wider than the viewport so
 * it reads as a section of something continuing past both edges rather than as
 * a gallery of five photographs.
 */
function Track({
  drift,
  keys,
  ratio,
  width,
}: {
  drift: MotionValue<string>
  keys: ImageKey[]
  ratio: string
  /** Desktop cell width. The row has to stay wider than the viewport plus the
      drift range, or the clip exposes an edge at the end of the pass. */
  width: string
}) {
  const reduce = useReducedMotion()

  return (
    <div className="overflow-clip">
      <motion.div
        style={reduce ? { transform: "translateX(-6%)" } : { x: drift }}
        className="flex min-w-max gap-3 will-change-transform"
      >
        {keys.map((key) => {
          const resolved = resolveImage(key)
          return (
            <div
              key={key}
              className={cn(
                "relative w-[52vw] shrink-0 overflow-clip rounded-lg sm:w-[34vw]",
                ratio,
                width
              )}
            >
              <Image
                src={resolved.src}
                alt={resolved.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 34vw, 52vw"
                placeholder={resolved.placeholder}
                blurDataURL={resolved.blurDataURL}
                className="object-cover"
              />
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}

/**
 * The arrow is the only thing naming the direction, which is why there is no
 * "Import" / "Export" label above either track. It carries real meaning here,
 * so it is not decoration.
 */
function Caption({
  direction,
  children,
}: {
  direction: "out" | "in"
  children: React.ReactNode
}) {
  return (
    <p className="flex max-w-[44ch] gap-3 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
      <Icon
        icon={direction === "out" ? ArrowRight01Icon : ArrowLeft01Icon}
        size={18}
        className="mt-[3px] text-[var(--spruce-bright)]"
      />
      <span>{children}</span>
    </p>
  )
}
