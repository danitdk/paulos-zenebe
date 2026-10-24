import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { CtaLink } from "@/components/site/cta"
import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { categories } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"

/**
 * Catalogue entry point.
 *
 * Seven categories, seven cells, no filler tile. One tall 2 x 2 lead tile sets
 * the entry point and the row shape changes twice below it.
 *
 * All seven photographs share one spruce duotone treatment. That is what turns
 * a set of unrelated stock frames into a single catalogue system, and it means
 * the tiles read as a family before any text is read.
 *
 * This is now the only place the seven categories are listed. The import panel
 * that used to sit above it printed the same seven names with the same counts,
 * one screen earlier.
 */

/**
 * Explicit spans, so the cell count and the grid can never drift apart. Seven
 * categories, seven cells, no filler tile. On a four-column grid that resolves
 * to 2+1+1 / 2+2 / 2+1+1 across three rows, which changes the row rhythm twice
 * on the way down.
 */
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
]

export function CatalogBento() {
  return (
    <Section id="catalogue">
      <div className="frame">
        <SectionHeading
          headline="Seven families, installed and serviced by us"
          body="Twenty-nine lines across monitoring, laboratory, imaging, surgical, life support, ward furniture and pharmacy supply. Capital equipment is quoted per project, because the right specification depends on the room it goes into."
        >
          <CtaLink href="/products">Browse equipment</CtaLink>
        </SectionHeading>

        <RevealGroup
          stagger={0.06}
          className="mt-12 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {categories.map((category, index) => (
            <RevealItem
              as="article"
              key={category.slug}
              className={cn("min-h-[15rem]", spans[index])}
            >
              <CategoryTile
                href={`/products?category=${category.slug}`}
                name={category.name}
                blurb={category.blurb}
                count={category.productCount}
                imageSrc={category.image}
                lead={index === 0}
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  )
}

function CategoryTile({
  href,
  name,
  blurb,
  count,
  imageSrc,
  lead,
}: {
  href: string
  name: string
  blurb: string
  count: number
  imageSrc: string
  lead: boolean
}) {
  const resolved = resolveImage(imageSrc, name)

  return (
    <Link
      href={href}
      className={cn(
        "group/tile relative flex h-full flex-col justify-end overflow-clip rounded-lg",
        "ring-1 ring-border transition-[box-shadow,transform] duration-500 ease-spatial",
        "hover:-translate-y-[3px] hover:shadow-raised"
      )}
    >
      <Image
        src={resolved.src}
        alt={resolved.alt || name}
        fill
        sizes={lead ? "(min-width: 1024px) 44vw, 100vw" : "(min-width: 1024px) 24vw, 50vw"}
        placeholder={resolved.placeholder}
        blurDataURL={resolved.blurDataURL}
        className="object-cover transition-transform duration-[900ms] ease-spatial group-hover/tile:scale-[1.04]"
      />

      {/* Scrim. Sized to the text block so the photograph stays readable at the
          top of the tile and the label stays legible at the bottom. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[oklch(0.11_0.01_118/0.92)] via-[oklch(0.11_0.01_118/0.45)] to-transparent"
      />

      <div className="relative p-5 text-[var(--ink-foreground)]">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display leading-[1.1] font-extrabold tracking-[-0.025em]",
              lead ? "text-[1.5rem] lg:text-[1.9rem]" : "text-[1.15rem]"
            )}
          >
            {name}
          </h3>
          <span
            aria-hidden
            className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-sm bg-white/12 transition-transform duration-400 ease-spatial group-hover/tile:translate-x-[3px] group-hover/tile:-translate-y-[2px]"
          >
            <Icon icon={ArrowUpRight01Icon} size={14} />
          </span>
        </div>

        <p
          className={cn(
            "mt-2 max-w-[38ch] text-[13px] leading-snug text-white/72",
            lead ? "block" : "hidden lg:block"
          )}
        >
          {blurb}
        </p>

        <p data-numeric className="mt-3 text-[11px] text-white/55">
          {count} lines
        </p>
      </div>
    </Link>
  )
}
