"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import { Card, CardHeader, CardTitle, CardContent } from "../cards/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart";
import type { ChartConfig } from "./chart";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LabelList,
} from "recharts";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "../selects/select";
import { Skeleton } from "../skeletons/skeleton";

export interface HorizontalBarDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface LimitOption {
  value: number;
  label: string;
}

export interface HorizontalBarChartProps {
  data?: HorizontalBarDataPoint[];
  isLoading?: boolean;
  isError?: boolean;
  dataKey?: string;
  nameKey?: string;
  className?: string;
  title?: string;
  showLimitSelector?: boolean;
  limitOptions?: LimitOption[];
  currentLimit?: number;
  onLimitChange?: (limit: number) => void;
  height?: number;
  emptyMessage?: string;
  errorMessage?: string;
  valueFormatter?: (value: number) => string;
  barSize?: number;
  showLabels?: boolean;
  nameFormatter?: (name: string) => string;
  /** If provided, labels longer than this will be truncated (auto-detected when undefined) */
  truncateThreshold?: number;
}

const defaultLimitOptions: LimitOption[] = [
  { value: 3, label: "3" },
  { value: 5, label: "5" },
  { value: 10, label: "10" },
];

const defaultValueFormatter = (value: number) => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)} Mil`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)} K`;
  return String(value);
};

export function HorizontalBarChart({
  data,
  isLoading = false,
  dataKey = "value",
  nameKey = "name",
  className,
  title = "Horizontal Bar Chart",
  showLimitSelector = false,
  limitOptions = defaultLimitOptions,
  currentLimit,
  onLimitChange,
  height = 224, // h-56 = 224px
  emptyMessage = "No data",
  errorMessage = "Failed to load data",
  valueFormatter = defaultValueFormatter,
  barSize = 32,
  showLabels = true,
  nameFormatter,
  truncateThreshold,
}: HorizontalBarChartProps) {
  const chartConfig: ChartConfig = React.useMemo(
    () => ({
      [dataKey]: { label: "Value" },
    }),
    [dataKey]
  );

  // Apply limit and add colors to data
  const chartData = React.useMemo(() => {
    if (!data) return [];
    const limitedData = currentLimit ? data.slice(0, currentLimit) : data;
    return limitedData.map((item, index) => ({
      ...item,
      label: showLabels ? valueFormatter(item[dataKey] as number) : undefined,
      fill: `var(--chart-${(index % 5) + 1})`,
    }));
  }, [data, currentLimit, dataKey, valueFormatter, showLabels]);

  const hasData = chartData && chartData.length > 0;

  return (
    <Card
      className={cn(
        "flex flex-col from-primary/5 to-card bg-gradient-to-t p-3 gap-3",
        className
      )}
    >
      <CardHeader className="p-0 gap-0">
        <div className="flex items-center justify-between w-full">
          <CardTitle>{title}</CardTitle>
          {showLimitSelector && (
            <div className="flex items-center gap-2">
              <Select
                value={String(currentLimit)}
                onValueChange={(v) => onLimitChange?.(Number(v))}
              >
                <SelectTrigger size="sm">
                  <SelectValue placeholder="Limit" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {limitOptions.map((option) => (
                    <SelectItem key={option.value} value={String(option.value)}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 px-0">
        {isLoading ? (
          <div className="w-full rounded">
            <div className="mx-auto" style={{ maxHeight: height }}>
              <div className="w-full">
                <div style={{ height }}>
                  <Skeleton className="w-full h-full rounded" />
                </div>
              </div>
            </div>
          </div>
        ) : !hasData ? (
          <div
            className="w-full grid place-items-center text-sm text-muted-foreground"
            style={{ height }}
          >
            {emptyMessage}
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="w-full"
            style={{ height }}
          >
            <ResponsiveContainer>
              <BarChart
                accessibilityLayer
                layout="vertical"
                data={chartData}
                margin={{ top: 0, right: 48, bottom: 0, left: 0 }}
                barSize={barSize}
              >
                <CartesianGrid horizontal={false} />
                <YAxis
                  dataKey={nameKey}
                  type="category"
                  tickLine={false}
                  tickMargin={8}
                  axisLine={false}
                  // Use a custom tick to allow truncation + native tooltip (title) without breaking existing small labels
                  tick={({ x, y, payload }: any) => {
                    const raw = String(payload.value ?? "");
                    const threshold =
                      typeof truncateThreshold === "number"
                        ? truncateThreshold
                        : 24; // default threshold

                    const shouldTruncate =
                      data &&
                      data.some((d) => String(d[nameKey]).length > threshold);

                    const format = nameFormatter
                      ? nameFormatter
                      : (s: string) =>
                          shouldTruncate && s.length > threshold
                            ? s.slice(0, threshold - 1) + "…"
                            : s;

                    return (
                      <text
                        x={x - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-foreground"
                      >
                        <title>{raw}</title>
                        {format(raw)}
                      </text>
                    );
                  }}
                />
                <XAxis dataKey={dataKey} type="number" hide />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Bar dataKey={dataKey} layout="vertical" radius={4}>
                  {showLabels && (
                    <LabelList
                      dataKey="label"
                      position="right"
                      offset={8}
                      className="fill-foreground"
                      fontSize={12}
                    />
                  )}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
