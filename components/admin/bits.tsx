import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  InboxIcon,
  MinusSignCircleIcon,
} from "@hugeicons/core-free-icons"

import { Icon } from "@/components/site/icon"
import { cn } from "@/lib/utils"
import type { QuoteStatus } from "@/lib/data/types"

/**
 * Small shared admin pieces: status badges, KPI tiles and empty states.
 *
 * Status colour is a reserved scale here. It is never reused for series
 * identity in a chart, and every badge ships an icon and a label so state is
 * never carried by colour alone.
 */

const statusStyles: Record<
  QuoteStatus,
  { label: string; className: string; icon: Parameters<typeof Icon>[0]["icon"] }
> = {
  new: {
    label: "New",
    className: "bg-[var(--info-surface)] text-[var(--info)]",
    icon: InboxIcon,
  },
  reviewing: {
    label: "Reviewing",
    className: "bg-[var(--warning-surface)] text-[var(--warning)]",
    icon: Clock01Icon,
  },
  quoted: {
    label: "Quoted",
    className: "bg-muted text-foreground",
    icon: AlertCircleIcon,
  },
  won: {
    label: "Won",
    className: "bg-[var(--success-surface)] text-[var(--success)]",
    icon: CheckmarkCircle02Icon,
  },
  lost: {
    label: "Lost",
    className: "bg-muted text-muted-foreground",
    icon: MinusSignCircleIcon,
  },
}

export function StatusBadge({ status }: { status: QuoteStatus }) {
  const style = statusStyles[status]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[11.5px] font-medium",
        style.className
      )}
    >
      <Icon icon={style.icon} size={13} />
      {style.label}
    </span>
  )
}

/**
 * KPI tile. Label in sentence case, value in the display face, optional signed
 * delta against a named period. No sparkline unless there is real series data
 * behind it, and no invented comparison.
 */
export function KpiTile({
  label,
  value,
  unit,
  delta,
  deltaLabel,
  goodDirection = "up",
}: {
  label: string
  value: string
  unit?: string
  /** Signed percentage. Omit when there is nothing real to compare against. */
  delta?: number
  deltaLabel?: string
  goodDirection?: "up" | "down"
}) {
  const positive = delta !== undefined && delta > 0
  const good =
    delta === undefined
      ? undefined
      : goodDirection === "up"
        ? positive
        : !positive

  return (
    <div className="rounded-lg bg-card p-4 ring-1 ring-border">
      <p className="text-[12.5px] text-muted-foreground">{label}</p>
      <p className="mt-2 flex items-baseline gap-1.5">
        <span
          data-numeric
          className="font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.035em]"
        >
          {value}
        </span>
        {unit ? <span className="text-[12.5px] text-muted-foreground">{unit}</span> : null}
      </p>
      {delta !== undefined ? (
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px]">
          <span
            data-numeric
            className={good ? "text-[var(--success)]" : "text-[var(--warning)]"}
          >
            {positive ? "+" : ""}
            {delta}%
          </span>
          {deltaLabel ? (
            <span className="text-muted-foreground">{deltaLabel}</span>
          ) : null}
        </p>
      ) : null}
    </div>
  )
}

/** Composed empty state. Says what is missing and how to fill it. */
export function EmptyState({
  title,
  body,
  children,
}: {
  title: string
  body: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <h3 className="font-display text-[16px] font-bold tracking-[-0.02em]">{title}</h3>
      <p className="max-w-[46ch] text-[13.5px] leading-relaxed text-muted-foreground">
        {body}
      </p>
      {children ? <div className="flex gap-2">{children}</div> : null}
    </div>
  )
}

/**
 * Banner marking the admin as running on fixture data. It stays until the CMS
 * is wired, so nobody mistakes a demo figure for a real one.
 */
export function DemoDataNotice() {
  return (
    <div className="mb-6 flex items-start gap-2.5 rounded-md bg-[var(--warning-surface)] p-3 text-[12.5px] text-[var(--warning)] ring-1 ring-[var(--warning)]/20">
      <Icon icon={AlertCircleIcon} size={16} className="mt-px" />
      <p>
        Interface preview. Every figure, enquiry and record on these screens is fixture
        data, not live business data.
      </p>
    </div>
  )
}
