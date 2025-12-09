"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useActorAsns } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { ActorAsnDto } from "../types/actor-asn-dto.d";

export default function ActorAsns({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorAsns(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
      limit: 25,
    }
  );

  const chartData = React.useMemo(() => {
    if (!data) return [];
    // ensure chart also respects the selected limit (API should already apply it)
    return (data ?? [])
      .slice(0, limit)
      .map((d: ActorAsnDto) => ({ name: d.asn ?? "-", value: d.actors ?? 0 }));
  }, [data, limit]);

  return (
    <HorizontalBarChart
      title="Top ASNs"
      data={chartData}
      isLoading={isLoading}
      isError={Boolean(isError)}
      dataKey={"value"}
      nameKey={"name"}
      emptyMessage="No ASN data"
      errorMessage="Failed to load ASNs"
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
