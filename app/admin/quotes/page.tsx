import type { Metadata } from "next"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { QuotesTable } from "@/components/admin/quotes-table"
import { quotes } from "@/lib/data/admin"

export const metadata: Metadata = { title: "Enquiries" }

export default function QuotesPage() {
  return (
    <>
      <AdminHeader
        title="Enquiries"
        description="Everything that came in through the site, plus anything logged by phone. Click a row to open the enquiry."
      />
      <DemoDataNotice />
      <QuotesTable quotes={quotes} />
    </>
  )
}
