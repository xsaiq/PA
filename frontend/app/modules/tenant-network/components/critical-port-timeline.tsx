"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";
import { useCriticalPortTimeline } from "../hooks/use-tenant-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function CriticalPortTimeline({
  className,
  title = "Critical Ports Timeline",
  height = 240,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();
  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
    }),
    [params]
  );

  const {
    data: rawPoints,
    isLoading,
    isError,
  } = useCriticalPortTimeline(apiParams as any);

  const { chartData, series } = React.useMemo(() => {
    if (!rawPoints) return { chartData: undefined, series: undefined };
    const points: any[] = Array.isArray(rawPoints)
      ? rawPoints
      : ((rawPoints as any)?.data ?? []);

    const normalized = points.map((p: any) => ({
      time: String(p?.time ?? ""),
      port: String(p?.port ?? ""),
      attacks: Number(p?.attacks ?? 0),
    }));

    const ports = Array.from(new Set(normalized.map((p) => p.port))).filter(
      Boolean
    );

    const times = Array.from(new Set(normalized.map((p) => p.time)))
      .filter(Boolean)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      ports.forEach((port) => {
        const pt = normalized.find((p) => p.time === t && p.port === port);
        row[`p-${port}`] = Number(pt?.attacks ?? 0);
      });
      return row;
    });

    const seriesConfig = ports.map((port, idx) => ({
      dataKey: `p-${port}`,
      label: port,
      strokeColor: `var(--chart-${(idx % 6) + 1})`,
      gradientId: `gradient-p-${port}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [rawPoints]);

  return (
    <TimelineChart
      title={title}
      data={chartData as TimelineDataPoint[] | undefined}
      isLoading={isLoading}
      series={series}
      height={height}
      className={className}
    />
  );
}
