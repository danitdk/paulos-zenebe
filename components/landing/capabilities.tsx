import Image from "next/image"
import * as icons from "@hugeicons/core-free-icons"
import type { IconSvgElement } from "@hugeicons/react"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section } from "@/components/site/section"
import { capabilities } from "@/lib/data/content"
import { image } from "@/lib/images"

/**
 * Service and support.
 *
 * The heading sticks while the six capabilities scroll past it, which is a
 * layout family used nowhere else on the page. The capabilities themselves are
 * grouped by whitespace in a two-by-three arrangement with no card containers
 * and no dividers: elevation would imply a hierarchy between them that does not
 * exist, and a hairline under every row is what turns a list into a table.
 */
export function Capabilities() {
  const support = image("serviceLab")

  return (
    <Section id="capabilities" tone="muted">
      <div className="frame grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="max-w-[18ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.4rem]">
              The part of the sale that happens after delivery
            </h2>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-muted-foreground">
              Equipment that sits broken in a store room cost more than equipment that was
              never bought. Everything below is included in a capital quote rather than
              sold back to you afterwards.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="bezel mt-10 hidden lg:block">
            <div className="bezel-core relative aspect-[4/3]">
              <Image
                src={support.src}
                alt={support.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <RevealGroup
          stagger={0.07}
          amount={0.15}
          className="grid gap-x-10 gap-y-11 sm:grid-cols-2"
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
                  <Icon icon={glyph} size={22} className="text-spruce" />
                ) : null}
                <h3 className="mt-4 font-display text-[17px] leading-snug font-bold tracking-[-0.02em]">
                  {capability.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-foreground">
                  {capability.body}
                </p>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </Section>
  )
}
