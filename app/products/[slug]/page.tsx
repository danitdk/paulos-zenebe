import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckmarkCircle02Icon, Certificate01Icon } from "@hugeicons/core-free-icons"

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Cta } from "@/components/site/cta"
import { Icon } from "@/components/site/icon"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import {
  availabilityLabel,
  getCategory,
  getProduct,
  products,
  relatedProducts,
} from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) return {}

  return {
    title: `${product.name}, ${product.brand} ${product.model}`,
    description: product.summary,
  }
}

/**
 * Product detail.
 *
 * The specification is the reason a procurement officer is on this page, so it
 * is given real space: one tinted block with a two-column key and value grid
 * rather than a bordered row per line. No price is shown, because capital
 * equipment is quoted per project and a number here would be fiction.
 */
export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) notFound()

  const category = getCategory(product.category)
  const related = relatedProducts(product)
  const resolved = resolveImage(product.image, `${product.brand} ${product.name}`)
  const inStock = product.availability === "in-stock"

  return (
    <>
      <SiteHeader />
      <main>
        <div className="frame pt-10 pb-4">
          <nav aria-label="Breadcrumb" className="text-[12.5px] text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/products" className="link-underline">
                  Equipment
                </Link>
              </li>
              {category ? (
                <>
                  <li aria-hidden>/</li>
                  <li>
                    <Link
                      href={`/products?category=${category.slug}`}
                      className="link-underline"
                    >
                      {category.name}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden>/</li>
              <li className="text-foreground">{product.name}</li>
            </ol>
          </nav>
        </div>

        <div className="frame grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:pb-24">
          <Reveal className="bezel lg:sticky lg:top-28 lg:self-start">
            <div className="bezel-core relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src={resolved.src}
                alt={resolved.alt || `${product.brand} ${product.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                placeholder={resolved.placeholder}
                blurDataURL={resolved.blurDataURL}
                className={cn(
                  product.image.startsWith("/product-2.jpg") ||
                    product.image.startsWith("/products/")
                    ? "object-contain p-4"
                    : "object-cover"
                )}
              />
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="font-mono text-[11px] tracking-[0.1em] text-muted-foreground uppercase">
              {product.brand} · {product.model}
            </p>
            <h1 className="mt-4 max-w-[24ch] font-display text-[2rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.4rem]">
              {product.name}
            </h1>
            <p className="mt-5 max-w-[52ch] text-[16.5px] leading-relaxed text-muted-foreground">
              {product.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px]">
              <span
                className={cn(
                  "inline-flex items-center gap-2 font-medium",
                  inStock ? "text-spruce" : "text-foreground"
                )}
              >
                {inStock ? (
                  <span aria-hidden className="size-1.5 rounded-full bg-spruce" />
                ) : null}
                {availabilityLabel[product.availability]}
              </span>
              <span className="text-muted-foreground">
                <span data-numeric className="text-foreground">
                  {product.leadTimeDays}
                </span>{" "}
                working days to delivery
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Cta href="/#quote">Contact Us</Cta>
              <Cta href="/#capabilities" tone="outline">
                Service and support
              </Cta>
            </div>
            <p className="mt-4 max-w-[46ch] text-[13px] leading-relaxed text-muted-foreground">
              Capital equipment is quoted per project. A quote covers the unit, delivery to
              site, installation, commissioning and staff training.
            </p>

            <div className="rule-fade mt-10" />

            <div className="mt-10 flex flex-col gap-4">
              {product.description.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="max-w-[58ch] text-[15.5px] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="mt-12 font-display text-[1.15rem] font-bold tracking-[-0.02em]">
              Specification
            </h2>
            {/* One block for the whole specification. A hairline under every row
                would turn a five-line spec into a data table. */}
            <dl className="mt-4 grid gap-x-6 gap-y-2.5 rounded-md bg-muted/70 p-5 text-[13.5px] sm:grid-cols-2">
              {product.specs.map((row) => (
                <div key={row.label} className="flex flex-col gap-0.5">
                  <dt className="text-[12px] text-muted-foreground">{row.label}</dt>
                  <dd data-numeric className="text-[13.5px]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-10 font-display text-[1.15rem] font-bold tracking-[-0.02em]">
              Included in the quoted price
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {product.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px]">
                  <Icon
                    icon={CheckmarkCircle02Icon}
                    size={17}
                    className="mt-0.5 text-spruce"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {product.marks.length ? (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {product.marks.map((mark) => (
                  <span
                    key={mark}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-muted px-2.5 py-1.5 text-[11.5px] font-medium"
                  >
                    <Icon icon={Certificate01Icon} size={14} className="text-spruce" />
                    {mark}
                  </span>
                ))}
              </div>
            ) : null}
          </Reveal>
        </div>

        {related.length ? (
          <section
            aria-labelledby="related-heading"
            className="border-t border-border bg-muted/40"
          >
            <div className="frame py-16 lg:py-20">
              <h2
                id="related-heading"
                className="font-display text-[1.5rem] font-extrabold tracking-[-0.025em]"
              >
                Also in {category?.name.toLowerCase()}
              </h2>

              <RevealGroup
                stagger={0.06}
                amount={0.1}
                className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {related.map((item) => {
                  const itemResolved = resolveImage(item.image, `${item.brand} ${item.name}`)
                  return (
                    <RevealItem as="article" key={item.slug} className="h-full">
                      <Link
                        href={`/products/${item.slug}`}
                        className="bezel group/card flex h-full flex-col transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised"
                      >
                        <div className="bezel-core relative aspect-[4/3] overflow-hidden bg-white">
                          <Image
                            src={itemResolved.src}
                            alt={itemResolved.alt || `${item.brand} ${item.name}`}
                            fill
                            sizes="(min-width: 1024px) 30vw, 100vw"
                            placeholder={itemResolved.placeholder}
                            blurDataURL={itemResolved.blurDataURL}
                            className={cn(
                              "transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.05]",
                              item.image.startsWith("/product-2.jpg") ||
                                item.image.startsWith("/products/")
                                ? "object-contain p-2"
                                : "object-cover"
                            )}
                          />
                        </div>
                        <div className="px-3.5 pt-4 pb-3.5">
                          <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted-foreground uppercase">
                            {item.brand} · {item.model}
                          </p>
                          <h3 className="mt-2 font-display text-[15.5px] leading-snug font-bold tracking-[-0.02em]">
                            {item.name}
                          </h3>
                        </div>
                      </Link>
                    </RevealItem>
                  )
                })}
              </RevealGroup>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  )
}
