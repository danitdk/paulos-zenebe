import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProductEditor } from "@/components/admin/product-editor"
import { getProduct, products } from "@/lib/data/catalog"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata(
  props: PageProps<"/admin/products/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const product = getProduct(slug)
  return { title: product ? `Edit ${product.name}` : "Edit line" }
}

export default async function EditProductPage(props: PageProps<"/admin/products/[slug]">) {
  const { slug } = await props.params
  const product = getProduct(slug)
  if (!product) notFound()

  return <ProductEditor product={product} />
}
