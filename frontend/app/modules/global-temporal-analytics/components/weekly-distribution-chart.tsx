"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useWeeklyDistribution } from "../hooks/use-temporal-analytics";
import type { BaseTemporalChartProps } from "../types/chart-props";

export default function WeeklyDistributionChart({
  params,
  className,
  title = "Weekly Attack Distribution",
}: BaseTemporalChartProps) {
  const { data: distributionData, isLoading } = useWeeklyDistribution(params);

  // Convert data for the PieChart component
  const chartData = React.useMemo(() => {
    if (!distributionData) return undefined;

    return distributionData.map((item, index) => ({
      name: item.dayOfWeek,
      value: item.events,
      fill: `var(--chart-${(index % 7) + 1})`, // Use different colors for each day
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
