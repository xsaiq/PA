"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useWeekdayWeekendTrends } from "../hooks/use-temporal-analytics";
import type { TemporalTimelineChartProps } from "../types/chart-props";

export default function WeekdayWeekendTrendsChart({
  params,
  className,
  title = "Weekday vs Weekend Trends",
  height = 250,
}: TemporalTimelineChartProps) {
  const { data: trendsData, isLoading } = useWeekdayWeekendTrends(params);

  // Transform data to separate weekday and weekend trends
  const chartData = React.useMemo(() => {
    if (!trendsData) return undefined;

    // Group data by calendar week (weekStart = Monday)
    const dataMap = new Map<
      string,
      { time: string; weekday: number | null; weekend: number | null }
    >();

    const getWeekStartISO = (d: Date) => {
      // Copy date and set to Monday of the same week
      const date = new Date(d);
      const day = date.getDay();
      // compute diff to Monday (1); treat Sunday(0) -> -6
      const diff = (day === 0 ? -6 : 1) - day;
      date.setDate(date.getDate() + diff);
      return date.toISOString().split("T")[0];
    };

    trendsData.forEach((point) => {
      const date = new Date(point.time);
      const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      const weekKey = getWeekStartISO(date);

      if (!dataMap.has(weekKey)) {
        dataMap.set(weekKey, {
          time: weekKey,
          weekday: 0,
          weekend: 0,
        });
      }

      const entry = dataMap.get(weekKey)!;
      if (isWeekend) {
        entry.weekend = (entry.weekend ?? 0) + point.events;
      } else {
        entry.weekday = (entry.weekday ?? 0) + point.events;
      }
    });

    return Array.from(dataMap.values()).sort((a, b) =>
      a.time.localeCompare(b.time)
    );
  }, [trendsData]);

  // x-axis formatter to show week range
  const xAxisFormatter = React.useCallback((value: string) => {
    try {
      const start = new Date(value);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      return `${start.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      })} - ${end.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
    } catch (e) {
      return String(value);
    }
  }, []);

  const tooltipLabelFormatter = React.useCallback(
    (value: string) => {
      // reuse the same week-range formatting for tooltip header
      return xAxisFormatter(value);
    },
    [xAxisFormatter]
  );

  // Define the two series for weekday and weekend
  const series = React.useMemo(
    () => [
      {
        dataKey: "weekday",
        label: "Weekday Events",
        strokeColor: "var(--chart-1)",
        gradientId: "fillWeekday",
        fillOpacity: { start: 0.8, end: 0.1 },
      },
      {
        dataKey: "weekend",
        label: "Weekend Events",
        strokeColor: "var(--chart-2)",
        gradientId: "fillWeekend",
        fillOpacity: { start: 0.8, end: 0.1 },
      },
    ],
    []
  );

  return (
    <TimelineChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      series={series}
      height={height}
      className={className}
      xAxisFormatter={xAxisFormatter}
      tooltipLabelFormatter={tooltipLabelFormatter}
    />
  );
}
