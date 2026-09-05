import type { Metadata } from "next"

import { ProductEditor } from "@/components/admin/product-editor"

export const metadata: Metadata = { title: "New equipment line" }

export default function NewProductPage() {
  return <ProductEditor />
}
