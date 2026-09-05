"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { RevealLines } from "@/components/motion/reveal"
import { Cta } from "@/components/site/cta"
import { hero } from "@/lib/data/content"
import { image } from "@/lib/images"

/**
 * Hero: asymmetric split, with the two trades stated by the composition as
 * well as by the headline. The theatre plate carries the import side, the
 * ploughing plate overlapping its corner carries the export side.
 *
 * The two plates travel at slightly different rates on scroll. That is the one
 * piece of parallax on the page and it is doing real work: the depth offset is
 * what makes the smaller plate read as sitting in front of the larger one
 * rather than pasted onto it.
 */
export function Hero() {
  const ref = React.useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Passing progress through useTransform into a transform keeps both of these
  // on the compositor via ScrollTimeline.
  const backPlate = useTransform(scrollYProgress, [0, 1], ["0px", "56px"])
  const frontPlate = useTransform(scrollYProgress, [0, 1], ["0px", "-32px"])

  const theatre = image("heroTheatre")
  const plough = image("divisionAgri")

  return (
    <section ref={ref} className="relative isolate overflow-clip">
      {/* Ground wash in the brand hue. Fixed opacity, no animation, and it sits
          behind everything so it never triggers a repaint. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_78%_-10%,var(--spruce-surface),transparent_62%)]"
      />

      <div className="frame grid gap-14 pt-14 pb-20 md:pt-18 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:items-center lg:gap-16 lg:pt-24 lg:pb-28">
        <div className="max-w-[40rem]">
          {/* Sized so each headline line fits on one line at every breakpoint.
              A wrapped display line here would push the CTAs below the fold, so
              the scale is chosen against the longest line rather than picked
              first and hoped for. */}
          <h1 className="font-display text-[2.15rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-[2.6rem] lg:text-[2.95rem]">
            <RevealLines lines={hero.headline} delay={0.08} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, transform: "translateY(14px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.34 }}
            className="mt-6 max-w-[34rem] text-[16.5px] leading-relaxed text-muted-foreground"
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

        {/* Plate cascade. Below `lg` the overlap is removed entirely: two
            stacked plates, no negative margins, no touch-target collisions. */}
        <div className="relative">
          <motion.div
            style={reduce ? undefined : { y: backPlate }}
            className="bezel will-change-transform"
          >
            <div className="bezel-core relative aspect-[4/3] lg:aspect-[7/5]">
              <Image
                src={theatre.src}
                alt={theatre.alt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            style={reduce ? undefined : { y: frontPlate }}
            className="bezel mt-4 w-[62%] will-change-transform lg:absolute lg:-bottom-14 lg:-left-12 lg:mt-0 lg:w-[46%] lg:shadow-floating"
          >
            <div className="bezel-core relative aspect-[5/4]">
              <Image
                src={plough.src}
                alt={plough.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 62vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
