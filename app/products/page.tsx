import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { Cta } from "@/components/site/cta"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { availabilityLabel, categories, products } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data/types"

export const metadata: Metadata = {
  title: "Medical equipment catalogue",
  description:
    "Monitoring, laboratory, imaging, surgical, life support and hospital furniture, imported into Ethiopia and installed and serviced by our own engineers.",
}

/**
 * Catalogue index.
 *
 * Filtering is a plain link per category rather than client-side state: the URL
 * stays shareable, a filtered view can be linked from the mega menu and the
 * footer, and the page needs no JavaScript to work.
 */
export default async function ProductsPage(props: PageProps<"/products">) {
  const params = await props.searchParams
  const raw = params.category
  const active = typeof raw === "string" ? raw : undefined
  const category = categories.find((item) => item.slug === active)

  const visible = category
    ? products.filter((product) => product.category === category.slug)
    : products

  return (
    <>
      <SiteHeader />
      <main>
        <div className="border-b border-border bg-muted/40">
          <div className="frame py-12 md:py-16">
            <nav aria-label="Breadcrumb" className="text-[12.5px] text-muted-foreground">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="link-underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  {category ? (
                    <Link href="/products" className="link-underline">
                      Equipment
                    </Link>
                  ) : (
                    <span className="text-foreground">Equipment</span>
                  )}
                </li>
                {category ? (
                  <>
                    <li aria-hidden>/</li>
                    <li className="text-foreground">{category.name}</li>
                  </>
                ) : null}
              </ol>
            </nav>

            <h1 className="mt-6 max-w-[24ch] font-display text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[2.6rem]">
              {category ? category.name : "Medical equipment catalogue"}
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-muted-foreground">
              {category
                ? category.blurb
                : "Twenty-nine lines across equipment, diagnostics and pharmacy supply, from five manufacturers we represent in Ethiopia. Capital equipment is quoted per project because the right specification depends on the room it goes into."}
            </p>
          </div>
        </div>

        <div className="frame grid gap-10 py-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:py-16">
          <aside aria-label="Filter by category" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              Category
            </h2>
            <ul className="mt-4 flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
              <FilterLink href="/products" active={!category} count={products.length}>
                All equipment
              </FilterLink>
              {categories.map((item) => (
                <FilterLink
                  key={item.slug}
                  href={`/products?category=${item.slug}`}
                  active={category?.slug === item.slug}
                  count={item.productCount}
                >
                  {item.name}
                </FilterLink>
              ))}
            </ul>
          </aside>

          <div>
            <p aria-live="polite" className="text-[13px] text-muted-foreground">
              <span data-numeric>{visible.length}</span>{" "}
              {visible.length === 1 ? "line" : "lines"}
            </p>

            {visible.length === 0 ? (
              <EmptyState />
            ) : (
              <RevealGroup
                stagger={0.05}
                amount={0.05}
                className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
              >
                {visible.map((product) => (
                  <RevealItem as="article" key={product.slug} className="h-full">
                    <CatalogCard product={product} />
                  </RevealItem>
                ))}
              </RevealGroup>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function FilterLink({
  href,
  active,
  count,
  children,
}: {
  href: string
  active: boolean
  count: number
  children: React.ReactNode
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center justify-between gap-3 rounded-md px-2.5 py-2 text-[13.5px]",
          "transition-colors duration-300 ease-out-expo",
          active
            ? "bg-[var(--spruce-surface)] font-medium text-spruce"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        {children}
        <span data-numeric className="text-[11px] text-muted-foreground">
          {count}
        </span>
      </Link>
    </li>
  )
}

function CatalogCard({ product }: { product: Product }) {
  const resolved = resolveImage(product.image, `${product.brand} ${product.name}`)

  return (
    <Link
      href={`/products/${product.slug}`}
      className="bezel group/card flex h-full flex-col transition-[transform,box-shadow] duration-500 ease-spatial hover:-translate-y-[3px] hover:shadow-raised"
    >
      <div className="bezel-core relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={resolved.src}
          alt={resolved.alt || `${product.brand} ${product.name}`}
          fill
          sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
          placeholder={resolved.placeholder}
          blurDataURL={resolved.blurDataURL}
          className={cn(
            "transition-transform duration-[900ms] ease-spatial group-hover/card:scale-[1.05]",
            product.image.startsWith("/product-2.jpg")
              ? "object-contain p-2"
              : "object-cover"
          )}
        />
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-4 pb-3.5">
        <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted-foreground uppercase">
          {product.brand} · {product.model}
        </p>
        <h3 className="mt-2 font-display text-[16px] leading-snug font-bold tracking-[-0.02em]">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-snug text-muted-foreground">
          {product.summary}
        </p>

        <div className="rule-fade mt-4" />

        <div className="mt-3 flex items-center justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-[11.5px] font-medium",
              product.availability === "in-stock" ? "text-spruce" : "text-muted-foreground"
            )}
          >
            {product.availability === "in-stock" ? (
              <span aria-hidden className="size-1.5 rounded-full bg-spruce" />
            ) : null}
            {availabilityLabel[product.availability]}
          </span>
          <span data-numeric className="text-[11px] text-muted-foreground">
            {product.leadTimeDays} day lead
          </span>
        </div>
      </div>
    </Link>
  )
}

/**
 * Empty state. Composed rather than a bare "no results" line, and it says how
 * to get out of the dead end.
 */
function EmptyState() {
  return (
    <div className="mt-5 flex flex-col items-start gap-5 rounded-lg bg-muted/50 p-8 ring-1 ring-border md:p-12">
      <h2 className="max-w-[26ch] font-display text-[1.4rem] leading-tight font-extrabold tracking-[-0.02em]">
        Nothing in the catalogue matches that yet
      </h2>
      <p className="max-w-[48ch] text-[15px] leading-relaxed text-muted-foreground">
        The published catalogue is a fraction of what we can source. Tell us the department
        and the workload and we will quote against it directly.
      </p>
      <div className="flex flex-wrap gap-3">
        <Cta href="/#quote" size="md">
          Request a quote
        </Cta>
        <Cta href="/products" tone="outline" size="md">
          All equipment
        </Cta>
      </div>
    </div>
  )
}
