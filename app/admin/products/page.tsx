import type { Metadata } from "next"
import Link from "next/link"
import { PlusSignIcon } from "@hugeicons/core-free-icons"

import { AdminHeader } from "@/components/admin/admin-shell"
import { DemoDataNotice } from "@/components/admin/bits"
import { ProductsTable } from "@/components/admin/products-table"
import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/data/catalog"

export const metadata: Metadata = { title: "Equipment" }

export default function AdminProductsPage() {
  return (
    <>
      <AdminHeader
        title="Equipment"
        description="Every line published to the catalogue. Featured lines also appear on the landing page rail."
      >
        <Button variant="outline" size="sm" render={<Link href="/products" />}>
          View catalogue
        </Button>
        <Button variant="spruce" size="sm" render={<Link href="/admin/products/new" />}>
          <Icon icon={PlusSignIcon} size={15} />
          New line
        </Button>
      </AdminHeader>
      <DemoDataNotice />
      <ProductsTable products={products} />
    </>
  )
}
