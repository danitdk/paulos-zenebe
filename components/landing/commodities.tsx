"use client"

import Image from "next/image"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Section, SectionHeading } from "@/components/site/section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { commodityGroups, commoditiesByGroup } from "@/lib/data/commodities"
import { imageAlt, images, type ImageKey } from "@/lib/images"

/**
 * Export commodities.
 *
 * Twelve crops is too many for a flat list and far too many for a spec table
 * with a hairline under every row. They group cleanly into three families, so
 * the section uses tabs: the buyer picks the family they trade, and each crop
 * becomes a card carrying its origin, season and trade specification.
 *
 * Specification values sit in a single tinted block with a light internal grid
 * rather than one bordered row each, so a five-line spec reads as one object.
 */
export function Commodities() {
  return (
    <Section id="commodities">
      <div className="frame">
        <SectionHeading
          eyebrow="Export commodities"
          headline="Bought by region, graded before loading"
          body="Twelve crops from the regions that grow them best. Every contract ships against an agreed specification with the inspection certificate the buyer's bank requires."
        />

        <Reveal className="mt-11 lg:mt-14">
          <Tabs defaultValue="Oilseeds" className="gap-8">
            <TabsList
              variant="line"
              className="h-auto gap-0 rounded-none border-b border-border p-0"
            >
              {commodityGroups.map((group) => (
                <TabsTrigger
                  key={group}
                  value={group}
                  className="h-10 flex-none rounded-none px-4 font-display text-[15px] font-semibold tracking-[-0.01em] after:bottom-[-1px] after:h-[2px] after:bg-spruce data-active:bg-transparent data-active:text-foreground dark:data-active:bg-transparent"
                >
                  {group}
                  <span
                    data-numeric
                    className="ml-1.5 text-[11px] font-normal text-muted-foreground"
                  >
                    {commoditiesByGroup(group).length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {commodityGroups.map((group) => (
              <TabsContent key={group} value={group}>
                <RevealGroup
                  stagger={0.06}
                  amount={0.1}
                  className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
                >
                  {commoditiesByGroup(group).map((commodity) => (
                    <RevealItem as="article" key={commodity.slug} className="bezel h-full">
                      <div className="flex h-full flex-col">
                        <div className="bezel-core relative aspect-[5/3]">
                          <Image
                            src={images[commodity.image as ImageKey]}
                            alt={imageAlt[commodity.image as ImageKey]}
                            fill
                            sizes="(min-width: 1280px) 20vw, (min-width: 640px) 45vw, 100vw"
                            placeholder="blur"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex flex-1 flex-col px-3.5 pt-4 pb-3.5">
                          <h3 className="font-display text-[17px] leading-tight font-bold tracking-[-0.02em]">
                            {commodity.name}
                          </h3>
                          <p className="mt-1 text-[12px] text-muted-foreground italic">
                            {commodity.tradeName}
                          </p>

                          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[12.5px]">
                            <dt className="text-muted-foreground">Origin</dt>
                            <dd className="text-right">{commodity.origin}</dd>
                            <dt className="text-muted-foreground">Season</dt>
                            <dd className="text-right">
                              {commodity.season.replace("Ships ", "")}
                            </dd>
                          </dl>

                          <p className="mt-4 text-[12.5px] leading-snug text-muted-foreground">
                            {commodity.capacity}
                          </p>

                          {/* One tinted block for the whole specification. */}
                          <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-sm bg-muted/70 px-3 py-2.5 pt-2.5 text-[11.5px]">
                            {commodity.spec.map((row) => (
                              <div key={row.label} className="col-span-2 flex justify-between gap-3">
                                <dt className="text-muted-foreground">{row.label}</dt>
                                <dd data-numeric className="text-right">
                                  {row.value}
                                </dd>
                              </div>
                            ))}
                          </dl>

                          <p className="mt-3 text-[11px] leading-snug text-muted-foreground">
                            {commodity.packaging}
                          </p>
                        </div>
                      </div>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </Section>
  )
}
