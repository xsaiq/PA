"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useProtocolDistribution } from "../hooks/use-tenant-network";
import type { ProtocolDistributionDto } from "../types";

export default function ProtocolDistribution({
  className,
  title = "Protocol Distribution",
  height = 220,
}: {
  className?: string;
  title?: string;
  height?: number;
}) {
  const apiParams = React.useMemo(
    () => ({
      start: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      end: new Date().toISOString(),
    }),
    []
  );
  const { data, isLoading, isError } = useProtocolDistribution(
    apiParams as any
  );

  const chartData = (data ?? []).map((d: ProtocolDistributionDto) => ({
    name: d.protocol ?? "-",
    value: d.events ?? 0,
  }));

  return (
    <PieChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      height={height}
      className={className}
    />
  );
}
