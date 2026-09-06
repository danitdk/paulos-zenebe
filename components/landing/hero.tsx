"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"

import { RevealLines } from "@/components/motion/reveal"
import { Cta } from "@/components/site/cta"
import { hero } from "@/lib/data/content"
import { image, type ImageKey } from "@/lib/images"

/**
 * Hero.
 *
 * The composition is the business model. The headline states the loop the
 * company actually runs on, exports paying for imports, and the two full-height
 * columns to its right carry the same two directions in the same order: coffee
 * on the left, theatre on the right. No label is needed on either column; the
 * headline has already named them.
 *
 * Deliberately flat. No cards, no radius, no drop shadows, no overlapping
 * plates. The only edges are the hairline seams between the type panel and the
 * columns, which is what makes it read as architecture rather than as a stack
 * of floating objects. The columns bleed to the viewport edge while the type
 * stays on the content frame's gutter.
 *
 * The two columns drift at different rates on scroll. That is the whole motion
 * budget for this section, and it is doing real work: the offset is what makes
 * two flat panes read as two separate planes.
 *
 * Display scale is set against the panel width rather than picked first. The
 * headline is two fixed lines of copy, so the only correct size at a given
 * breakpoint is the largest one that still fits the longest line on one line.
 * That is why the scale steps DOWN at `lg`: the columns arrive there and the
 * type panel loses a third of its width in one jump. The panel takes back what
 * it can, which is why the columns run at 0.78fr rather than even.
 */
export function Hero() {
  const ref = React.useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Different rates, opposite signs. Routed through `useTransform` into a
  // transform, so both stay on the compositor via ScrollTimeline.
  const agriDrift = useTransform(scrollYProgress, [0, 1], ["0%", "7%"])
  const medicalDrift = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"])

  return (
    <section ref={ref} className="relative isolate">
      <div className="grid lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)]">
        {/* Type panel. The left padding resolves to the content frame's gutter
            on wide viewports, so the headline lines up with every section below
            it even though the section itself is full-bleed. */}
        <div
          className={[
            "flex items-center px-5 pt-12 pb-16 md:px-10 md:pt-14",
            "lg:py-20 lg:pr-16",
            "lg:pl-[max(2.5rem,calc((100vw-var(--container-page))/2+2.5rem))]",
          ].join(" ")}
        >
          <div className="max-w-[40rem]">
            <h1 className="font-display text-[clamp(1.4rem,7.2vw,3rem)] leading-[1.0] font-extrabold tracking-[-0.042em] sm:text-[3rem] md:text-[3.4rem] lg:text-[2.7rem] xl:text-[3.3rem]">
              <RevealLines lines={hero.headline} delay={0.08} />
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, transform: "translateY(14px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
              className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-muted-foreground"
            >
              {hero.subtext}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, transform: "translateY(14px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.44 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Cta href={hero.primaryCta.href}>{hero.primaryCta.label}</Cta>
              <Cta href={hero.secondaryCta.href} tone="outline">
                {hero.secondaryCta.label}
              </Cta>
            </motion.div>
          </div>
        </div>

        {/* Column pair. Order matches the headline: what goes out, then what
            comes in. Below `lg` they sit as a strip under the type. */}
        <div className="grid grid-cols-2 border-t border-border lg:border-t-0 lg:border-l">
          <HeroColumn
            imageKey="heroColumnAgri"
            drift={agriDrift}
            priority
            sizes="(min-width: 1024px) 21vw, 50vw"
          />
          <HeroColumn
            imageKey="heroColumnMedical"
            drift={medicalDrift}
            priority
            sizes="(min-width: 1024px) 21vw, 50vw"
            className="border-l border-border"
          />
        </div>
      </div>
    </section>
  )
}

function HeroColumn({
  imageKey,
  drift,
  sizes,
  priority,
  className,
}: {
  imageKey: ImageKey
  drift: MotionValue<string>
  sizes: string
  priority?: boolean
  className?: string
}) {
  const reduce = useReducedMotion()
  const { src, alt } = image(imageKey)

  return (
    <div
      className={[
        "relative overflow-clip",
        "aspect-[3/4] sm:aspect-[1/1] md:aspect-[5/4]",
        "lg:aspect-auto lg:min-h-[clamp(30rem,72vh,45rem)]",
        className ?? "",
      ].join(" ")}
    >
      {/* Oversized and inset, so the drift never exposes an edge. */}
      <motion.div
        style={reduce ? undefined : { y: drift }}
        className="absolute -inset-y-[9%] inset-x-0 will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          placeholder="blur"
          className="object-cover"
        />
      </motion.div>
    </div>
  )
}
