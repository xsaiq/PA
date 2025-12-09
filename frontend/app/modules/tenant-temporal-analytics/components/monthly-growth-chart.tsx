"use client";

import * as React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useMonthlyGrowth } from "../hooks/use-temporal-analytics";
import type { BaseTemporalChartProps } from "../types/chart-props";
import type { MonthlyGrowth } from "../types/monthly-growth";
import type { UseQueryResult } from "@tanstack/react-query";
import type { MonthlyGrowthDto } from "../types";

export default function MonthlyGrowthChart({
  params,
  className,
  title = "Monthly Growth Rate Analysis",
}: BaseTemporalChartProps) {
  const q = useMonthlyGrowth(params) as UseQueryResult<MonthlyGrowthDto>;
  const { data: growthData, isLoading, isError } = q;

  const columns = React.useMemo(
    () => [
      {
        key: "month",
        header: "Month",
        render: (item: MonthlyGrowth) => item.month,
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "attackCategory",
        header: "Attack Category",
        render: (item: MonthlyGrowth) => item.attackCategory,
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "events",
        header: "Current Events",
        render: (item: MonthlyGrowth) =>
          new Intl.NumberFormat().format(item.events),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "previousMonth",
        header: "Previous Month",
        render: (item: MonthlyGrowth) =>
          new Intl.NumberFormat().format(item.previousMonth),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "growthRate",
        header: "Growth Rate",
        render: (item: MonthlyGrowth) => {
          const rate = item.growthRate;
          const isExtremelyHigh =
            Math.abs(rate) >= 2147483647 || !isFinite(rate);
          const isPositive = rate > 0;
          const isNegative = rate < 0;

          const color = isPositive
            ? "text-red-600"
            : isNegative
              ? "text-green-600"
              : "text-gray-600";

          const Icon = isPositive
            ? TrendingUp
            : isNegative
              ? TrendingDown
              : Minus;

          const displayValue = isExtremelyHigh
            ? "∞%"
            : `${isPositive ? "+" : ""}${rate.toFixed(2)}%`;

          return (
            <div className={`flex items-center gap-1 ${color}`}>
              <Icon className="h-4 w-4" />
              <span>{displayValue}</span>
            </div>
          );
        },
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title={title}
      data={growthData || []}
      columns={columns}
      isLoading={isLoading}
      showLimitSelector={false}
      emptyMessage="No monthly growth data available"
      errorMessage="Failed to load monthly growth data"
      className={className}
    />
  );
}
