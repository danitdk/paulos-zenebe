import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { categories } from "@/lib/data/catalog"
import { commodityGroups, commoditiesByGroup } from "@/lib/data/commodities"
import { image } from "@/lib/images"
import { company } from "@/lib/site"
import { cn } from "@/lib/utils"

/**
 * The two trades, as a full-bleed split with a hairline seam and no gutter.
 * Panels are deliberately unequal: different image ratios, different list
 * shapes, and the right panel starts lower on wide viewports. Two matched cards
 * would flatten the difference between an equipment business and a commodity
 * business.
 *
 * The section sits on `--ink`, which is a deeper step of the same olive palette
 * rather than a theme inversion. The page stays one theme throughout.
 */
export function Divisions() {
  const medical = image("divisionMedical")
  const agri = image("harvest")

  return (
    <section
      id="about"
      aria-label="Our two trades"
      className="bg-[var(--ink)] text-[var(--ink-foreground)]"
      style={{ scrollMarginTop: "6rem" }}
    >
      <div className="grid lg:grid-cols-2">
        {/* Import */}
        <article className="border-b border-[var(--ink-hairline)] lg:border-r lg:border-b-0">
          <Reveal className="relative aspect-[16/10] w-full lg:aspect-[16/11]">
            <Image
              src={medical.src}
              alt={medical.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </Reveal>

          <div className="px-5 py-14 md:px-10 lg:px-14 lg:py-16">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--spruce-bright)] uppercase">
              Import
            </p>
            <h3 className="mt-4 max-w-[22ch] font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[2.1rem]">
              Equipment we install and stand behind
            </h3>
            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
              Diagnostic, surgical and life-support equipment, plus the diagnostics and
              pharmacy supply that go with it, from five manufacturers we represent in
              Ethiopia. We commission every unit ourselves and hold the parts that keep it
              running.
            </p>

            <RevealGroup
              as="ul"
              stagger={0.05}
              className="mt-9 grid grid-cols-1 gap-x-8 sm:grid-cols-2"
            >
              {categories.map((category) => (
                <RevealItem as="li" key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="group/row flex items-baseline justify-between gap-4 border-b border-[var(--ink-hairline)] py-3 transition-colors duration-300 ease-out-expo hover:border-[var(--spruce-bright)]"
                  >
                    <span className="text-[14.5px] font-medium">{category.name}</span>
                    <span
                      data-numeric
                      className="text-[11.5px] text-[var(--ink-muted)] transition-colors duration-300 ease-out-expo group-hover/row:text-[var(--spruce-bright)]"
                    >
                      {category.productCount}
                    </span>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="mt-9">
              <p className="text-[12px] tracking-[0.04em] text-[var(--ink-muted)] uppercase">
                Who we supply
              </p>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed">
                {company.customers.join(", ")}, in every region of the country.
              </p>
            </div>

            <PanelLink href="/products">Browse the catalogue</PanelLink>
          </div>
        </article>

        {/* Export */}
        <article className="lg:pt-20">
          <Reveal className="relative aspect-[16/10] w-full lg:aspect-[16/9]">
            <Image
              src={agri.src}
              alt={agri.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </Reveal>

          <div className="px-5 py-14 md:px-10 lg:px-14 lg:py-16">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--spruce-bright)] uppercase">
              Export
            </p>
            <h3 className="mt-4 max-w-[22ch] font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.03em] lg:text-[2.1rem]">
              Crops bought where they grow best
            </h3>
            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
              Coffee, oilseeds, pulses and spices sourced by region rather than by whoever
              is cheapest that week, cleaned and graded before loading, and shipped against
              a specification the buyer has signed.
            </p>

            <RevealGroup stagger={0.06} className="mt-9 flex flex-col gap-6">
              {commodityGroups.map((group) => (
                <RevealItem key={group}>
                  <p className="font-display text-[15px] font-bold tracking-[-0.02em]">
                    {group}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--ink-muted)]">
                    {commoditiesByGroup(group)
                      .map((commodity) => commodity.name)
                      .join(", ")}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="mt-9">
              <p className="text-[12px] tracking-[0.04em] text-[var(--ink-muted)] uppercase">
                Shipping to
              </p>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed">
                {company.exportMarkets.join(", ")}.
              </p>
            </div>

            <PanelLink href="/#commodities">See commodity specifications</PanelLink>
          </div>
        </article>
      </div>
    </section>
  )
}

function PanelLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link mt-10 inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--spruce-bright)]",
        className
      )}
    >
      <span className="link-underline">{children}</span>
      <Icon
        icon={ArrowUpRight01Icon}
        size={15}
        className="transition-transform duration-400 ease-spatial group-hover/link:translate-x-[3px] group-hover/link:-translate-y-[2px]"
      />
    </Link>
  )
}
