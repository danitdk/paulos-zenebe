import type { Metadata } from "next"
import Link from "next/link"

import { Cta } from "@/components/site/cta"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { CatalogGrid } from "@/components/products/product-detail-modal"
import { categories, products } from "@/lib/data/catalog"
import { cn } from "@/lib/utils"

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
              <CatalogGrid products={visible} />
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
