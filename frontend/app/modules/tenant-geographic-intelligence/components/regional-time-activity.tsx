"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useRegionalTimeActivity } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { TimelineDataPoint } from "~/modules/shared/components/charts/timeline-chart";

export default function RegionalTimeActivity({
  className,
  title = "Regional Time Activity",
  height = 250,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const { data, isLoading } = useRegionalTimeActivity({
    start: params?.startTime ?? new Date().toISOString(),
    end: params?.endTime ?? new Date().toISOString(),
    limit,
  } as any);

  const formatted = React.useMemo(() => {
    if (!data) return [];

    // Aggregate by timePeriod + country so each bucket is a separate bar
    const totals: Record<string, number> = {};

    (data as any[]).forEach((p) => {
      const events = Number(p.events ?? p.count ?? p.value ?? 0);
      const period = String(
        p.timePeriod ?? p.period ?? p.time_window ?? p.time ?? "Unknown"
      );
      const country = String(
        p.country ?? p.region ?? p.countryCode ?? "Unknown"
      );
      const key = `${period}  ${country}`;
      totals[key] = (totals[key] || 0) + events;
    });

    return Object.entries(totals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  return (
    <HorizontalBarChart
      title={title}
      data={formatted}
      isLoading={isLoading}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      height={height}
      className={className}
    />
  );
}
