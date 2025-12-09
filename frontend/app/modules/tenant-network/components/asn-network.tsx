"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useAsnNetwork } from "../hooks/use-tenant-network";
import type { AsnNetworkDto } from "../types";

export default function AsnNetwork({
  className,
  title = "ASN Network",
  limit = 10,
}: {
  className?: string;
  title?: string;
  limit?: number;
}) {
  const apiParams = React.useMemo(
    () => ({
      start: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      end: new Date().toISOString(),
      limit,
    }),
    [limit]
  );
  const { data, isLoading, isError } = useAsnNetwork(apiParams as any);

  const chartData = (data ?? [])
    .slice(0, limit)
    .map((d: AsnNetworkDto) => ({ name: d.asn ?? "-", value: d.events ?? 0 }));

  return (
    <HorizontalBarChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      className={className}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={() => {}}
    />
  );
}
