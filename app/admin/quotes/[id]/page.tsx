import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft01Icon,
  Building02Icon,
  Call02Icon,
  Location01Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons"

import { StatusBadge } from "@/components/admin/bits"
import { QuoteWorkflow } from "@/components/admin/quote-workflow"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { formatDateTime, formatEtb, getQuote, quotes } from "@/lib/data/admin"

export function generateStaticParams() {
  return quotes.map((quote) => ({ id: quote.id }))
}

export async function generateMetadata(
  props: PageProps<"/admin/quotes/[id]">
): Promise<Metadata> {
  const { id } = await props.params
  const quote = getQuote(id)
  return { title: quote ? `${quote.reference}, ${quote.organisation}` : "Enquiry" }
}

/**
 * Enquiry detail.
 *
 * Two columns: the enquiry as it arrived on the left, and the actions a sales
 * person takes on it on the right. The requested lines are a real table because
 * quantities get compared and copied into a quote.
 */
export default async function QuoteDetailPage(props: PageProps<"/admin/quotes/[id]">) {
  const { id } = await props.params
  const quote = getQuote(id)
  if (!quote) notFound()

  return (
    <>
      <Link
        href="/admin/quotes"
        className="mb-5 inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground transition-colors duration-300 ease-out-expo hover:text-foreground"
      >
        <Icon icon={ArrowLeft01Icon} size={15} />
        All enquiries
      </Link>

      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[1.6rem] leading-tight font-extrabold tracking-[-0.025em]">
              {quote.organisation}
            </h1>
            <StatusBadge status={quote.status} />
          </div>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-muted-foreground">
            <span data-numeric>{quote.reference}</span>
            <span aria-hidden>·</span>
            <span>Received {formatDateTime(quote.receivedAt)}</span>
            <span aria-hidden>·</span>
            <span className="capitalize">
              {quote.division === "medical" ? "Medical equipment" : "Commodity export"}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" render={<a href={`mailto:${quote.email}`} />}>
            <Icon icon={Mail01Icon} size={15} />
            Reply by email
          </Button>
          <Button variant="spruce" size="sm">
            Prepare quote
          </Button>
        </div>
      </header>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <section className="rounded-lg bg-card ring-1 ring-border">
            <h2 className="border-b border-border px-5 py-3.5 font-display text-[14px] font-bold tracking-[-0.015em]">
              What they asked for
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-border">
                    <th
                      scope="col"
                      className="px-5 py-2.5 text-left text-[11.5px] font-medium tracking-[0.04em] text-muted-foreground uppercase"
                    >
                      Line
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-2.5 text-right text-[11.5px] font-medium tracking-[0.04em] text-muted-foreground uppercase"
                    >
                      Quantity
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {quote.lines.map((line) => (
                    <tr
                      key={line.productSlug}
                      className="border-b border-border/60 last:border-b-0"
                    >
                      <td className="px-5 py-3">
                        {quote.division === "medical" ? (
                          <Link
                            href={`/admin/products/${line.productSlug}`}
                            className="font-medium text-spruce link-underline"
                          >
                            {line.productName}
                          </Link>
                        ) : (
                          <span className="font-medium">{line.productName}</span>
                        )}
                      </td>
                      <td data-numeric className="px-5 py-3 text-right">
                        {line.quantity}
                        {quote.division === "agri" ? " MT" : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-lg bg-card p-5 ring-1 ring-border">
            <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">
              Their message
            </h2>
            <blockquote className="mt-3 border-l-2 border-[var(--spruce-hairline)] pl-4 text-[14px] leading-relaxed text-muted-foreground">
              {quote.message}
            </blockquote>
          </section>

          <QuoteWorkflow quote={quote} />
        </div>

        <div className="flex flex-col gap-3">
          <section className="rounded-lg bg-card p-5 ring-1 ring-border">
            <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">
              Contact
            </h2>
            <dl className="mt-4 flex flex-col gap-3.5 text-[13px]">
              <Row icon={Building02Icon} label="Contact">
                {quote.contactName}
              </Row>
              <Row icon={Mail01Icon} label="Email">
                <a href={`mailto:${quote.email}`} className="link-underline break-all">
                  {quote.email}
                </a>
              </Row>
              <Row icon={Call02Icon} label="Phone">
                <a
                  href={`tel:${quote.phone.replace(/\s/g, "")}`}
                  data-numeric
                  className="link-underline"
                >
                  {quote.phone}
                </a>
              </Row>
              <Row icon={Location01Icon} label="City">
                {quote.city}
              </Row>
            </dl>
          </section>

          <section className="rounded-lg bg-card p-5 ring-1 ring-border">
            <h2 className="font-display text-[14px] font-bold tracking-[-0.015em]">
              Commercial
            </h2>
            <dl className="mt-4 flex flex-col gap-3 text-[13px]">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Quoted value</dt>
                <dd data-numeric>
                  {quote.valueEtb === null ? (
                    <span className="text-muted-foreground">Not quoted</span>
                  ) : (
                    formatEtb(quote.valueEtb)
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Owner</dt>
                <dd>
                  {quote.assignee ?? (
                    <span className="text-[var(--warning)]">Unassigned</span>
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Lines</dt>
                <dd data-numeric>{quote.lines.length}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </>
  )
}

function Row({
  icon,
  label,
  children,
}: {
  icon: Parameters<typeof Icon>[0]["icon"]
  label: string
  children: React.ReactNode
}) {
  // The dt/dd pair sits directly inside one wrapper div, which is the only
  // grouping a `dl` accepts. The icon rides inside the term.
  return (
    <div className="min-w-0">
      <dt className="flex items-center gap-2 text-[11px] tracking-[0.04em] text-muted-foreground uppercase">
        <Icon icon={icon} size={15} />
        {label}
      </dt>
      <dd className="mt-1 pl-[23px]">{children}</dd>
    </div>
  )
}
