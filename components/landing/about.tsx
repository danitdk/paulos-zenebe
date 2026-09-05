import Image from "next/image"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Section } from "@/components/site/section"
import { about } from "@/lib/data/content"
import { image } from "@/lib/images"

/**
 * About.
 *
 * Two columns of prose with a full-bleed plate beneath, then the four figures
 * the company can actually evidence. Anything we cannot evidence is left out
 * rather than rounded into a headline number, which is why there is no
 * "customers served" or "uptime" figure here.
 */
export function About() {
  const warehouse = image("warehouseGrain")

  return (
    <Section id="about" tone="paper">
      <div className="frame">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
          <Reveal>
            <h2 className="max-w-[16ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.4rem]">
              {about.headline}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-5">
            {about.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="max-w-[58ch] text-[16px] leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.06} className="bezel mt-14">
          <div className="bezel-core relative aspect-[16/7]">
            <Image
              src={warehouse.src}
              alt={warehouse.alt}
              fill
              sizes="(min-width: 1360px) 1280px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </Reveal>

        <RevealGroup
          as="ul"
          stagger={0.07}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-border"
        >
          {about.facts.map((fact) => (
            <RevealItem
              as="li"
              key={fact.label}
              className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <p
                data-numeric
                className="font-display text-[2.4rem] leading-none font-extrabold tracking-[-0.04em] lg:text-[2.9rem]"
              >
                {fact.value}
              </p>
              <p className="mt-3 max-w-[22ch] text-[13.5px] leading-snug text-muted-foreground">
                {fact.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  )
}
