import { RevealGroup, RevealItem } from "@/components/motion/reveal"

export type PillarItem = {
  readonly title: string
  readonly body: string
}

/**
 * Clean elevated Vision, Mission, and Philosophy cards.
 *
 * Matches the Support card elevation in ProcessSequence: pure-white `bg-white`
 * surface, `rounded-lg`, `ring-1 ring-border`, `shadow-floating`, and a clean
 * upward hover transition.
 */
export function VisionMissionCards({
  items,
}: {
  items: readonly PillarItem[]
}) {
  return (
    <RevealGroup
      stagger={0.07}
      className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14"
    >
      {items.map((pillar) => (
        <RevealItem key={pillar.title} className="h-full">
          <article className="h-full rounded-lg bg-white p-6 text-card-foreground shadow-floating ring-1 ring-border transition-all duration-300 hover:-translate-y-1 sm:p-7">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-spruce uppercase">
              {pillar.title}
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/90">
              {pillar.body}
            </p>
          </article>
        </RevealItem>
      ))}
    </RevealGroup>
  )
}
