import { CatalogBento } from "@/components/landing/catalog-bento"
import { Commodities } from "@/components/landing/commodities"
import { FeaturedRail } from "@/components/landing/featured-rail"
import { Hero } from "@/components/landing/hero"
import { Loop } from "@/components/landing/loop"
import { PartnerRoster } from "@/components/landing/partner-roster"
import { Position } from "@/components/landing/position"
import { ProcessSequence } from "@/components/landing/process-sequence"
import { QuoteForm } from "@/components/landing/quote-form"
import { References } from "@/components/landing/references"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"

/**
 * Landing page.
 *
 * Ten blocks, and no two of them make the same point. The previous sequence ran
 * eleven and said several things twice: a pair of import / export panels that
 * pre-listed every equipment category and every crop family before the
 * catalogue grid and the commodity tabs listed them again, and a service
 * section whose six promises overlapped four of the five order stages below it.
 *
 * What replaced the panels is the loop: the export desk earns the hard currency
 * the import desk runs on, which is the one claim on this page a competitor
 * cannot copy. The service promises that survived deduplication now hang off
 * the end of the order sequence, where the question they answer is being asked.
 *
 * Ground alternates paper, muted and ink so the eye gets a break between long
 * sections. Ink is a deeper step of the same olive palette, not a theme flip;
 * the page is one theme from the header to the footer.
 */
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PartnerRoster />
        <Loop />
        <CatalogBento />
        <FeaturedRail />
        <Commodities />
        <ProcessSequence />
        <References />
        <Position />
        <QuoteForm />
      </main>
      <SiteFooter />
    </>
  )
}
