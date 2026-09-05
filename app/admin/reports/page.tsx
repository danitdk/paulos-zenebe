import type { Metadata } from "next"
import { Download04Icon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice, KpiTile } from "@/components/admin/bits"
import { ChartTable } from "@/components/admin/chart-card"
import {
  CategoryMix,
  EnquiriesTrend,
  PipelineStages,
  ShipmentVolumes,
} from "@/components/admin/charts"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import {
  enquiriesByMonth,
  formatEtb,
  kpis,
  quotes,
  shipmentsBySeason,
} from "@/lib/data/admin"

export const metadata: Metadata = { title: "Reports" }

/**
 * Reports.
 *
 * The same four charts as the dashboard, plus the underlying figures as tables.
 * Two separate measures are never forced onto one pair of axes: enquiry counts
 * and shipment tonnage are different scales, so they stay in different charts.
 */
export default function AdminReportsPage() {
  const won = quotes.filter((quote) => quote.status === "won")
  const conversion = Math.round((won.length / quotes.length) * 100)

  return (
    <>
      <AdminHeader
        title="Reports"
        description="Enquiry flow, pipeline and commodity volumes, with the figures behind each chart."
      >
        <Button variant="outline" size="sm">
          <Icon icon={Download04Icon} size={15} />
          Export CSV
        </Button>
      </AdminHeader>

      <DemoDataNotice />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiTile label="Enquiries this year" value={String(kpis.enquiriesThisYear)} />
        <KpiTile label="Won" value={String(won.length)} unit="enquiries" />
        <KpiTile label="Conversion" value={`${conversion}%`} unit="of all enquiries" />
        <KpiTile label="Won value" value={formatEtb(kpis.wonValueEtb)} />
      </div>

      <div className="mt-3 grid gap-3 xl:grid-cols-2">
        <EnquiriesTrend />
        <PipelineStages />
        <CategoryMix />
        <ShipmentVolumes />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <section className="rounded-lg bg-card p-5 ring-1 ring-border">
          <h2 className="mb-4 font-display text-[15px] font-bold tracking-[-0.015em]">
            Enquiries by month
          </h2>
          <ChartTable
            columns={["Month", "Enquiries"]}
            rows={enquiriesByMonth.map((row) => [row.label, row.enquiries])}
          />
        </section>

        <section className="rounded-lg bg-card p-5 ring-1 ring-border">
          <h2 className="mb-4 font-display text-[15px] font-bold tracking-[-0.015em]">
            Commodity tonnage by season
          </h2>
          <ChartTable
            columns={["Season", "Oilseeds", "Pulses", "Spices"]}
            rows={shipmentsBySeason.map((row) => [
              row.season,
              row.Oilseeds,
              row.Pulses,
              row.Spices,
            ])}
          />
        </section>
      </div>
    </>
  )
}
