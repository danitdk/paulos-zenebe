"use client"

import * as React from "react"
import { GridTableIcon, ChartLineData01Icon } from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { cn } from "@/lib/utils"

/**
 * Frame every chart sits in.
 *
 * It owns three things the charts themselves should not each reinvent:
 *
 *  - the title and subtitle, which for a single-series chart are what name the
 *    measure, so no one-swatch legend box is needed;
 *  - the legend, present whenever there are two or more series, because
 *    identity must never depend on colour matching alone;
 *  - a table view, so every value is reachable as text. That is also the relief
 *    channel that makes a sub-3:1 fill legal, and it is what a screen reader
 *    and a printout fall back to.
 */
export function ChartCard({
  title,
  subtitle,
  series,
  table,
  children,
  className,
}: {
  title: string
  subtitle?: string
  /** Two or more entries render a legend. One or none renders no legend box. */
  series?: { label: string; color: string }[]
  /** Rendered when the reader switches to the table view. */
  table: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const [view, setView] = React.useState<"chart" | "table">("chart")
  const showLegend = (series?.length ?? 0) >= 2

  return (
    <section
      className={cn(
        "flex flex-col rounded-lg bg-card p-5 ring-1 ring-border",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[15px] leading-tight font-bold tracking-[-0.015em]">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1 text-[12.5px] text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>

        <div
          role="group"
          aria-label={`${title} view`}
          className="flex shrink-0 rounded-md bg-muted p-0.5"
        >
          <ViewButton
            active={view === "chart"}
            onClick={() => setView("chart")}
            icon={ChartLineData01Icon}
            label="Chart"
          />
          <ViewButton
            active={view === "table"}
            onClick={() => setView("table")}
            icon={GridTableIcon}
            label="Table"
          />
        </div>
      </div>

      {showLegend ? (
        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {series?.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              {/* Identity rides the swatch. The label itself stays in a text
                  token, because a light hue is illegible as text. */}
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ background: item.color }}
              />
              <span className="text-[12px] text-muted-foreground">{item.label}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex-1">
        {view === "chart" ? (
          children
        ) : (
          <div className="overflow-x-auto">{table}</div>
        )}
      </div>
    </section>
  )
}

function ViewButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: Parameters<typeof Icon>[0]["icon"]
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[11.5px] font-medium",
        "transition-colors duration-300 ease-out-expo",
        active
          ? "bg-card text-foreground shadow-ambient"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Icon icon={icon} size={13} />
      {label}
    </button>
  )
}

/** Shared table shell, so every chart's table view looks the same. */
export function ChartTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: (string | number)[][]
}) {
  return (
    <table className="w-full text-[12.5px]">
      <thead>
        <tr className="border-b border-border text-left">
          {columns.map((column, index) => (
            <th
              key={column}
              scope="col"
              className={cn(
                "pb-2 font-medium text-muted-foreground",
                index > 0 && "text-right"
              )}
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={String(row[0])} className="border-b border-border/60 last:border-b-0">
            {row.map((cell, index) => (
              <td
                key={index}
                className={cn(
                  "py-2",
                  index > 0 && "text-right font-mono tabular-nums"
                )}
              >
                {typeof cell === "number" ? cell.toLocaleString("en-GB") : cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Tooltip body shared by every chart, so hover reads identically everywhere. */
export function ChartTooltip({
  heading,
  rows,
}: {
  heading: string
  rows: { label: string; value: string; color?: string }[]
}) {
  return (
    <div className="rounded-md bg-popover px-3 py-2 shadow-floating ring-1 ring-border">
      <p className="text-[11.5px] font-medium text-foreground">{heading}</p>
      <ul className="mt-1.5 flex flex-col gap-1">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2 text-[11.5px]">
            {row.color ? (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full"
                style={{ background: row.color }}
              />
            ) : null}
            <span className="text-muted-foreground">{row.label}</span>
            <span data-numeric className="ml-auto text-foreground">
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
