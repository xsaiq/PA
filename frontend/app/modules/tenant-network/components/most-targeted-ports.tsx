"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useMostTargetedPorts } from "../hooks/use-tenant-network";
import type { TargetedPortDto } from "../types";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function MostTargetedPorts({
  className,
  title = "Most Targeted Ports",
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

  const { data, isLoading, isError } = useMostTargetedPorts(apiParams as any);

  const columns: DataTableColumn<TargetedPortDto>[] = React.useMemo(
    () => [
      {
        key: "port",
        header: "Port",
        render: (it) => String(it.port ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "attacks",
        header: "Attacks",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.attacks ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "sources",
        header: "Unique Sources",
        render: (it) => String(it.uniqueSources ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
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
