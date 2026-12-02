import * as React from "react"
import type { Metadata } from "next"

import { ProductsCatalogView } from "@/components/products/products-catalog-view"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

export const metadata: Metadata = {
  title: "Medical equipment catalogue",
  description:
    "Monitoring, laboratory, imaging, surgical, life support and hospital furniture, imported into Ethiopia and installed and serviced by our own engineers.",
}

/**
 * Catalogue index.
 *
 * Wraps `ProductsCatalogView` (which uses `useSearchParams()`) in a Suspense
 * boundary so static rendering and Next.js production builds succeed cleanly
 * while keeping URL `?category=` filtering instantaneous.
 */
export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <React.Suspense fallback={<CatalogFallback />}>
          <ProductsCatalogView />
        </React.Suspense>
      </main>
      <SiteFooter />
    </>
  )
}

function CatalogFallback() {
  return (
    <>
      <div className="border-b border-border bg-muted/40">
        <div className="frame py-12 md:py-16">
          <div className="h-4 w-36 rounded bg-muted animate-pulse" />
          <div className="mt-6 h-10 w-72 max-w-full rounded bg-muted animate-pulse" />
          <div className="mt-5 h-12 w-[36rem] max-w-full rounded bg-muted animate-pulse" />
        </div>
      </div>
      <div className="frame grid gap-10 py-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:py-16">
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-9 rounded-md bg-muted animate-pulse" />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-72 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      </div>
    </>
  )
}
