"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import { useCountryAttackTrends } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";

export default function CountryAttackTrends({
  className,
  title = "Country Attack Trends",
  height = 250,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();

  const { data, isLoading } = useCountryAttackTrends({
    start: params?.startTime ?? new Date().toISOString(),
    end: params?.endTime ?? new Date().toISOString(),
  } as any);

  const { chartData, series } = React.useMemo(() => {
    if (!data) return { chartData: undefined, series: undefined };

    const normalized = (data as any[]).map((p) => ({
      time: String(p.time ?? p.timestamp ?? ""),
      country: String(p.country ?? ""),
      attacks: Number(p.events ?? p.attacks ?? p.value ?? 0),
    }));

    const times = Array.from(new Set(normalized.map((n) => n.time))).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime()
    );

    const countries = Array.from(new Set(normalized.map((n) => n.country)));

    const sanitize = (s: string) =>
      String(s)
        .replace(/[^a-z0-9]+/gi, "_")
        .toLowerCase();

    const keys = countries.map((c, i) => ({
      raw: c,
      key: `c-${i}-${sanitize(c)}`,
      label: c,
    }));

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      keys.forEach((k) => {
        const found = normalized.find(
          (n) => n.time === t && n.country === k.raw
        );
        const val = Number(found?.attacks ?? 0);
        row[k.key] = val === 0 ? null : val;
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

    const seriesConfig = keys.map((k, idx) => ({
      dataKey: k.key,
      label: k.label,
      strokeColor: colors[idx % colors.length],
      gradientId: `g-${k.key}`,
    }));

    return { chartData: pivot as TimelineDataPoint[], series: seriesConfig };
  }, [data]);

  return (
    <TimelineChart
      title={title}
      data={chartData}
      series={series}
      isLoading={isLoading}
      height={height}
      className={className}
    />
  );
}
