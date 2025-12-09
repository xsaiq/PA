"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useCountryRankings } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { CountryAttackRankingDto } from "../types";

export default function CountryRankings({
  className,
  title = "Country Rankings",
  showLimitSelector = true,
  height = 224,
}: {
  className?: string;
  title?: string;
  showLimitSelector?: boolean;
  height?: number;
}) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit,
    }),
    [params, limit]
  );

  const { data, isLoading, isError } = useCountryRankings(queryParams as any);

  const formatted = React.useMemo(() => {
    if (!data) return [];
    return (data as CountryAttackRankingDto[]).map((it) => ({
      name: String(it.country ?? "-"),
      value: Number(it.events ?? 0),
    }));
  }, [data]);

  return (
    <HorizontalBarChart
      title={title}
      data={formatted}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      height={height}
      className={className}
    />
  );
}
