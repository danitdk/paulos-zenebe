"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { ChartCard, ChartTable, ChartTooltip } from "@/components/admin/chart-card"
import {
  enquiriesByCategory,
  enquiriesByMonth,
  pipeline,
  shipmentsBySeason,
} from "@/lib/data/admin"

/**
 * Dashboard charts.
 *
 * Shared specifications, applied identically to all four so the set reads as
 * one system:
 *
 *  - bars capped at 24px with a 4px rounded data-end and a square baseline;
 *  - 2px lines, 10 percent area washes, 1px solid recessive gridlines;
 *  - axis and label text in text tokens, never in a series colour;
 *  - a legend only where there are two or more series;
 *  - values labelled selectively, never on every mark;
 *  - a table view behind every chart, which is also the relief channel for the
 *    one fill that sits under 3:1.
 *
 * There is no dual-axis chart anywhere here. Two measures of different scale
 * get two charts.
 *
 * Series mount animation is off throughout. A chart drawing itself in says
 * nothing about the data, delays the first read, and replays every time the
 * card remounts. Hover is the interaction that earns its place here.
 */

const AXIS_TICK = {
  fill: "var(--muted-foreground)",
  fontSize: 11,
  fontFamily: "var(--font-mono)",
}

const GRID = "var(--grid)"

/* ---------------------------------------------------------- enquiries, time */

