"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useResponseTimeMetrics } from "../hooks/use-incident-response";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function ResponseTimeMetrics({
  className,
}: {
  className?: string;
}) {
  const { params } = useTimeRange();
  const apiParams = React.useMemo(
    () => ({ start: params?.startTime, end: params?.endTime }),
    [params]
  );

  const { data, isLoading } = useResponseTimeMetrics(apiParams as any);
  const { chartData, series } = React.useMemo(() => {
    const raw: any[] = (data as any)?.json ?? (Array.isArray(data) ? data : []);
    if (!Array.isArray(raw) || raw.length === 0)
      return { chartData: undefined, series: undefined };

    // collect unique metrics and times
    const metrics = Array.from(
      new Set(raw.map((r) => String(r.metric ?? "Unknown")))
    );
    const times = Array.from(new Set(raw.map((r) => r.time))).sort();

    const sanitize = (s: string) =>
      String(s)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "m";

    const keys = metrics.map((m, i) => ({
      metric: m,
      key: `m-${i}-${sanitize(m)}`,
    }));

    // build pivot rows: one row per time, with columns for each metric key
    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      for (const k of keys) {
        const point = raw.find(
          (p) => p.time === t && (p.metric ?? "Unknown") === k.metric
        );
        row[k.key] = Number(point?.hours ?? 0);
      }
      return row;
    });

    const colors = [
      "var(--chart-1)",
      "var(--chart-2)",
      "var(--chart-3)",
      "var(--chart-4)",
      "var(--chart-5)",
      "var(--chart-6)",
    ];

    const seriesConfig = keys.map((k, idx) => ({
      dataKey: k.key,
      label: k.metric,
      strokeColor: colors[idx % colors.length],
      gradientId: `gradient-${k.key}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [data]);

  return (
    <TimelineChart
      title="Response Time"
      data={chartData as any}
      series={series as any}
      isLoading={isLoading}
      className={className}
      height={280}
    />
  );
}
