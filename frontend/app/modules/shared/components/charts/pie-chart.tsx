"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import { Pie, PieChart as RechartsPieChart } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "../cards/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "./chart";
import type { ChartConfig } from "./chart";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "../selects/select";
import { Skeleton } from "../skeletons/skeleton";

export interface PieChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface LimitOption {
  value: number;
  label: string;
}

export interface PieChartProps {
  data?: PieChartDataPoint[];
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
  outerRadius?: number;
  innerRadius?: number;
  paddingAngle?: number;
  showLegend?: boolean;
  legendHeight?: number;
}

const defaultLimitOptions: LimitOption[] = [
  { value: 3, label: "3" },
  { value: 5, label: "5" },
  { value: 10, label: "10" },
];

export function PieChart({
  data,
  isLoading = false,
  dataKey = "value",
  nameKey = "name",
  className,
  title = "Pie Chart",
  showLimitSelector = false,
  limitOptions = defaultLimitOptions,
  currentLimit,
  onLimitChange,
  height = 224, // h-56 = 224px
  emptyMessage = "No data",
  outerRadius = 72,
  innerRadius = 42,
  paddingAngle = 2,
  showLegend = true,
  legendHeight = 80,
}: PieChartProps) {
  // Create dynamic chart config based on actual data
  const chartConfig: ChartConfig = React.useMemo(() => {
    const config: ChartConfig = {
      [dataKey]: { label: "Value" },
    };

    if (data) {
      const limitedData = currentLimit ? data.slice(0, currentLimit) : data;
      limitedData.forEach((item, index) => {
        if (item[nameKey]) {
          const rawName = String(item[nameKey]);
          // create a safe key suitable for CSS variable names
          const safeKey = rawName
            .toLowerCase()
            .replace(/[^a-z0-9_\-]+/g, "-")
            .replace(/^-+|-+$/g, "");

          config[safeKey] = {
            label: rawName,
            color: `var(--chart-${(index % 5) + 1})`,
          };
        }
      });
    }

    return config;
  }, [data, currentLimit, dataKey, nameKey]);

  // Apply limit and add colors to data
  const chartData = React.useMemo(() => {
    if (!data) return [];
    const limitedData = currentLimit ? data.slice(0, currentLimit) : data;
    return limitedData.map((item, index) => {
      const rawName = String(item[nameKey]);
      const safeKey = rawName
        .toLowerCase()
        .replace(/[^a-z0-9_\-]+/g, "-")
        .replace(/^-+|-+$/g, "");

      return {
        ...item,
        // use the safe css var which is set by ChartStyle from config
        fill: `var(--color-${safeKey})`,
        __chartKey: safeKey,
      };
    });
  }, [data, currentLimit, nameKey]);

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
      <CardContent className="flex-1 p-0">
        {isLoading ? (
          <div className="w-full rounded">
            <div
              className="mx-auto"
              style={{ maxHeight: height + legendHeight }}
            >
              <div className="w-full">
                <div style={{ height: height + legendHeight }}>
                  <Skeleton className="w-full h-full rounded" />
                </div>
              </div>
            </div>
          </div>
        ) : !hasData ? (
          <div
            className="w-full grid place-items-center text-sm text-muted-foreground"
            style={{ height: height + legendHeight }}
          >
            {emptyMessage}
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center"
            style={{ height: height + legendHeight }}
          >
            <ChartContainer config={chartConfig} className="w-full h-full">
              <RechartsPieChart width={260} height={height + legendHeight}>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={chartData}
                  dataKey={dataKey}
                  nameKey={nameKey}
                  cx="50%"
                  cy="45%"
                  outerRadius={outerRadius}
                  innerRadius={innerRadius}
                  paddingAngle={paddingAngle}
                />
                {showLegend && (
                  <ChartLegend
                    content={<ChartLegendContent nameKey={nameKey} />}
                    verticalAlign="bottom"
                    height={legendHeight}
                    wrapperStyle={{ paddingTop: "0px" }}
                    className="flex-wrap gap-2 *:basis-1/4 *:justify-center"
                  />
                )}
              </RechartsPieChart>
            </ChartContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
