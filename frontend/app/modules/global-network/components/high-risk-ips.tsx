"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { useHighRiskIps } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function HighRiskIps({
  className,
  title = "High Risk IPs",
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

  const { data, isLoading, isError } = useHighRiskIps(apiParams);

  const tableColumns = React.useMemo(
    () => [
      {
        key: "ip",
        header: "IP",
        render: (it: any) => it.ipAddress,
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "attacks",
        header: "Attacks",
        render: (it: any) => String(it.totalAttacks),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "ports",
        header: "Ports",
        render: (it: any) => {
          const p = it.portsTargeted;
          if (Array.isArray(p)) return p.join(", ");
          if (typeof p === "number") return p.toLocaleString();
          return "-";
        },
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title={title}
      data={data}
      columns={tableColumns}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      className={className}
      height={240}
    />
  );
}
