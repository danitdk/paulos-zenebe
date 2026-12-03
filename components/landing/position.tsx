import { VisionMissionCards } from "@/components/landing/vision-mission-cards"
import { Reveal } from "@/components/motion/reveal"
import { Section } from "@/components/site/section"
import { position } from "@/lib/data/content"
import { company } from "@/lib/site"

/**
 * Company Profile / About section (`id="about"`).
 *
 * Aligned strictly to the official Pole Import and Export Company Profile:
 * founder, history (expanded 2021 from coffee/oilseeds export & car importing),
 * elevated Vision, Mission & Philosophy cards, international export markets,
 * and domestic healthcare customers across Ethiopia.
 */
export function Position() {
  const pillars = [position.vision, position.mission, position.philosophy]

  return (
    <Section id="about" tone="paper" size="tight">
      <div className="frame">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
          <Reveal>
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-spruce uppercase">
              {position.eyebrow}
            </p>
            <h2 className="mt-3 max-w-[16ch] font-display text-[2rem] leading-[1.06] font-extrabold tracking-[-0.035em] sm:text-[2.45rem]">
              {position.headline}
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="flex flex-col gap-4">
            {position.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="max-w-[58ch] text-[15.5px] leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        {/* Clean Elevated Vision, Mission & Philosophy Cards */}
        <VisionMissionCards items={pillars} />

        {/* Equal-Height Export Markets & Domestic Healthcare Customers Cards */}
        <Reveal
          delay={0.08}
          className="mt-6 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2"
        >
          {/* Left Card: Export Markets */}
          <article className="flex h-full flex-col rounded-lg bg-white p-7 text-card-foreground shadow-floating ring-1 ring-border transition-all duration-300 hover:-translate-y-1 sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]">
                <GlobeIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-spruce uppercase">
                  Global Export Reach
                </p>
                <h3 className="mt-1 font-display text-[1.1rem] leading-snug font-bold tracking-[-0.015em] text-foreground">
                  Export Markets
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Destinations served by our coffee and oilseeds export desk:
            </p>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {company.exportMarkets.map((market) => (
                <li
                  key={market}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--spruce-hairline)] bg-[var(--spruce-surface)]/80 px-3.5 py-2 text-[13.5px] font-medium text-spruce"
                >
                  <MapPinIcon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                  <span>{market}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <div className="border-t border-border/70 pt-4 text-[12.5px] text-muted-foreground">
                Primary exports: Ethiopian coffee and oilseeds
              </div>
            </div>
          </article>

          {/* Right Card: Domestic Healthcare Customers */}
          <article className="flex h-full flex-col rounded-lg bg-white p-7 text-card-foreground shadow-floating ring-1 ring-border transition-all duration-300 hover:-translate-y-1 sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]">
                <BuildingIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-spruce uppercase">
                  Nationwide Distribution
                </p>
                <h3 className="mt-1 font-display text-[1.1rem] leading-snug font-bold tracking-[-0.015em] text-foreground">
                  Customers Served Across All Regions of Ethiopia
                </h3>
              </div>
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Healthcare institutions supplied with medical equipment, diagnostic kits, and pharmaceuticals:
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {company.customers.map((customer) => (
                <li
                  key={customer}
                  className="flex items-start gap-2.5 rounded-lg border border-border/70 bg-muted/40 px-3.5 py-2.5 text-[13.5px] leading-snug font-medium text-foreground/90"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-spruce" />
                  <span>{customer}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <div className="border-t border-border/70 pt-4 text-[12.5px] text-muted-foreground">
                Coverage: All regions across Ethiopia
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  )
}

function LucideSvg({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  )
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <LucideSvg className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </LucideSvg>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <LucideSvg className={className}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </LucideSvg>
  )
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <LucideSvg className={className}>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </LucideSvg>
  )
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <LucideSvg className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </LucideSvg>
  )
}
