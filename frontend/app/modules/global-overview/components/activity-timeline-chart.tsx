"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useActivityTimeline } from "../hooks/use-overview";
import type { TimelineChartProps } from "../types/chart-props";

export default function ActivityTimelineChart({
  params,
  className,
  title = "Activity Timeline",
  showIntervalSelector = true,
  strokeColor = "var(--chart-1)",
  gradientId = "fillActivityTimeline",
  height = 250,
}: TimelineChartProps) {
  const [interval, setInterval] = React.useState<string>("01:00:00");

  const queryParams = React.useMemo(
    () => ({ ...(params ?? {}), interval }),
    [params, interval]
  );

  const { data: timelineData, isLoading } = useActivityTimeline(queryParams);

  // Convert data for the TimelineChart component
  const chartData = React.useMemo(() => {
    if (!timelineData) return undefined;
    return timelineData.map((point) => ({
      time: point.time,
      threatEvents: point.threatEvents,
    }));
  }, [timelineData]);

  const handleIntervalChange = React.useCallback((newInterval: string) => {
    setInterval(newInterval);
  }, []);

  return (
    <TimelineChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="threatEvents"
      dataLabel="Threat Events"
      showIntervalSelector={showIntervalSelector}
      currentInterval={interval}
      onIntervalChange={handleIntervalChange}
      strokeColor={strokeColor}
      gradientId={gradientId}
      height={height}
      className={className}
    />
  );
}
