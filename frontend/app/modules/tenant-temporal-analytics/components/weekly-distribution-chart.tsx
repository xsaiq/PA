"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useWeeklyDistribution } from "../hooks/use-temporal-analytics";
import type { BaseTemporalChartProps } from "../types/chart-props";
import type { UseQueryResult } from "@tanstack/react-query";
import type { DayOfWeekDto } from "../types";

export default function WeeklyDistributionChart({
  params,
  className,
  title = "Weekly Attack Distribution",
}: BaseTemporalChartProps) {
  const q = useWeeklyDistribution(params) as UseQueryResult<DayOfWeekDto>;
  const { data: distributionData, isLoading } = q;

  const chartData = React.useMemo(() => {
    if (!distributionData) return undefined;

    return distributionData.map((item: any, index: number) => ({
      name: item.dayOfWeek,
      value: item.events,
      fill: `var(--chart-${(index % 7) + 1})`,
    }));
  }, [distributionData]);

  return (
    <PieChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="value"
      nameKey="name"
      emptyMessage="No weekly distribution data available"
      className={className}
    />
  );
}
