"use client"

import * as React from "react"
import Image from "next/image"
import * as icons from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { capabilities, processSteps } from "@/lib/data/content"
import { resolveImage } from "@/lib/images"
import type { ProcessStep } from "@/lib/data/types"

/**
 * How an order runs, as a sticky stack, with the support guarantees attached to
 * its tail.
 *
 * Service used to be its own section above this one, and it repeated the stack:
 * "installation and commissioning" is stage four, "export inspection and
 * shipping" is stages one and three, and "foreign currency, handled" is the
 * entire loop section. Only three guarantees were not already being made
 * somewhere else on the page, so only three are made here, and they sit at the
 * end of the sequence where a buyer is asking what happens after the last
 * stage. They keep `id="capabilities"`, so the nav link and the product-page
 * link both still land on them.
 *
 * Pinning is CSS `position: sticky`. No scroll library pins anything, no
 * element is measured on the main thread, and there is no plugin to clean up.
 * The only JavaScript is `useScroll` feeding two GPU-composited properties per
 * card, which is what makes the outgoing card recede instead of being covered.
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

      <Guarantees />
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
  const resolved = resolveImage(step.image, step.headline)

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
          <p className="font-display text-[13.5px] font-bold tracking-[-0.01em] text-spruce">
            {step.label}
          </p>
          <h3 className="max-w-[22ch] font-display text-[1.6rem] leading-[1.12] font-extrabold tracking-[-0.03em] lg:text-[2rem]">
            {step.headline}
          </h3>
          <p className="max-w-[50ch] text-[15px] leading-relaxed text-muted-foreground">
            {step.body}
          </p>
        </div>

        <div className="relative order-first aspect-[16/10] overflow-hidden lg:order-last lg:aspect-auto lg:min-h-[22rem]">
          <Image
            src={resolved.src}
            alt={resolved.alt || step.headline}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            placeholder={resolved.placeholder}
            blurDataURL={resolved.blurDataURL}
            className="object-cover transition-transform duration-700 ease-spatial hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
          />
        </div>
      </motion.article>
    </div>
  )
}

/**
 * What the stack does not cover. Three items, no card containers and no
 * dividers: elevation would imply a hierarchy between them that does not exist,
 * and a hairline under each row is what turns a short list into a table.
 */
function Guarantees() {
  return (
    <div
      id="capabilities"
      className="frame mt-16 lg:mt-24"
      style={{ scrollMarginTop: "6rem" }}
    >
      <div className="h-px w-full bg-[var(--ink-hairline)]" />

      <Reveal className="mt-12">
        <h3 className="max-w-[24ch] font-display text-[1.5rem] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[1.9rem]">
          What carries on after the fifth stage
        </h3>
      </Reveal>

      <RevealGroup
        stagger={0.07}
        className="mt-11 grid gap-x-10 gap-y-10 md:grid-cols-3"
      >
        {capabilities.map((capability) => {
          // Icon names live in the data so the copy and its glyph stay
          // together; the lookup is resolved here rather than in the data.
          const glyph = (icons as unknown as Record<string, IconSvgElement>)[
            capability.icon
          ]

          return (
            <RevealItem key={capability.title}>
              {glyph ? (
                <Icon
                  icon={glyph}
                  size={22}
                  className="text-[var(--spruce-bright)]"
                />
              ) : null}
              <h4 className="mt-4 font-display text-[17px] leading-snug font-bold tracking-[-0.02em]">
                {capability.title}
              </h4>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                {capability.body}
              </p>
            </RevealItem>
          )
        })}
      </RevealGroup>
    </div>
  )
}
