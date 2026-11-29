"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Icon } from "@/components/site/icon"
import { Section, SectionHeading } from "@/components/site/section"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { categories, products } from "@/lib/data/catalog"
import { CompactProductCard, ProductDetailModal } from "@/components/products/product-detail-modal"
import type { Product } from "@/lib/data/types"

/**
 * Featured Medical Equipment Showcase.
 *
 * Symmetrical to the Export Commodities section: categories are organized into tabs
 * ("All equipment" + the 7 families). Each card is compact, displaying only the
 * product image, brand/model, category, title, and a "Read Details" button.
 *
 * Detailed specifications, scope of supply, descriptions, certifications, and quote
 * requests are presented in an accessible, responsive modal dialog.
 */
export function FeaturedRail() {
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null)

  return (
    <Section id="equipment" tone="muted" size="tight">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            headline="On the floor and ready to install"
            body="Lines we hold or bring in on a short cycle. Every one is quoted with installation, commissioning and training included."
          >
            <Link
              href="/products"
              className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-spruce transition-colors duration-300"
            >
              <span className="link-underline">Browse full 29-product catalogue</span>
              <Icon
                icon={ArrowUpRight01Icon}
                size={15}
                className="transition-transform duration-400 ease-spatial group-hover/link:translate-x-[3px] group-hover/link:-translate-y-[2px]"
              />
            </Link>
          </SectionHeading>
        </div>

        <Reveal className="mt-10 lg:mt-12">
          <Tabs defaultValue="all" className="gap-8">
            <div className="-mx-5 overflow-x-auto px-5 md:-mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <TabsList
                variant="line"
                className="h-auto min-w-max gap-0 rounded-none border-b border-border p-0"
              >
                <TabsTrigger
                  value="all"
                  className="h-10 flex-none rounded-none px-4 font-display text-[14.5px] font-semibold tracking-[-0.01em] after:bottom-[-1px] after:h-[2px] after:bg-spruce data-active:bg-transparent data-active:text-foreground dark:data-active:bg-transparent"
                >
                  All equipment
                  <span
                    data-numeric
                    className="ml-1.5 text-[11px] font-normal text-muted-foreground"
                  >
                    {products.length}
                  </span>
                </TabsTrigger>

                {categories.map((cat) => {
                  const count = products.filter((p) => p.category === cat.slug).length
                  return (
                    <TabsTrigger
                      key={cat.slug}
                      value={cat.slug}
                      className="h-10 flex-none rounded-none px-4 font-display text-[14.5px] font-semibold tracking-[-0.01em] after:bottom-[-1px] after:h-[2px] after:bg-spruce data-active:bg-transparent data-active:text-foreground dark:data-active:bg-transparent"
                    >
                      {cat.name}
                      <span
                        data-numeric
                        className="ml-1.5 text-[11px] font-normal text-muted-foreground"
                      >
                        {count}
                      </span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>
            </div>

            {/* "All equipment" tab */}
            <TabsContent value="all" className="mt-8">
              <RevealGroup
                stagger={0.03}
                amount={0.05}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {products.map((product) => (
                  <RevealItem as="div" key={product.slug} className="h-full">
                    <CompactProductCard
                      product={product}
                      onSelect={setSelectedProduct}
                    />
                  </RevealItem>
                ))}
              </RevealGroup>
            </TabsContent>

            {/* Individual Category Tabs */}
            {categories.map((cat) => {
              const catProducts = products.filter((p) => p.category === cat.slug)
              return (
                <TabsContent key={cat.slug} value={cat.slug} className="mt-8">
                  <RevealGroup
                    stagger={0.04}
                    amount={0.05}
                    className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  >
                    {catProducts.map((product) => (
                      <RevealItem as="div" key={product.slug} className="h-full">
                        <CompactProductCard
                          product={product}
                          onSelect={setSelectedProduct}
                        />
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </TabsContent>
              )
            })}
          </Tabs>
        </Reveal>

        {/* Modal Dialog */}
        <ProductDetailModal
          product={selectedProduct}
          isOpen={Boolean(selectedProduct)}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </Section>
  )
}
