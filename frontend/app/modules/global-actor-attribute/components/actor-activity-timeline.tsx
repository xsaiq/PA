"use client";

import * as React from "react";
import { TimelineChart } from "~/modules/shared/components/charts/timeline-chart";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";
import { useActorActivityTimeline } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { ChartPropsWithHeight } from "~/modules/global-overview/types/chart-props";

export default function ActorActivityTimeline({
  className,
  title = "Top Threat Actor Activity",
  height = 250,
}: ChartPropsWithHeight) {
  const { params } = useTimeRange();
  const [interval, setInterval] = React.useState<string>("01:00:00");
  const [limit, setLimit] = React.useState<number | undefined>(5);

  const apiParams = React.useMemo(() => {
    return {
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      interval,
      limit,
    };
  }, [params, interval, limit]);

  const {
    data: timelineData,
    isLoading,
    isError,
  } = useActorActivityTimeline(apiParams);

  const { chartData, series } = React.useMemo(() => {
    if (!timelineData) return { chartData: undefined, series: undefined };

    // Collect unique actor IPs
    const actors = Array.from(
      new Set(timelineData.map((p: any) => p.actorIp || "unknown"))
    );

    // sanitize a key to be safe for CSS variable names and object keys
    const sanitize = (s: string) =>
      String(s)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "unknown";

    // Generate mapping actorIp -> safeKey
    const actorKeys = actors.map((a, i) => ({
      actor: a,
      key: `actor-${i}-${sanitize(a)}`,
    }));

    // Build pivoted data: one record per time with a value per actor key
    const times = Array.from(
      new Set(timelineData.map((p: any) => p.time))
    ).sort();

    const pivot = times.map((t) => {
      const row: Record<string, any> = { time: t };
      actorKeys.forEach(({ actor, key }) => {
        const point = timelineData.find(
          (p: any) => p.time === t && (p.actorIp || "") === actor
        );
        const val = Number(point?.activity ?? 0);
        row[key] = val === 0 ? null : val;
      });
      return row;
    });

    // Build series config expected by TimelineChart
    const colors = [
      "var(--chart-1)",
      "var(--chart-2)",
      "var(--chart-3)",
      "var(--chart-4)",
      "var(--chart-5)",
      "var(--chart-6)",
    ];

    const seriesConfig = actorKeys.map((a, idx) => ({
      dataKey: a.key,
      label: a.actor,
      strokeColor: colors[idx % colors.length],
      gradientId: `gradient-${a.key}`,
    }));

    return { chartData: pivot, series: seriesConfig };
  }, [timelineData]);

  return (
    <TimelineChart
      title={title}
      data={chartData as TimelineDataPoint[] | undefined}
      isLoading={isLoading}
      series={series}
      showLimitSelector={true}
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      currentInterval={interval}
      onIntervalChange={(v) => setInterval(v)}
      showIntervalSelector={true}
      height={height}
      className={className}
    />
  );
}
