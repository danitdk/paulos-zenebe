"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { EmptyState, StatusBadge } from "@/components/admin/bits"
import { DataTable, type AdminColumn } from "@/components/admin/data-table"
import { Button } from "@/components/ui/button"
import { formatDate, formatEtb, quoteStatuses } from "@/lib/data/admin"
import { cn } from "@/lib/utils"
import type { QuoteRequest, QuoteStatus } from "@/lib/data/types"

/**
 * Enquiry inbox.
 *
 * Status is a set of filter chips above the table rather than a dropdown: with
 * five states and counts on each, the chips double as the shape of the pipeline
 * and cost one click instead of two.
 */
export function QuotesTable({ quotes }: { quotes: QuoteRequest[] }) {
  const router = useRouter()
  const [status, setStatus] = React.useState<QuoteStatus | "all">("all")

  const rows = React.useMemo(
    () => (status === "all" ? quotes : quotes.filter((quote) => quote.status === status)),
    [quotes, status]
  )

  const columns = React.useMemo<AdminColumn<QuoteRequest>[]>(
    () => [
      {
        id: "organisation",
        header: "Organisation",
        accessorFn: (row) => `${row.organisation} ${row.reference} ${row.contactName}`,
        cell: ({ row }) => (
          <div className="min-w-0">
            <p className="truncate font-medium">{row.original.organisation}</p>
            <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">
              {row.original.contactName}, {row.original.city}
            </p>
          </div>
        ),
      },
      {
        id: "reference",
        header: "Reference",
        accessorKey: "reference",
        cell: ({ row }) => (
          <span data-numeric className="text-[12px] text-muted-foreground">
            {row.original.reference}
          </span>
        ),
      },
      {
        id: "lines",
        header: "Lines",
        accessorFn: (row) => row.lines.length,
        cell: ({ row }) => (
          <div className="min-w-0 max-w-[16rem]">
            <p className="truncate text-[12.5px]">{row.original.lines[0]?.productName}</p>
            {row.original.lines.length > 1 ? (
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                and{" "}
                <span data-numeric>{row.original.lines.length - 1}</span> more
              </p>
            ) : null}
          </div>
        ),
      },
      {
        id: "value",
        header: "Value",
        accessorFn: (row) => row.valueEtb ?? 0,
        cell: ({ row }) =>
          row.original.valueEtb === null ? (
            <span className="text-[12px] text-muted-foreground">Not quoted</span>
          ) : (
            <span data-numeric className="text-[12.5px]">
              {formatEtb(row.original.valueEtb)}
            </span>
          ),
      },
      {
        id: "received",
        header: "Received",
        accessorFn: (row) => row.receivedAt,
        cell: ({ row }) => (
          <span className="text-[12px] text-muted-foreground">
            {formatDate(row.original.receivedAt)}
          </span>
        ),
      },
      {
        id: "assignee",
        header: "Owner",
        accessorFn: (row) => row.assignee ?? "",
        cell: ({ row }) =>
          row.original.assignee ? (
            <span className="text-[12.5px]">{row.original.assignee}</span>
          ) : (
            <span className="text-[12px] text-[var(--warning)]">Unassigned</span>
          ),
      },
      {
        id: "status",
        header: "Status",
        accessorKey: "status",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
    ],
    []
  )

  return (
    <DataTable
      columns={columns}
      data={rows}
      searchPlaceholder="Filter by organisation, contact or reference"
      onRowClick={(quote) => router.push(`/admin/quotes/${quote.id}`)}
      toolbar={
        <div className="flex flex-wrap gap-1.5">
          <Chip
            active={status === "all"}
            onClick={() => setStatus("all")}
            count={quotes.length}
          >
            All
          </Chip>
          {quoteStatuses.map((option) => (
            <Chip
              key={option.value}
              active={status === option.value}
              onClick={() => setStatus(option.value)}
              count={quotes.filter((quote) => quote.status === option.value).length}
            >
              {option.label}
            </Chip>
          ))}
        </div>
      }
      emptyState={
        <EmptyState
          title="No enquiries in this state"
          body="Nothing is sitting at this stage right now. Clear the filter to see the whole inbox."
        >
          <Button variant="outline" size="sm" onClick={() => setStatus("all")}>
            Show all enquiries
          </Button>
        </EmptyState>
      }
    />
  )
}

function Chip({
  active,
  onClick,
  count,
  children,
}: {
  active: boolean
  onClick: () => void
  count: number
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium",
        "transition-colors duration-300 ease-out-expo",
        active
          ? "bg-[var(--spruce-surface)] text-spruce ring-1 ring-[var(--spruce-hairline)]"
          : "text-muted-foreground ring-1 ring-border hover:bg-muted hover:text-foreground"
      )}
    >
      {children}
      <span data-numeric className="text-[11px] text-muted-foreground">
        {count}
      </span>
    </button>
  )
}
