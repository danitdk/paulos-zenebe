"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { Reveal } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/site/section"
import { processSteps } from "@/lib/data/content"
import { imageAlt, images, type ImageKey } from "@/lib/images"
import type { ProcessStep } from "@/lib/data/types"

/**
 * How an order runs, as a sticky stack. This is the only pinned sequence on the
 * page, and it earns the pin: the five stages are an ordered narrative, so
 * holding each one in place while the next arrives is the layout doing the
 * storytelling rather than decorating it.
 *
 * Pinning is CSS `position: sticky`. No scroll library pins anything, no
 * element is measured on the main thread, and there is no plugin to clean up.
 * The only JavaScript is `useScroll` feeding two GPU-composited properties per
 * card, which is what makes the outgoing card recede instead of simply being
 * covered.
 *
 * Steps are labelled by their verb. No "Stage 1 of 5" numbering: the verb is
 * the label, and the stack position already carries the order.
 */
export function ProcessSequence() {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  })

  return (
    <Section id="process" tone="ink" className="overflow-clip">
      <div className="frame">
        <SectionHeading
          eyebrow="How an order runs"
          headline="Five stages, and we are accountable for all of them"
          body="From the first site visit to the fifth year of service. Nothing here is subcontracted to a third party who will not answer the phone."
          tone="ink"
        />
      </div>

      {/* Sequence progress. A hairline track, not a filled bar: it tells you
          where you are in the stack and nothing else. */}
      <div className="frame mt-10">
        <div className="relative h-px w-full bg-[var(--ink-hairline)]">
          <motion.div
            aria-hidden
            className="absolute inset-y-0 left-0 w-full origin-left bg-spruce"
            style={reduce ? { scaleX: 1 } : { scaleX: scrollYProgress }}
          />
        </div>
      </div>

      <div ref={ref} className="frame relative mt-8 lg:mt-10">
        {processSteps.map((step, index) => (
          <StackCard
            key={step.label}
            step={step}
            index={index}
            total={processSteps.length}
          />
        ))}
      </div>
    </Section>
  )
}

function StackCard({
  step,
  index,
  total,
}: {
  step: ProcessStep
  index: number
  total: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Progress from the moment this card pins to the moment it has been fully
  // scrolled past. Driving scale and opacity from it is what creates the depth
  // between the pinned card and the one arriving over it.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93])
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.8, 0.35])

  const isLast = index === total - 1
  const key = step.image as ImageKey

  return (
    <div
      ref={ref}
      // The last card does not need to recede, so it also does not need to pin.
      className={isLast ? "relative" : "lg:sticky lg:top-24"}
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={
          reduce || isLast
            ? undefined
            : { scale, opacity, transformOrigin: "center top" }
        }
        className="mb-4 grid overflow-clip rounded-lg bg-card text-card-foreground shadow-floating ring-1 ring-border lg:mb-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]"
      >
        <div className="flex flex-col justify-center gap-5 p-7 md:p-10 lg:p-12">
          <p className="font-mono text-[11px] tracking-[0.2em] text-spruce uppercase">
            {step.label}
          </p>
          <h3 className="max-w-[22ch] font-display text-[1.6rem] leading-[1.12] font-extrabold tracking-[-0.03em] lg:text-[2rem]">
            {step.headline}
          </h3>
          <p className="max-w-[50ch] text-[15px] leading-relaxed text-muted-foreground">
            {step.body}
          </p>
        </div>

        <div className="relative order-first aspect-[16/10] lg:order-last lg:aspect-auto lg:min-h-[22rem]">
          <Image
            src={images[key]}
            alt={imageAlt[key]}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </motion.article>
    </div>
  )
}
