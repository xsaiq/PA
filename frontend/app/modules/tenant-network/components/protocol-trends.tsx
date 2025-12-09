"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";
import { useProtocolTrends } from "../hooks/use-tenant-network";
import type { ProtocolTrendDto } from "../types";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function ProtocolTrends({
  className,
  title = "Protocol Trends",
  height = 220,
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
  } = useProtocolTrends(apiParams as any);

  const { chartData, series } = React.useMemo(() => {
    if (!rawPoints) return { chartData: undefined, series: undefined };
    const points: any[] = Array.isArray(rawPoints)
      ? rawPoints
      : ((rawPoints as any)?.data ?? []);
    const normalized = points.map((p: any) => ({
      time: String(p?.time ?? ""),
      protocol: String(p?.protocol ?? ""),
      events: Number(p?.events ?? 0),
    }));
    const protocols = Array.from(
      new Set(normalized.map((p) => p.protocol))
    ).filter(Boolean);
    const times = Array.from(new Set(normalized.map((p) => p.time)))
      .filter(Boolean)
      .sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      protocols.forEach((prot, idx) => {
        const pt = normalized.find((p) => p.time === t && p.protocol === prot);
        row[`prot-${idx}`] = Number(pt?.events ?? 0);
      });
      return row;
    });
    const seriesConfig = protocols.map((p, idx) => ({
      dataKey: `prot-${idx}`,
      label: p,
      strokeColor: `var(--chart-${(idx % 6) + 1})`,
      gradientId: `gradient-prot-${idx}`,
    }));
    return {
      chartData: pivot as any as TimelineDataPoint[],
      series: seriesConfig,
    };
  }, [rawPoints]);

  return (
    <TimelineChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      series={series}
      height={height}
      className={className}
    />
  );
}
