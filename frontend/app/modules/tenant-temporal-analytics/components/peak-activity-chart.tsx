"use client";

import * as React from "react";
import { HeatmapChart } from "~/modules/shared/components/charts/heatmap-chart";
import { usePeakActivity } from "../hooks/use-temporal-analytics";
import type { TemporalHeatmapChartProps } from "../types/chart-props";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PeakActivityDto } from "../types";

export default function PeakActivityChart({
  params,
  className,
  title = "Peak Activity Hours",
  height,
}: TemporalHeatmapChartProps) {
  const q = usePeakActivity(params) as UseQueryResult<PeakActivityDto>;
  const { data: peakData, isLoading, isError } = q;

  const chartData = React.useMemo(() => {
    if (!peakData) return undefined;

    return peakData.map((item) => ({
      x: item.hour,
      y: item.attackCategory,
      value: item.totalEvents,
      label: `${item.totalEvents} events`,
      uniqueSources: item.uniqueSources,
      portsTargeted: item.portsTargeted,
      avgEventsPerHour: item.avgEventsPerHour,
    }));
  }, [peakData]);

  const tooltipFormatter = React.useCallback(
    (point: any) => (
      <div className="text-xs">
        <div className="font-semibold">
          {point.y} at {point.x}:00
        </div>
        <div>Events: {point.value.toLocaleString()}</div>
        <div>Sources: {point.uniqueSources?.toLocaleString()}</div>
        <div>Ports: {point.portsTargeted?.toLocaleString()}</div>
        <div>Avg/Hour: {point.avgEventsPerHour?.toFixed(1)}</div>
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
      yAxisLabel="Attack Category"
      colorScheme="chart-1"
      tooltipFormatter={tooltipFormatter}
      emptyMessage="No peak activity data available"
      errorMessage="Failed to load peak activity data"
      className={className}
    />
  );
}
