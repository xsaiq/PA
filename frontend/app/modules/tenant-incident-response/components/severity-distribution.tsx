"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useTenantSeverityDistribution } from "../hooks/use-tenant-incident-response";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function SeverityDistribution({
  className,
}: {
  className?: string;
}) {
  const { params } = useTimeRange();
  const apiParams = React.useMemo(
    () => ({ start: params?.startTime, end: params?.endTime }),
    [params]
  );

  const { data, isLoading } = useTenantSeverityDistribution(apiParams as any);

  const payload = React.useMemo(() => {
    if (!data) return [];
    return data.map((it: any) => ({
      name: it.severityLevel ?? "Unknown",
      value: it.incidents ?? 0,
    }));
  }, [data]);

  return (
    <PieChart
      title="Severity"
      data={payload as any}
      isLoading={isLoading}
      className={className}
      height={260}
    />
  );
}
