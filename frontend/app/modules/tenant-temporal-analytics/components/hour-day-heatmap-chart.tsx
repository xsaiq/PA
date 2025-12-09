"use client";

import * as React from "react";
import { HeatmapChart } from "~/modules/shared/components/charts/heatmap-chart";
import { useHourDayHeatmap } from "../hooks/use-temporal-analytics";
import type { TemporalHeatmapChartProps } from "../types/chart-props";
import type { UseQueryResult } from "@tanstack/react-query";
import type { HourDayHeatmapDto } from "../types";

export default function HourDayHeatmapChart({
  params,
  className,
  title = "Hour vs Day Heatmap",
  height,
}: TemporalHeatmapChartProps) {
  const q = useHourDayHeatmap(params) as UseQueryResult<HourDayHeatmapDto>;
  const { data: heatmapData, isLoading, isError } = q;

  const chartData = React.useMemo(() => {
    if (!heatmapData) return undefined;

    return heatmapData.map((item) => ({
      x: item.hour,
      y: item.dayOfWeek,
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
