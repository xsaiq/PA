"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useAsnNetwork } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function AsnNetwork({
  className,
  title = "ASN Network",
}: {
  className?: string;
  title?: string;
}) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit,
    }),
    [params, limit]
  );

  const { data, isLoading, isError } = useAsnNetwork(apiParams);

  const chartData = React.useMemo(() => {
    if (!data) return [];
    return data.map((d) => ({
      name: `${d.asn ?? "ASN"} ${d.organization ? `(${d.organization})` : ""}`.trim(),
      value: Number(d.events ?? 0),
      raw: d,
    }));
  }, [data]);

  return (
    <HorizontalBarChart
      title={title}
      // chartData contains a raw field with the original DTO; cast to any[] to satisfy index signature
      data={chartData as any[]}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      className={className}
      emptyMessage="No ASN data"
      valueFormatter={(v) => String(v)}
      barSize={28}
    />
  );
}
