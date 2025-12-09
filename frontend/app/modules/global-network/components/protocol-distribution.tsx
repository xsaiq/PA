"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useProtocolDistribution } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function ProtocolDistribution({
  className,
  title = "Protocol Distribution",
}: {
  className?: string;
  title?: string;
}) {
  const { params } = useTimeRange();
  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
    }),
    [params]
  );

  const { data, isLoading, isError } = useProtocolDistribution(apiParams);

  const pieData = React.useMemo(() => {
    if (!data) return [] as any[];
    return data.map((d) => ({
      name: String(d.protocol ?? ""),
      value: Number(d.events ?? 0),
    }));
  }, [data]);

  return (
    <PieChart
      title={title}
      data={pieData as any[]}
      isLoading={isLoading}
      isError={isError}
      className={className}
      emptyMessage="No protocol data"
    />
  );
}
