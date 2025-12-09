"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useTargetedInfrastructure } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function TargetedInfrastructure({
  className,
  title = "Most Targeted Infrastructure",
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

  const { data, isLoading, isError } = useTargetedInfrastructure(apiParams);

  const chartData = React.useMemo(() => {
    if (!data) return [];
    return data.map((d) => ({
      name: String(d.targetIp ?? ""),
      value: Number(d.attacksReceived ?? 0),
      raw: d,
    }));
  }, [data]);

  const tableColumns = React.useMemo(
    () => [
      {
        key: "ip",
        header: "Target IP",
        render: (it: any) => it.targetIp,
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "attacks",
        header: "Attacks",
        render: (it: any) => String(it.attacksReceived ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "unique",
        header: "Unique Attackers",
        render: (it: any) => String(it.uniqueAttackers ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12" />,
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
      height={220}
    />
  );
}
