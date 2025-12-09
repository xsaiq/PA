"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useTimeOfDayPatterns } from "../hooks/use-temporal-analytics";
import type { TemporalTimelineChartProps } from "../types/chart-props";
import type { UseQueryResult } from "@tanstack/react-query";
import type { TimePeriodSeriesDto } from "../types";

export default function TimeOfDayPatternsChart({
  params,
  className,
  title = "Time of Day Patterns",
  strokeColor = "var(--chart-4)",
  gradientId = "fillTimeOfDayPatterns",
  height = 250,
}: TemporalTimelineChartProps) {
  const q = useTimeOfDayPatterns(params) as UseQueryResult<TimePeriodSeriesDto>;
  const { data: patternsData, isLoading } = q;

  const { chartData, timePeriods } = React.useMemo(() => {
    if (!patternsData)
      return { chartData: undefined as any, timePeriods: [] as string[] };

    const tpSet = new Set<string>();
    const map = new Map<string, Record<string, string | number | null>>();

    patternsData.forEach((point) => {
      tpSet.add(point.timePeriod);
      const dateKey = new Date(point.time).toISOString().split("T")[0];
      if (!map.has(dateKey)) {
        map.set(dateKey, { time: dateKey });
      }

      const entry = map.get(dateKey)!;
      entry[point.timePeriod] =
        (entry[point.timePeriod] as number | undefined) || 0;
      entry[point.timePeriod] =
        (entry[point.timePeriod] as number) + point.events;
    });

    const periods = Array.from(tpSet).sort();

    const rows = Array.from(map.values()).map((row) => {
      periods.forEach((p) => {
        if (!(p in row)) row[p] = null;
      });
      return row;
    });

    rows.sort((a, b) => String(a.time).localeCompare(String(b.time)));

    return { chartData: rows, timePeriods: periods };
  }, [patternsData]);

  const series = React.useMemo(() => {
    return timePeriods.map((tp, idx) => ({
      dataKey: tp,
      label: tp,
      strokeColor: `var(--chart-${(idx % 5) + 1})`,
      gradientId: `fill-${tp.replace(/[^a-z0-9\-]/gi, "-")}`,
      fillOpacity: { start: 0.8, end: 0.05 },
    }));
  }, [timePeriods]);

  const xAxisFormatter = React.useCallback((value: string) => {
    try {
      const d = new Date(value);
      return d.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } catch (e) {
      return String(value);
    }
  }, []);

  return (
    <TimelineChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      series={series}
      height={height}
      className={className}
      xAxisFormatter={xAxisFormatter}
      tooltipMode="day"
    />
  );
}
