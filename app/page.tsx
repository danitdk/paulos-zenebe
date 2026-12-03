import { CatalogBento } from "@/components/landing/catalog-bento"
import { Commodities } from "@/components/landing/commodities"
import { FeaturedRail } from "@/components/landing/featured-rail"
import { Hero } from "@/components/landing/hero"
import { Loop } from "@/components/landing/loop"
import { PartnerRoster } from "@/components/landing/partner-roster"
import { Position } from "@/components/landing/position"
import { ProcessSequence } from "@/components/landing/process-sequence"
import { QuoteForm } from "@/components/landing/quote-form"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

/**
 * Landing page.
 *
 * Aligned strictly with the official Pole Import and Export Company Profile:
 * Hero, two-way trade Loop, 7 medical categories Bento, full medical equipment
 * showcase, Coffee & Oilseeds export division, operational stages & teams,
 * Company Profile (History, Vision, Mission, Philosophy, Markets & Customers),
 * Contact/Enquiry section, and partner manufacturers trust bar.
 */
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Loop />
        <CatalogBento />
        <FeaturedRail />
        <Commodities />
        <ProcessSequence />
        <Position />
        <QuoteForm />
        <PartnerRoster />
      </main>
      <SiteFooter />
    </>
  )
}
