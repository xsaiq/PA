"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useTopCountriesCategoryTrend } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";

export default function TopCountriesCategoryTrend({
  className,
  title = "Top Countries Category Trend",
  height = 250,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();
  // endpoint does not support interval/limit selectors for this chart

  const { data, isLoading, isError } = useTopCountriesCategoryTrend({
    start: params?.startTime ?? new Date().toISOString(),
    end: params?.endTime ?? new Date().toISOString(),
  } as any);
  const { chartData, series } = React.useMemo(() => {
    if (!data) return { chartData: undefined, series: undefined };

    // normalize points
    const normalized = (data as any[]).map((p) => ({
      time: String(p.time ?? p.timestamp ?? ""),
      country: String(p.country ?? p.countryCode ?? "Unknown"),
      category: String(p.category ?? "Unknown"),
      value: Number(p.value ?? p.events ?? p.total ?? 0),
    }));

    // Build unique time buckets
    const times = Array.from(new Set(normalized.map((n) => n.time))).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime()
    );

    // Build unique keys for country-category pairs
    const pairs = Array.from(
      new Set(normalized.map((n) => `${n.country}  ${n.category}`))
    );

    const sanitize = (s: string) =>
      String(s)
        .replace(/[^a-z0-9]+/gi, "_")
        .toLowerCase();

    const keys = pairs.map((p, i) => ({
      raw: p,
      key: `k-${i}-${sanitize(p)}`,
      label: p,
    }));

    // Pivot times -> rows, and map zero values to null so AreaChart breaks the line
    const pivot: TimelineDataPoint[] = times.map((t) => {
      const row: Record<string, any> = { time: t };
      keys.forEach((k) => {
        const found = normalized.find(
          (n) => `${n.country}  ${n.category}` === k.raw && n.time === t
        );
        const val = Number(found?.value ?? 0);
        row[k.key] = val === 0 ? null : val;
      });
      return row as TimelineDataPoint;
    });

    const colors = [
      "var(--chart-1)",
      "var(--chart-2)",
      "var(--chart-3)",
      "var(--chart-4)",
      "var(--chart-5)",
    ];

    const seriesConfig = keys.map((k, idx) => ({
      dataKey: k.key,
      label: k.label,
      strokeColor: colors[idx % colors.length],
      gradientId: `g-${k.key}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [data]);

  return (
    <TimelineChart
      title={title}
      data={chartData as TimelineDataPoint[] | undefined}
      series={series}
      isLoading={isLoading}
      height={height}
      className={className}
      showLimitSelector={false}
      showIntervalSelector={false}
    />
  );
}
