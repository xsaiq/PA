"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useTargetedInfrastructure } from "../hooks/use-tenant-network";
import type { TargetedInfrastructureDto } from "../types";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function TargetedInfrastructure({
  className,
  title = "Targeted Infrastructure",
  limit = 10,
}: {
  className?: string;
  title?: string;
  limit?: number;
}) {
  const [currentLimit, setCurrentLimit] = React.useState<number>(limit ?? 10);
  const apiParams = React.useMemo(
    () => ({
      start: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      end: new Date().toISOString(),
      limit: currentLimit,
    }),
    [currentLimit]
  );
  const { data, isLoading, isError } = useTargetedInfrastructure(
    apiParams as any
  );

  const columns: DataTableColumn<TargetedInfrastructureDto>[] = React.useMemo(
    () => [
      {
        key: "target",
        header: "Target IP",
        render: (it) => String(it.targetIp ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "attacks",
        header: "Attacks Received",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.attacksReceived ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "attackers",
        header: "Unique Attackers",
        render: (it) => String(it.uniqueAttackers ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
      },
      {
        key: "ports",
        header: "Ports Attacked",
        render: (it) => String(it.portsAttacked ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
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
