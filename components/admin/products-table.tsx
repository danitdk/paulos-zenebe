"use client"

import * as React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

import { EmptyState } from "@/components/admin/bits"
import { DataTable, type AdminColumn } from "@/components/admin/data-table"
import { Button } from "@/components/ui/button"
import { availabilityLabel, categories } from "@/lib/data/catalog"
import { resolveImage } from "@/lib/images"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data/types"

/**
 * Equipment catalogue table.
 *
 * The thumbnail is deliberately small and square: at this density it is a
 * recognition aid, not a preview, and a larger one would push the model number
 * and lead time off a laptop screen.
 */
export function ProductsTable({ products }: { products: Product[] }) {
  const router = useRouter()
  const [category, setCategory] = React.useState<string>("all")

  const rows = React.useMemo(
    () =>
      category === "all"
        ? products
        : products.filter((product) => product.category === category),
    [products, category]
  )

  const columns = React.useMemo<AdminColumn<Product>[]>(
    () => [
      {
        id: "name",
        header: "Line",
        accessorFn: (row) => `${row.name} ${row.brand} ${row.model}`,
        cell: ({ row }) => {
          const resolved = resolveImage(row.original.image, row.original.name)
          return (
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative size-9 shrink-0 overflow-clip rounded-sm ring-1 ring-border">
                <Image
                  src={resolved.src}
                  alt={row.original.name}
                  fill
                  sizes="36px"
                  placeholder={resolved.placeholder}
                  blurDataURL={resolved.blurDataURL}
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">{row.original.name}</span>
                <span className="mt-0.5 block truncate font-mono text-[11px] text-muted-foreground">
                  {row.original.brand} · {row.original.model}
                </span>
              </span>
            </div>
          )
        },
      },
      {
        id: "category",
        header: "Category",
        accessorKey: "category",
        cell: ({ row }) => (
          <span className="text-[12.5px] text-muted-foreground">
            {categories.find((item) => item.slug === row.original.category)?.name}
          </span>
        ),
      },
      {
        id: "availability",
        header: "Availability",
        accessorKey: "availability",
        cell: ({ row }) => (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-[12px]",
              row.original.availability === "in-stock"
                ? "text-spruce"
                : "text-muted-foreground"
            )}
          >
            {row.original.availability === "in-stock" ? (
              <span aria-hidden className="size-1.5 rounded-full bg-spruce" />
            ) : null}
            {availabilityLabel[row.original.availability]}
          </span>
        ),
      },
      {
        id: "lead",
        header: "Lead",
        accessorFn: (row) => row.leadTimeDays,
        cell: ({ row }) => (
          <span data-numeric className="text-[12.5px]">
            {row.original.leadTimeDays} d
          </span>
        ),
      },
      {
        id: "featured",
        header: "Featured",
        accessorFn: (row) => (row.featured ? 1 : 0),
        cell: ({ row }) =>
          row.original.featured ? (
            <span className="rounded-sm bg-[var(--spruce-surface)] px-2 py-1 text-[11px] font-medium text-spruce">
              On landing page
            </span>
          ) : (
            <span className="text-[12px] text-muted-foreground">Catalogue only</span>
          ),
      },
    ],
    []
  )

  return (
    <DataTable
      columns={columns}
      data={rows}
      searchPlaceholder="Filter by name, brand or model"
      onRowClick={(product) => router.push(`/admin/products/${product.slug}`)}
      pageSize={12}
      toolbar={
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Filter by category"
          className="h-9 rounded-md border border-border bg-input/25 px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      }
      emptyState={
        <EmptyState
          title="No lines in this category"
          body="Nothing is published under this category yet. Add a line, or clear the filter to see the whole catalogue."
        >
          <Button variant="outline" size="sm" onClick={() => setCategory("all")}>
            All categories
          </Button>
        </EmptyState>
      }
    />
  )
}
