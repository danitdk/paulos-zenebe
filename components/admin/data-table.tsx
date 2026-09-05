"use client"

import * as React from "react"
import {
  columnFilteringFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  flexRender,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
  type ColumnDef,
  type RowData,
} from "@tanstack/react-table"
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  SortByDown01Icon,
  SortByUp01Icon,
} from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

/**
 * Generic admin table.
 *
 * TanStack Table v9 is opt-in by feature: the table only carries the code for
 * the behaviour declared here. Sorting, pagination and a global filter is
 * exactly what every list screen in this admin needs, so the feature set is
 * declared once at module scope and shared, rather than rebuilt per table.
 *
 * This component owns presentation only, so every list screen behaves the same.
 * Rows use a single bottom hairline rather than a boxed grid: at this density
 * the row separator is enough and a full grid competes with the data.
 *
 * Loading and empty states are first-class props, not afterthoughts. The
 * skeleton matches the real row shape so the layout does not jump.
 */
const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
    basic: sortFn_basic,
  },
  filterFns: { includesString: filterFn_includesString },
})

/**
 * Column shape callers build against, so they never repeat the feature type.
 * `RowData` is the library's own row constraint (an object or an array); it has
 * to be carried through here or the table rejects the column definitions.
 */
export type AdminColumn<TData extends RowData> = ColumnDef<typeof features, TData, unknown>

export function DataTable<TData extends RowData>({
  columns,
  data,
  searchPlaceholder = "Filter",
  searchable = true,
  emptyState,
  loading = false,
  pageSize = 10,
  toolbar,
  onRowClick,
}: {
  columns: AdminColumn<TData>[]
  data: TData[]
  searchPlaceholder?: string
  /** Set false to hide the filter box on a list that is short by nature. */
  searchable?: boolean
  emptyState?: React.ReactNode
  loading?: boolean
  pageSize?: number
  toolbar?: React.ReactNode
  onRowClick?: (row: TData) => void
}) {
  const table = useTable({
    features,
    columns,
    data,
    globalFilterFn: "includesString",
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })

  const rows = table.getRowModel().rows
  const headers = table.getHeaderGroups().flatMap((group) => group.headers)
  const pageCount = table.getPageCount()

  return (
    <div className="flex flex-col gap-4">
      {searchable || toolbar ? (
        <div className="flex flex-wrap items-center gap-3">
          {searchable ? (
            <Input
              value={table.state.globalFilter ?? ""}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-9 max-w-xs"
            />
          ) : null}
          {toolbar}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-lg bg-card ring-1 ring-border">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-border">
              {headers.map((header) => {
                const sortable = header.column.getCanSort()
                const direction = header.column.getIsSorted()

                return (
                  <th
                    key={header.id}
                    scope="col"
                    className="px-4 py-2.5 text-left text-[11.5px] font-medium tracking-[0.04em] text-muted-foreground uppercase"
                  >
                    {sortable ? (
                      <button
                        type="button"
                        onClick={() => header.column.toggleSorting()}
                        className="inline-flex items-center gap-1.5 rounded-sm transition-colors duration-300 ease-out-expo hover:text-foreground"
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {direction ? (
                          <Icon
                            icon={direction === "asc" ? SortByUp01Icon : SortByDown01Icon}
                            size={13}
                          />
                        ) : null}
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              // Skeleton shaped like the real rows, so nothing shifts on load.
              Array.from({ length: 5 }).map((_, rowIndex) => (
                <tr key={rowIndex} className="border-b border-border/60 last:border-b-0">
                  {headers.map((header) => (
                    <td key={header.id} className="px-4 py-3">
                      <span className="block h-3.5 w-full max-w-[10rem] animate-pulse rounded-sm bg-muted" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={headers.length} className="px-4 py-14">
                  {emptyState ?? (
                    <p className="text-center text-[13.5px] text-muted-foreground">
                      Nothing here yet.
                    </p>
                  )}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  className={cn(
                    "border-b border-border/60 last:border-b-0",
                    onRowClick &&
                      "cursor-pointer transition-colors duration-200 ease-out-expo hover:bg-muted/60"
                  )}
                >
                  {/* `getAllCells`, not `getVisibleCells`: column visibility is
                      a v9 feature this table does not opt into, so every column
                      defined is a column rendered. */}
                  {row.getAllCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 align-middle">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pageCount > 1 ? (
        <div className="flex items-center justify-between gap-4">
          <p className="text-[12.5px] text-muted-foreground">
            Page{" "}
            <span data-numeric className="text-foreground">
              {table.state.pagination.pageIndex + 1}
            </span>{" "}
            of{" "}
            <span data-numeric className="text-foreground">
              {pageCount}
            </span>
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <Icon icon={ArrowLeft01Icon} size={15} />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
              <Icon icon={ArrowRight01Icon} size={15} />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
