import * as React from "react";
import {
  AreaChart as RechartsArea,
  Area,
  BarChart as RechartsBar,
  Bar,
  LineChart as RechartsLine,
  Line,
  PieChart as RechartsPie,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { Payload } from "recharts/types/component/DefaultTooltipContent";
import { cn } from "@/lib/utils";

const accentColors = [
  "var(--color-accent)",
  "var(--color-accent-secondary)",
  "#a78bfa",
  "#34d399",
  "#f472b6",
  "#fbbf24",
];

interface BaseChartProps {
  data: Record<string, unknown>[];
  categories: string[];
  index: string;
  className?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  colors?: string[];
  stacked?: boolean;
  layout?: "horizontal" | "vertical";
}

function valueFormatter(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

function ChartTooltipContent({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Payload<number, string>[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border-control bg-card px-3 py-2 shadow-md text-xs">
      <p className="mb-1 font-medium text-foreground">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color }} className="text-muted-foreground">
          {entry.name}: <span className="font-medium text-foreground">{valueFormatter(entry.value as number)}</span>
        </p>
      ))}
    </div>
  );
}

function AreaChart({
  data,
  categories,
  index,
  className,
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  colors,
  stacked = false,
}: BaseChartProps) {
  const palette = colors ?? accentColors;
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsArea data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border)"
              vertical={false}
            />
          )}
          <XAxis
            dataKey={index}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dy={8}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dx={-4}
            tickFormatter={valueFormatter}
          />
          {showTooltip && <Tooltip content={<ChartTooltipContent />} />}
          {showLegend && <Legend />}
          {categories.map((cat, i) => (
            <Area
              key={cat}
              type="monotone"
              dataKey={cat}
              stackId={stacked ? "1" : undefined}
              stroke={palette[i % palette.length]}
              fill={palette[i % palette.length]}
              fillOpacity={0.1}
              strokeWidth={1.5}
            />
          ))}
        </RechartsArea>
      </ResponsiveContainer>
    </div>
  );
}

function BarChart({
  data,
  categories,
  index,
  className,
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  colors,
  stacked = false,
  layout = "horizontal",
}: BaseChartProps) {
  const palette = colors ?? accentColors;
  const isHorizontal = layout === "horizontal";
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBar
          data={data}
          layout={layout}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border)"
              vertical={isHorizontal}
              horizontal={!isHorizontal}
            />
          )}
          <XAxis
            dataKey={isHorizontal ? undefined : index}
            type={isHorizontal ? "number" : "category"}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dy={isHorizontal ? 0 : 8}
            tickFormatter={isHorizontal ? valueFormatter : undefined}
          />
          <YAxis
            dataKey={isHorizontal ? index : undefined}
            type={isHorizontal ? "category" : "number"}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dx={isHorizontal ? 0 : -4}
            tickFormatter={isHorizontal ? undefined : valueFormatter}
          />
          {showTooltip && <Tooltip content={<ChartTooltipContent />} />}
          {showLegend && <Legend />}
          {categories.map((cat, i) => (
            <Bar
              key={cat}
              dataKey={cat}
              stackId={stacked ? "1" : undefined}
              fill={palette[i % palette.length]}
              radius={[2, 2, 0, 0]}
              maxBarSize={40}
            />
          ))}
        </RechartsBar>
      </ResponsiveContainer>
    </div>
  );
}

function LineChart({
  data,
  categories,
  index,
  className,
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  colors,
}: BaseChartProps) {
  const palette = colors ?? accentColors;
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLine data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border)"
              vertical={false}
            />
          )}
          <XAxis
            dataKey={index}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dy={8}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-foreground-muted)", fontSize: 12 }}
            dx={-4}
            tickFormatter={valueFormatter}
          />
          {showTooltip && <Tooltip content={<ChartTooltipContent />} />}
          {showLegend && <Legend />}
          {categories.map((cat, i) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={palette[i % palette.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  );
}

interface PieChartProps {
  data: { name: string; value: number }[];
  className?: string;
  height?: number;
  showTooltip?: boolean;
  showLegend?: boolean;
  colors?: string[];
  innerRadius?: number;
  outerRadius?: number;
}

function PieChart({
  data,
  className,
  height = 300,
  showTooltip = true,
  showLegend = false,
  colors,
  innerRadius = 0,
  outerRadius = 100,
}: PieChartProps) {
  const palette = colors ?? accentColors;
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPie>
          {showTooltip && <Tooltip content={<ChartTooltipContent />} />}
          {showLegend && <Legend />}
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            nameKey="name"
          >
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={palette[i % palette.length]}
                stroke="transparent"
              />
            ))}
          </Pie>
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
}

export { AreaChart, BarChart, LineChart, PieChart };
