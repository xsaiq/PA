"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useActorPersistence } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { ChartPropsWithHeight } from "~/modules/global-overview/types/chart-props";

export default function ActorPersistence({
  className,
  title = "Actor Persistence",
  height = 210,
}: ChartPropsWithHeight) {
  const { params } = useTimeRange();

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime };
  }, [params]);

  const { data, isLoading, isError } = useActorPersistence(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
    }
  );

  const chartData = React.useMemo(() => {
    if (!data) return [];
    return data.map((d: any) => ({
      name: d.persistenceType ?? "Unknown",
      value: d.actors ?? 0,
    }));
  }, [data]);

  return (
    <PieChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      isError={Boolean(isError)}
      dataKey="value"
      nameKey="name"
      showLegend={true}
      height={height}
      emptyMessage="No persistence data"
      className={className}
    />
  );
}
