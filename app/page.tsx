import { About } from "@/components/landing/about"
import { Capabilities } from "@/components/landing/capabilities"
import { CatalogBento } from "@/components/landing/catalog-bento"
import { Commodities } from "@/components/landing/commodities"
import { Divisions } from "@/components/landing/divisions"
import { FeaturedRail } from "@/components/landing/featured-rail"
import { Hero } from "@/components/landing/hero"
import { PartnerRoster } from "@/components/landing/partner-roster"
import { ProcessSequence } from "@/components/landing/process-sequence"
import { QuoteForm } from "@/components/landing/quote-form"
import { References } from "@/components/landing/references"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PartnerRoster />
        <Divisions />
        <CatalogBento />
        <FeaturedRail />
        <Commodities />
        <Capabilities />
        <ProcessSequence />
        <References />
        <About />
        <QuoteForm />
      </main>
      <SiteFooter />
    </>
  )
}
