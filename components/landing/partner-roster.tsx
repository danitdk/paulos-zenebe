import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { partners } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"

/**
 * Executive-grade B2B Partner Trust Bar positioned directly above the footer.
 *
 * Single-layer low-profile tiles with surface-matched logo frames (`#FFFFFF`
 * for light-ground marks and `#191919` for EMP) and calibrated zoom scaling so
 * all five marks read with balanced visual weight in both Light and Dark mode.
 */
export function PartnerRoster() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-t border-border bg-background"
      style={{ scrollMarginTop: "6rem" }}
    >
      <div className="frame py-12 md:py-14">
        <h2
          id="partners-heading"
          className="text-center text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase"
        >
          Trusted global manufacturers we represent in Ethiopia
        </h2>

        <Reveal amount={0.05} className="mt-7">
          <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {partners.map((partner) => {
              const resolved = resolveImage(partner.logo, `${partner.name} logo`)
              const isDarkSurface = partner.logoSurface === "dark"

              return (
                <li
                  key={partner.slug}
                  className={cn(
                    "group/partner flex flex-col overflow-hidden rounded-xl border border-border/80 shadow-ambient",
                    "transition-[transform,box-shadow,border-color] duration-300 ease-spatial",
                    "hover:-translate-y-0.5 hover:border-spruce/40 hover:shadow-raised",
                    "dark:border-white/10 dark:hover:border-spruce/50"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-20 w-full items-center justify-center overflow-hidden",
                      isDarkSurface ? "bg-[#191919]" : "bg-[#ffffff]"
                    )}
                  >
                    <div
                      className={cn(
                        "relative h-full w-full transition-transform duration-500 ease-spatial",
                        isDarkSurface
                          ? "scale-[1.45] [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] group-hover/partner:scale-[1.52]"
                          : "scale-[1.58] group-hover/partner:scale-[1.65]"
                      )}
                    >
                      <Image
                        src={resolved.src}
                        alt={resolved.alt || `${partner.name} logo`}
                        fill
                        sizes="(min-width: 1024px) 240px, 200px"
                        placeholder={resolved.placeholder}
                        blurDataURL={resolved.blurDataURL}
                        className="object-contain object-center"
                      />
                    </div>
                  </div>

                  <div className="border-t border-border/60 bg-card px-3 py-2 text-center dark:border-white/10">
                    <span className="block truncate text-xs font-semibold tracking-[-0.01em] text-foreground/90 transition-colors duration-300 group-hover/partner:text-spruce">
                      {partner.name}
                    </span>
                    {partner.since && (
                      <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground">
                        since {partner.since}
                      </span>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