export function EnquiriesTrend() {
  return (
    <ChartCard
      title="Enquiries received"
      subtitle="Per month, last twelve months. September is part way through."
      table={
        <ChartTable
          columns={["Month", "Enquiries"]}
          rows={enquiriesByMonth.map((row) => [row.label, row.enquiries])}
        />
      }
    >
      <div className="h-[15rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={enquiriesByMonth} margin={{ top: 12, right: 16, bottom: 0, left: -18 }}>
            <defs>
              {/* A wash, not a saturated block. */}
              <linearGradient id="enquiryWash" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--series-1)" stopOpacity={0.18} />
                <stop offset="100%" stopColor="var(--series-1)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={GRID} strokeWidth={1} vertical={false} />
            <XAxis
              dataKey="month"
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={{ stroke: GRID }}
            />
            <YAxis tick={AXIS_TICK} tickLine={false} axisLine={false} width={44} />
            <Tooltip
              cursor={{ stroke: "var(--axis)", strokeWidth: 1 }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <ChartTooltip
                    heading={String(payload[0].payload.label)}
                    rows={[
                      {
                        label: "Enquiries",
                        value: String(payload[0].value),
                        color: "var(--series-1)",
                      },
                    ]}
                  />
                ) : null
              }
            />
            <Area
              type="monotone"
              dataKey="enquiries"
              stroke="var(--series-1)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="url(#enquiryWash)"
              isAnimationActive={false}
              /* One marker, on the current period, rather than a dot on every
                 point. It carries a 2px surface ring so it stays legible where
                 it crosses the line. */
              dot={false}
              activeDot={{
                r: 4.5,
                fill: "var(--series-1)",
                stroke: "var(--card)",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

/* ------------------------------------------------------------- pipeline */

const STAGE_FILLS = [
  "var(--stage-1)",
  "var(--stage-2)",
  "var(--stage-3)",
  "var(--stage-4)",
  "var(--stage-5)",
]

export function PipelineStages() {
  return (
    <ChartCard
      title="Quote pipeline"
      subtitle="Enquiries by stage this year. Stage order is meaningful, so the colour carries it."
      table={
        <ChartTable
          columns={["Stage", "Enquiries"]}
          rows={pipeline.map((row) => [row.stage, row.count])}
        />
      }
    >
      <div className="h-[15rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={pipeline}
            layout="vertical"
            margin={{ top: 4, right: 40, bottom: 0, left: 8 }}
          >
            <CartesianGrid stroke={GRID} strokeWidth={1} horizontal={false} />
            <XAxis type="number" tick={AXIS_TICK} tickLine={false} axisLine={false} />
            <YAxis
              type="category"
              dataKey="stage"
              tick={{ ...AXIS_TICK, fontFamily: "var(--font-sans)" }}
              tickLine={false}
              axisLine={false}
              width={78}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)" }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <ChartTooltip
                    heading={String(payload[0].payload.stage)}
                    rows={[
                      {
                        label: "Enquiries",
                        value: String(payload[0].value),
                        color: STAGE_FILLS[payload[0].payload.stageIndex],
                      },
                    ]}
                  />
                ) : null
              }
            />
            <Bar
              dataKey="count"
              maxBarSize={22}
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
            >
              {pipeline.map((row) => (
                <Cell key={row.stage} fill={STAGE_FILLS[row.stageIndex]} />
              ))}
              {/* Value at the bar tip. The axis carries the rest. */}
              <LabelList
                dataKey="count"
                position="right"
                offset={8}
                className="fill-muted-foreground"
                style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

/* ------------------------------------------------------------ category mix */

export function CategoryMix() {
  return (
    <ChartCard
      title="Enquiries by equipment category"
      subtitle="This year. Bar length carries the value, so every bar takes the same hue."
      table={
        <ChartTable
          columns={["Category", "Enquiries"]}
          rows={enquiriesByCategory.map((row) => [row.category, row.enquiries])}
        />
      }
    >
      <div className="h-[15rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={enquiriesByCategory}
            layout="vertical"
            margin={{ top: 4, right: 40, bottom: 0, left: 8 }}
          >
            <CartesianGrid stroke={GRID} strokeWidth={1} horizontal={false} />
            <XAxis type="number" tick={AXIS_TICK} tickLine={false} axisLine={false} />
            <YAxis
              type="category"
              dataKey="category"
              tick={{ ...AXIS_TICK, fontFamily: "var(--font-sans)" }}
              tickLine={false}
              axisLine={false}
              width={132}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)" }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <ChartTooltip
                    heading={String(payload[0].payload.category)}
                    rows={[
                      {
                        label: "Enquiries",
                        value: String(payload[0].value),
                        color: "var(--series-1)",
                      },
                    ]}
                  />
                ) : null
              }
            />
            <Bar
              dataKey="enquiries"
              fill="var(--series-1)"
              maxBarSize={20}
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
            >
              <LabelList
                dataKey="enquiries"
                position="right"
                offset={8}
                className="fill-muted-foreground"
                style={{ fontSize: 11, fontFamily: "var(--font-mono)" }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

/* ------------------------------------------------------- commodity volumes */

const FAMILIES = [
  { key: "Oilseeds", color: "var(--series-1)" },
  { key: "Pulses", color: "var(--series-2)" },
  { key: "Spices", color: "var(--series-3)" },
] as const

export function ShipmentVolumes() {
  return (
    <ChartCard
      title="Commodity tonnage shipped"
      subtitle="Metric tonnes by season and crop family."
      series={FAMILIES.map((family) => ({ label: family.key, color: family.color }))}
      table={
        <ChartTable
          columns={["Season", "Oilseeds", "Pulses", "Spices"]}
          rows={shipmentsBySeason.map((row) => [
            row.season,
            row.Oilseeds,
            row.Pulses,
            row.Spices,
          ])}
        />
      }
    >
      <div className="h-[15rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {/* Grouped, not stacked, with a 2px gap of surface between adjacent
              bars. Neighbours read apart because of the gap, not a stroke. */}
          <BarChart
            data={shipmentsBySeason}
            barGap={2}
            barCategoryGap="28%"
            margin={{ top: 12, right: 8, bottom: 0, left: -8 }}
          >
            <CartesianGrid stroke={GRID} strokeWidth={1} vertical={false} />
            <XAxis
              dataKey="season"
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={{ stroke: GRID }}
            />
            <YAxis
              tick={AXIS_TICK}
              tickLine={false}
              axisLine={false}
              width={48}
              tickFormatter={(value: number) => value.toLocaleString("en-GB")}
            />
            <Tooltip
              cursor={{ fill: "var(--muted)" }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTooltip
                    heading={`${label} season`}
                    rows={payload.map((entry) => ({
                      label: String(entry.name),
                      value: `${Number(entry.value).toLocaleString("en-GB")} MT`,
                      color: String(entry.color),
                    }))}
                  />
                ) : null
              }
            />
            {FAMILIES.map((family) => (
              <Bar
                key={family.key}
                dataKey={family.key}
                fill={family.color}
                maxBarSize={22}
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}
