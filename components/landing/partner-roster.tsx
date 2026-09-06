import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { partners } from "@/lib/data/catalog"
import { cn } from "@/lib/utils"

/**
 * Partner manufacturers, sitting directly under the hero rather than inside
 * it. These are real companies but none of them publishes a mark we can use, so
 * each gets a typographic monogram plate. The plate geometry varies per brand
 * so the row reads as five marks rather than five copies of one placeholder.
 *
 * Logos only. Which brand covers which product family is useful information,
 * but it belongs on the product cards and in the catalogue menu, not printed
 * under a logo where it adds nothing a buyer does not already know. The year
 * is the exception: how long an agreement has run is the thing a buyer is
 * actually weighing when they read a roster like this.
 *
 * The heading is set in plain body type, not as a tracked-out mono cap. The page
 * had a dozen of those and they had stopped separating anything.
 */

type PlateShape = "square" | "circle" | "rounded" | "rule" | "notch"

const plates: Record<string, { initials: string; shape: PlateShape }> = {
  aeonmed: { initials: "AE", shape: "circle" },
  urit: { initials: "UR", shape: "square" },
  "dawei-medical": { initials: "DW", shape: "rounded" },
  folee: { initials: "FL", shape: "rule" },
  "be-technology": { initials: "BE", shape: "notch" },
}

export function PartnerRoster() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-y border-border bg-muted/40"
      style={{ scrollMarginTop: "6rem" }}
    >
      <div className="frame py-10 md:py-12">
        <h2
          id="partners-heading"
          className="text-[13.5px] text-muted-foreground"
        >
          Manufacturers we represent in Ethiopia
        </h2>

        {/* Column hairlines only appear at `xl`, the first width where five
            names fit across without truncating. Below that the brands wrap to
            two rows and dividers would only add noise, so the grid falls back
            to plain spacing. */}
        <RevealGroup
          as="ul"
          stagger={0.06}
          className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 xl:grid-cols-5 xl:gap-x-0 xl:gap-y-0 xl:divide-x xl:divide-border"
        >
          {partners.map((partner) => {
            const plate = plates[partner.slug]
            return (
              <RevealItem
                as="li"
                key={partner.slug}
                className="flex items-center gap-3 xl:px-6 xl:first:pl-0 xl:last:pr-0"
              >
                <Monogram initials={plate.initials} shape={plate.shape} />
                <span className="min-w-0">
                  <span className="block truncate font-display text-[15px] leading-tight font-bold tracking-[-0.02em]">
                    {partner.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10.5px] text-muted-foreground">
                    since {partner.since}
                  </span>
                </span>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}

/**
 * A monogram in a machined plate. Kept to plain geometry: a ring, a filled
 * square, a rounded plate, a leading rule and a notched corner. No attempt is
 * made to imitate any manufacturer's real trademark.
 */
function Monogram({ initials, shape }: { initials: string; shape: PlateShape }) {
  const label = (
    <span className="font-display text-[11px] font-extrabold tracking-[-0.03em]">
      {initials}
    </span>
  )

  const base =
    "grid size-10 shrink-0 place-items-center text-foreground/80 transition-colors duration-400 ease-out-expo"

  switch (shape) {
    case "circle":
      return (
        <span aria-hidden className={cn(base, "rounded-full ring-1 ring-foreground/25")}>
          {label}
        </span>
      )
    case "square":
      return (
        <span
          aria-hidden
          className={cn(base, "rounded-sm bg-foreground text-background")}
        >
          {label}
        </span>
      )
    case "rounded":
      return (
        <span aria-hidden className={cn(base, "rounded-md bg-foreground/10")}>
          {label}
        </span>
      )
    case "rule":
      // `place-items-center` on the shared base centres the glyph; the rule is
      // absolutely positioned so it cannot shift that baseline.
      return (
        <span aria-hidden className={cn(base, "relative")}>
          <span className="absolute inset-y-1.5 left-0 w-[2px] bg-spruce" />
          {label}
        </span>
      )
    case "notch":
      return (
        <span
          aria-hidden
          className={cn(
            base,
            "bg-foreground/10 [clip-path:polygon(0_0,100%_0,100%_72%,72%_100%,0_100%)]"
          )}
        >
          {label}
        </span>
      )
  }
}
