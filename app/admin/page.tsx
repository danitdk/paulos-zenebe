import type { Metadata } from "next"
import Link from "next/link"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice, KpiTile, StatusBadge } from "@/components/admin/bits"
import {
  CategoryMix,
  EnquiriesTrend,
  PipelineStages,
  ShipmentVolumes,
} from "@/components/admin/charts"
import { Button } from "@/components/ui/button"
import { activity, formatDateTime, formatEtb, kpis, quotes } from "@/lib/data/admin"

export const metadata: Metadata = { title: "Dashboard" }

/**
 * Dashboard.
 *
 * Four figures, four charts, and the two lists a working day starts from. The
 * figures are computed from the same fixtures the charts read, so a tile can
 * never contradict the chart beside it.
 */
export default function AdminDashboard() {
  const newest = quotes.slice(0, 5)

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Enquiry flow, pipeline and shipment volumes for the current year."
      >
        <Button variant="outline" size="sm" render={<Link href="/admin/reports" />}>
          Reports
        </Button>
        <Button variant="spruce" size="sm" render={<Link href="/admin/quotes" />}>
          Open enquiries
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Only the enquiry count carries a change figure, because it is the
            only measure with a series behind it. The rest would need an invented
            comparison, so they go without one. */}
        <KpiTile
          label="Enquiries in August"
          value={String(kpis.lastCompleteMonth)}
          delta={kpis.monthOnMonthPercent ?? undefined}
          deltaLabel="vs July"
        />
        <KpiTile label="Open enquiries" value={String(kpis.openEnquiries)} unit="of 10 tracked" />
        <KpiTile label="Out for quote" value={formatEtb(kpis.quotedValueEtb)} />
        <KpiTile label="Won this year" value={formatEtb(kpis.wonValueEtb)} />
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-2">
        <EnquiriesTrend />
        <PipelineStages />
        <CategoryMix />
        <ShipmentVolumes />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="rounded-lg bg-card ring-1 ring-border">
          <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5">
            <h2 className="font-display text-[15px] font-bold tracking-[-0.015em]">
              Latest enquiries
            </h2>
            <Link
              href="/admin/quotes"
              className="text-[12.5px] font-medium text-spruce link-underline"
            >
              All enquiries
            </Link>
          </div>

          <ul>
            {newest.map((quote) => (
              <li key={quote.id} className="border-b border-border/60 last:border-b-0">
                <Link
                  href={`/admin/quotes/${quote.id}`}
                  className="flex items-center gap-4 px-5 py-3 transition-colors duration-200 ease-out-expo hover:bg-muted/60"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium">
                      {quote.organisation}
                    </span>
                    <span className="mt-0.5 flex items-center gap-2 text-[11.5px] text-muted-foreground">
                      <span data-numeric>{quote.reference}</span>
                      <span aria-hidden>·</span>
                      <span>{quote.city}</span>
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-[11.5px] text-muted-foreground sm:block">
                    {formatDateTime(quote.receivedAt)}
                  </span>
                  <StatusBadge status={quote.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg bg-card ring-1 ring-border">
          <div className="border-b border-border px-5 py-3.5">
            <h2 className="font-display text-[15px] font-bold tracking-[-0.015em]">
              Recent activity
            </h2>
          </div>
          <ul className="flex flex-col gap-3.5 px-5 py-4">
            {activity.map((entry) => (
              <li key={entry.id} className="text-[13px] leading-snug">
                <span className="font-medium">{entry.actor}</span>{" "}
                <span className="text-muted-foreground">{entry.action}</span>{" "}
                <span className="font-medium">{entry.target}</span>
                <span className="mt-0.5 block text-[11.5px] text-muted-foreground">
                  {formatDateTime(entry.at)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
