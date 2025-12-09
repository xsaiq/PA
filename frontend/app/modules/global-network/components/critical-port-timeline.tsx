"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useCriticalPortTimeline } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";

export default function CriticalPortTimeline({
  className,
  title = "Critical Port Timeline",
  height = 250,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();
  const [interval, setInterval] = React.useState<string>("01:00:00");

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
    }),
    [params]
  );

  const { data, isLoading, isError } = useCriticalPortTimeline(apiParams);

  // Pivot data: produce series per port
  const { chartData, series } = React.useMemo(() => {
    if (!data) return { chartData: undefined, series: undefined };

    const ports = Array.from(new Set(data.map((d) => String(d.port))));
    const sanitize = (s: string) =>
      String(s)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "p";

    const portKeys = ports.map((p, i) => ({
      port: p,
      key: `port-${i}-${sanitize(p)}`,
    }));

    const times = Array.from(new Set(data.map((d) => d.time))).sort();

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      portKeys.forEach(({ port, key }) => {
        const point = data.find((p) => p.time === t && String(p.port) === port);
        row[key] = Number(point?.attacks ?? 0);
      });
      return row;
    });

    const colors = [
      "var(--chart-1)",
      "var(--chart-2)",
      "var(--chart-3)",
      "var(--chart-4)",
      "var(--chart-5)",
    ];

    const seriesConfig = portKeys.map((p, idx) => ({
      dataKey: p.key,
      label: `Port ${p.port}`,
      strokeColor: colors[idx % colors.length],
      gradientId: `gradient-${p.key}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [data]);

  return (
    <TimelineChart
      title={title}
      data={chartData as TimelineDataPoint[]}
      isLoading={isLoading}
      series={series}
      currentInterval={interval}
      onIntervalChange={(v) => setInterval(v)}
      showIntervalSelector
      showLimitSelector={false}
      height={height}
      className={className}
    />
  );
}
