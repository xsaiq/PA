"use client";
import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useProtocolDistribution } from "../hooks/use-overview";
import type { ChartPropsWithHeight } from "../types/chart-props";

export default function ProtocolDistributionChart({
  params,
  className,
  title = "Protocol Distribution",
  height = 180,
}: ChartPropsWithHeight) {
  const { data, isLoading, isError } = useProtocolDistribution(
    params ?? undefined
  );

  // Convert data for the PieChart component
  const chartData = React.useMemo(() => {
    if (!data) return undefined;
    return data.map((item) => ({
      name: item.protocol,
      value: item.events ?? 0,
    }));
  }, [data]);

  return (
    <PieChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="value"
      nameKey="name"
      showLimitSelector={false}
      height={height}
      emptyMessage="No data"
      className={className}
    />
  );
}
