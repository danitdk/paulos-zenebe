import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Section } from "@/components/site/section"
import { testimonials } from "@/lib/data/content"

/**
 * References.
 *
 * One lead quote carrying the most specific claim, with two supporting quotes
 * stacked beside it. Three quotes, three cells, deliberately unequal: a matched
 * row of three would give them all the same weight when they do not have it.
 *
 * Every quote is at most two lines of body and every attribution carries a name,
 * a role and an organisation. A quote with only a first name is not a reference.
 */
export function References() {
  const [lead, ...rest] = testimonials

  return (
    <Section tone="muted" size="tight">
      <div className="frame">
        <h2 className="sr-only">What our customers say</h2>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="rounded-lg bg-[var(--spruce-surface)] p-8 ring-1 ring-[var(--spruce-hairline)] md:p-10">
            <blockquote className="flex h-full flex-col">
              <p className="font-display text-[1.5rem] leading-[1.22] font-semibold tracking-[-0.02em] text-balance md:text-[1.75rem]">
                &ldquo;{lead.quote}&rdquo;
              </p>
              <footer className="mt-auto pt-8 text-[13.5px]">
                <p className="font-medium">{lead.name}</p>
                <p className="mt-0.5 text-muted-foreground">
                  {lead.role}, {lead.organisation}
                </p>
              </footer>
            </blockquote>
          </Reveal>

          <RevealGroup stagger={0.09} className="flex flex-col gap-8">
            {rest.map((reference) => (
              <RevealItem as="figure" key={reference.name} className="flex flex-col">
                <div className="rule-fade" />
                <blockquote className="mt-6">
                  <p className="text-[16.5px] leading-relaxed text-balance">
                    &ldquo;{reference.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-5 text-[13px]">
                  <span className="font-medium">{reference.name}</span>
                  <span className="mt-0.5 block text-muted-foreground">
                    {reference.role}, {reference.organisation}
                  </span>
                </figcaption>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  )
}
