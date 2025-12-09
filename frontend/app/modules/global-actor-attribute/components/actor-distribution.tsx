"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useActorDistributionByCountry } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { ActorCountryDistributionDto } from "../types/actor-country-distribution-dto.d";

export default function ActorDistribution({
  className,
}: {
  className?: string;
}) {
  const { params } = useTimeRange();

  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorDistributionByCountry(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
      limit,
    }
  );

  const chartData = React.useMemo(() => {
    if (!data) return [];
    return (data ?? [])
      .slice(0, limit)
      .map((d: ActorCountryDistributionDto) => ({
        name: d.country ?? "Unknown",
        value: d.uniqueActors ?? 0,
      }));
  }, [data, limit]);

  return (
    <PieChart
      title="Distribution by Country"
      data={chartData}
      isLoading={isLoading}
      isError={Boolean(isError)}
      dataKey={"value"}
      nameKey={"name"}
      showLegend={true}
      emptyMessage="No distribution data"
      showLimitSelector={true}
      limitOptions={[
        { value: 5, label: "5" },
        { value: 10, label: "10" },
        { value: 25, label: "25" },
        { value: 50, label: "50" },
      ]}
      currentLimit={limit}
      onLimitChange={(newLimit) => setLimit(newLimit)}
      className={className}
    />
  );
}
