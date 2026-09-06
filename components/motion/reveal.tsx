"use client"

import * as React from "react"
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
} from "motion/react"

import { cn } from "@/lib/utils"

/**
 * Scroll entry primitives.
 *
 * Two rules drive the implementation:
 *
 * 1. Animate `transform`, `opacity` and `filter` only. Passing `transform` as a
 *    string keeps the animation eligible for WAAPI, so it runs off the main
 *    thread instead of being ticked in JavaScript.
 * 2. This is equipment procurement, not a product launch, so the curve settles
 *    rather than overshoots. No spring bounce anywhere on the site.
 *
 * Props extend Motion's own element props rather than React's DOM props: the
 * two disagree about `onDrag`, and Motion's definition is the correct one here.
 */

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const

const enter: Transition = {
  duration: 0.75,
  ease: EASE_OUT_EXPO,
}

/**
 * The state every reveal ends in, and the state a reduced-motion reader starts
 * in. It has to be stated rather than left implied by the absence of props.
 *
 * These components render on the server with `useReducedMotion()` false, so the
 * static HTML carries the hidden start state inline. When the hook flips true
 * after hydration, dropping the animation props does not clear it: Motion has
 * nothing to animate towards, so `opacity: 0` and `blur(6px)` stay on the
 * element and the reader is left looking at an empty section. Pairing
 * `initial={false}` with an explicit resting target snaps them to visible.
 */
const RESTING = {
  opacity: 1,
  transform: "translateY(0px)",
  filter: "blur(0px)",
} as const

type Direction = "up" | "left" | "right" | "none"

const offsets: Record<Direction, string> = {
  up: "translateY(28px)",
  left: "translateX(28px)",
  right: "translateX(-28px)",
  none: "translateY(0px)",
}

/** Tags these primitives are allowed to render as. */
type Tag = "div" | "section" | "ul" | "li" | "article" | "figure" | "header"

/**
 * `motion.div` and `motion.li` have structurally different prop types, so a
 * dynamic tag has to be resolved through one concrete component type. Every
 * usage below passes only props that are valid on any HTML element.
 */
function resolve(tag: Tag) {
  return motion[tag] as React.ComponentType<HTMLMotionProps<"div">>
}

type BaseProps = Omit<HTMLMotionProps<"div">, "ref">

/** A single block that lifts and sharpens as it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  amount = 0.25,
  as = "div",
  ...props
}: BaseProps & {
  delay?: number
  from?: Direction
  /** Fraction of the element that must be visible before it plays. */
  amount?: number
  as?: Tag
}) {
  const reduce = useReducedMotion()
  const Component = resolve(as)

  if (reduce) {
    return (
      <Component className={className} initial={false} animate={RESTING} {...props}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, transform: offsets[from], filter: "blur(6px)" }}
      whileInView={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ ...enter, delay }}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * Parent for a staggered set. The parent and its `RevealItem` children have to
 * live in the same client tree for variant propagation to reach them, which is
 * why both are exported from this one file.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.07,
  delay = 0,
  amount = 0.2,
  as = "div",
  ...props
}: BaseProps & {
  stagger?: number
  delay?: number
  amount?: number
  as?: Tag
}) {
  const reduce = useReducedMotion()
  const Component = resolve(as)

  if (reduce) {
    return (
      <Component className={className} initial={false} {...props}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...props}
    >
      {children}
    </Component>
  )
}

export function RevealItem({
  children,
  className,
  from = "up",
  as = "div",
  ...props
}: BaseProps & {
  from?: Direction
  as?: Tag
}) {
  const reduce = useReducedMotion()
  const Component = resolve(as)

  if (reduce) {
    return (
      <Component className={className} initial={false} animate={RESTING} {...props}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, transform: offsets[from], filter: "blur(6px)" },
        shown: {
          opacity: 1,
          transform: "translateY(0px)",
          filter: "blur(0px)",
          transition: enter,
        },
      }}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * Display type that resolves line by line. Reserved for the hero headline and
 * the two division panels, so it stays an event rather than a page-wide tic.
 */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
}: {
  lines: readonly string[]
  className?: string
  lineClassName?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  return (
    <span className={cn("block", className)}>
      {lines.map((line, index) => (
        // The clipping wrapper is what makes the line appear to rise out of the
        // baseline. `pb-[0.12em]` reserves descender room so a `g` or `y` in a
        // line is not shaved off by the clip.
        <span key={line} className="block overflow-clip pb-[0.12em]">
          {reduce ? (
            // Same reasoning as `RESTING`, and it matters most here: the start
            // state is `translateY(105%)` inside an `overflow-clip` wrapper, so
            // a headline left holding it is not merely faded, it is gone.
            <motion.span
              className={cn("block", lineClassName)}
              initial={false}
              animate={{ transform: "translateY(0%)" }}
            >
              {line}
            </motion.span>
          ) : (
            <motion.span
              className={cn("block", lineClassName)}
              initial={{ transform: "translateY(105%)" }}
              animate={{ transform: "translateY(0%)" }}
              transition={{
                duration: 0.95,
                ease: EASE_OUT_EXPO,
                delay: delay + index * 0.09,
              }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </span>
  )
}
