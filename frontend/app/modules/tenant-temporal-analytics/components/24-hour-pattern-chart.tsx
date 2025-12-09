"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { use24HourPattern } from "../hooks/use-temporal-analytics";
import type { TemporalTimelineChartProps } from "../types/chart-props";
import type { UseQueryResult } from "@tanstack/react-query";
import type { TimeSeriesDto } from "../types";

export default function TwentyFourHourPatternChart({
  params,
  className,
  title = "24-Hour Attack Pattern",
  strokeColor = "var(--chart-1)",
  gradientId = "fill24HourPattern",
  height = 250,
}: TemporalTimelineChartProps) {
  const q = use24HourPattern(params) as UseQueryResult<TimeSeriesDto>;
  const { data: patternData, isLoading } = q;

  const chartData = React.useMemo(() => {
    if (!patternData) return undefined;
    return patternData.map((point) => ({
      time: point.time,
      events: point.events,
    }));
  }, [patternData]);

  return (
    <TimelineChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="events"
      dataLabel="Attack Events"
      strokeColor={strokeColor}
      gradientId={gradientId}
      height={height}
      className={className}
    />
  );
}
