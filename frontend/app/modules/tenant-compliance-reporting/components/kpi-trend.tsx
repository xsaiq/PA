"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";
import { useKpiTrend } from "../hooks/use-compliance-reporting";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function KpiTrend({
  className,
  title = "KPI Trend",
  height = 250,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();
  const [interval, setInterval] = React.useState<string | undefined>(undefined);

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
    }),
    [params]
  );

  const { data: rawPoints, isLoading, isError } = useKpiTrend(apiParams as any);

  const { chartData, series } = React.useMemo(() => {
    if (!rawPoints) return { chartData: undefined, series: undefined };

    const points: any[] = Array.isArray(rawPoints)
      ? rawPoints
      : ((rawPoints as any)?.data ?? []);

    // Normalize points
    const normalized = points.map((p: any) => ({
      time: String(p?.time ?? p?.timestamp ?? p?.date ?? ""),
      metric: String(p?.metric ?? ""),
      value: Number(p?.value ?? 0),
    }));

    const metricTotals = normalized.reduce(
      (acc, pt) => {
        acc[pt.metric] = (acc[pt.metric] || 0) + (Number(pt.value) || 0);
        return acc;
      },
      {} as Record<string, number>
    );

    const orderedMetrics = Object.keys(metricTotals)
      .map((k) => ({ key: k, total: metricTotals[k] }))
      .sort((a, b) => b.total - a.total)
      .map((m) => m.key);

    const sanitize = (s: string) =>
      String(s)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "unknown";

    const metricKeys = orderedMetrics.map((m, i) => ({
      metric: m,
      key: `m-${i}-${sanitize(m)}`,
      label: m,
    }));

    const times = Array.from(new Set(normalized.map((p) => p.time)))
      .filter(Boolean)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      metricKeys.forEach((mk) => {
        const pt = normalized.find(
          (p) => p.time === t && p.metric === mk.metric
        );
        row[mk.key] = Number(pt?.value ?? 0);
      });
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

    const seriesConfig = metricKeys.map((mk, idx) => ({
      dataKey: mk.key,
      label: mk.label,
      strokeColor: colors[idx % colors.length],
      gradientId: `gradient-${mk.key}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [rawPoints]);

  return (
    <TimelineChart
      title={title}
      data={chartData as TimelineDataPoint[] | undefined}
      isLoading={isLoading}
      series={series}
      showIntervalSelector={!!interval}
      currentInterval={interval}
      onIntervalChange={(v) => setInterval(v)}
      height={height}
      className={className}
    />
  );
}
