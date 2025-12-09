"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useProtocolTrends } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";

export default function ProtocolTrends({
  className,
  title = "Protocol Trends",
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

  const { data, isLoading, isError } = useProtocolTrends(apiParams);

  const { chartData, series } = React.useMemo(() => {
    if (!data) return { chartData: undefined, series: undefined };
    const protocols = Array.from(new Set(data.map((d) => String(d.protocol))));
    const sanitize = (s: string) =>
      String(s)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "p";

    const protoKeys = protocols.map((p, i) => ({
      proto: p,
      key: `proto-${i}-${sanitize(p)}`,
    }));
    const times = Array.from(new Set(data.map((d) => d.time))).sort();

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      protoKeys.forEach(({ proto, key }) => {
        const point = data.find(
          (p) => p.time === t && String(p.protocol) === proto
        );
        row[key] = Number(point?.events ?? 0);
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

    const seriesConfig = protoKeys.map((p, idx) => ({
      dataKey: p.key,
      label: p.proto,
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
      showIntervalSelector
      currentInterval={interval}
      onIntervalChange={(v) => setInterval(v)}
      height={height}
      className={className}
    />
  );
}
