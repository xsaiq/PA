"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useHighRiskIps } from "../hooks/use-tenant-network";
import type { HighRiskIpDto } from "../types";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

export default function HighRiskIps({
  className,
  title = "High Risk IPs",
  limit = 10,
}: {
  className?: string;
  title?: string;
  limit?: number;
}) {
  const { params } = useTimeRange();
  const [currentLimit, setCurrentLimit] = React.useState<number>(limit ?? 10);

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit: currentLimit,
    }),
    [params, currentLimit]
  );

  const { data, isLoading, isError } = useHighRiskIps(apiParams as any);

  const columns: DataTableColumn<HighRiskIpDto>[] = React.useMemo(
    () => [
      {
        key: "ip",
        header: "IP Address",
        render: (it) => String(it.ipAddress ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "attacks",
        header: "Total Attacks",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.totalAttacks ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "ports",
        header: "Ports Targeted",
        render: (it) => String(it.portsTargeted ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
      },
      {
        key: "types",
        header: "Attack Types",
        render: (it) => String(it.attackTypes ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "score",
        header: "Attack Score",
        headerClassName: "w-24 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.attackScore ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
    ],
    [] as any
  );

  return (
    <DataTable
      title={title}
      data={data}
      columns={columns}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector
      currentLimit={currentLimit}
      onLimitChange={(v) => setCurrentLimit(v)}
      className={className}
    />
  );
}
