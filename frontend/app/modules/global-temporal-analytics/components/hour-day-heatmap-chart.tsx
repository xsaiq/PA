"use client";

import * as React from "react";
import { HeatmapChart } from "~/modules/shared/components/charts/heatmap-chart";
import { useHourDayHeatmap } from "../hooks/use-temporal-analytics";
import type { TemporalHeatmapChartProps } from "../types/chart-props";

export default function HourDayHeatmapChart({
  params,
  className,
  title = "Hour vs Day Heatmap",
  height,
}: TemporalHeatmapChartProps) {
  const { data: heatmapData, isLoading, isError } = useHourDayHeatmap(params);

  // Map API DTO to HeatmapChart data shape
  const chartData = React.useMemo(() => {
    if (!heatmapData) return undefined;

    return heatmapData.map((item) => ({
      x: item.hour, // 0-23
      y: item.dayOfWeek, // e.g., Monday
      value: item.events,
      label: `${item.events} events`,
    }));
  }, [heatmapData]);

  const tooltipFormatter = React.useCallback(
    (point: any) => (
      <div className="text-xs">
        <div className="font-semibold">
          {point.y} at {point.x}:00
        </div>
        <div>Events: {point.value.toLocaleString()}</div>
      </div>
    ),
    []
  );

  return (
    <HeatmapChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      height={height}
      // prefer a larger default height so chart isn't visually cramped in overview
      xAxisLabel="Hour of Day"
      yAxisLabel="Day of Week"
      colorScheme="chart-1"
      tooltipFormatter={tooltipFormatter}
      emptyMessage="No heatmap data available"
      errorMessage="Failed to load heatmap data"
      className={className}
    />
  );
}
