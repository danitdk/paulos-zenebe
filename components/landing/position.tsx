import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { Section } from "@/components/site/section"
import { position } from "@/lib/data/content"
import { image } from "@/lib/images"

/**
 * Closing position, and the only element on the page carrying `id="about"`.
 *
 * The section this replaced also claimed that anchor while the import / export
 * panels claimed it too, so the primary nav's "About" link resolved to whichever
 * came first in the document and never reached this copy at all.
 *
 * The four evidence figures moved up into the loop section, where the claim
 * they support is actually being made. What is left here is the part of the
 * story a buyer cannot get from the catalogue: where the company started, who
 * it serves, and what it says it is trying to become.
 */
export function Position() {
  const warehouse = image("warehouseGrain")

  return (
    <Section id="about" tone="paper" size="tight">
      <div className="frame">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
          <Reveal>
            <h2 className="max-w-[12ch] font-display text-[2rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-[2.5rem]">
              {position.headline}
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-5">
            {position.body.map((paragraph) => (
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
      </div>
    </Section>
  )
}
