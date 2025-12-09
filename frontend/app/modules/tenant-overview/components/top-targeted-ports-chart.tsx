"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useTopTargetedPorts } from "../hooks/use-overview";
import type { ChartPropsWithLimitAndHeight } from "../types/chart-props";

export default function TopTargetedPortsChart({
  params,
  className,
  title = "Top Targeted Ports",
  showLimitSelector = true,
  height = 224,
}: ChartPropsWithLimitAndHeight) {
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({ ...(params ?? {}), limit }),
    [params, limit]
  );

  const { data, isLoading } = useTopTargetedPorts(queryParams);

  // Convert data for the HorizontalBarChart component
  const chartData = React.useMemo(() => {
    if (!data) return undefined;
    return data.map((item) => ({
      name: String(item.port),
      value: item.events ?? 0,
    }));
  }, [data]);

  const handleLimitChange = React.useCallback((newLimit: number) => {
    setLimit(newLimit);
  }, []);

  return (
    <HorizontalBarChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="value"
      nameKey="name"
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={handleLimitChange}
      height={height}
      emptyMessage="No data"
      errorMessage="Failed to load targeted ports"
      className={className}
    />
  );
}
