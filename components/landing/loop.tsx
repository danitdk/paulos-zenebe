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
 * Shows the two directions of trade (outbound exports funding inbound medical
 * equipment imports) as opposing drifting tracks followed by verified company
 * evidence figures. Rendered on a clean light slate ground.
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
      className="overflow-clip border-y border-border bg-[#F8FAFC] text-foreground"
    >
      <div className="frame pt-20 md:pt-28 lg:pt-32">
        <Reveal className="max-w-[46rem]">
          <h2
            id="loop-heading"
            className="max-w-[15ch] font-display text-[2.2rem] leading-[1.04] font-extrabold tracking-[-0.035em] sm:text-[2.9rem] lg:text-[3.4rem]"
          >
            {loop.headline}
          </h2>
          <p className="mt-6 max-w-[54ch] text-[16.5px] leading-relaxed text-muted-foreground">
            {loop.body}
          </p>
        </Reveal>
      </div>

      {/* Outbound. Portrait cells, drifting right. */}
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

      {/* Inbound. Landscape cells, drifting left. */}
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

      {/* Evidence figures divided by crisp hairline borders. */}
      <div className="frame pt-16 pb-20 md:pb-28 lg:pt-24 lg:pb-32">
        <RevealGroup
          as="ul"
          stagger={0.07}
          className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-border"
        >
          {figures.map((figure) => (
            <RevealItem
              as="li"
              key={figure.label}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <p
                data-numeric
                className="font-display text-[2.5rem] leading-none font-extrabold tracking-[-0.045em] text-foreground lg:text-[3rem]"
              >
                {figure.value}
              </p>
              <p className="mt-3.5 max-w-[22ch] text-[13.5px] leading-snug text-muted-foreground">
                {figure.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

function Track({
  drift,
  keys,
  ratio,
  width,
}: {
  drift: MotionValue<string>
  keys: ImageKey[]
  ratio: string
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

function Caption({
  direction,
  children,
}: {
  direction: "out" | "in"
  children: React.ReactNode
}) {
  return (
    <p className="flex max-w-[44ch] gap-3 text-[14.5px] leading-relaxed text-muted-foreground">
      <Icon
        icon={direction === "out" ? ArrowRight01Icon : ArrowLeft01Icon}
        size={18}
        className="mt-[3px] text-spruce"
      />
      <span>{children}</span>
    </p>
  )
}
