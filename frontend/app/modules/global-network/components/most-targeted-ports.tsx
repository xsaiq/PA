"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { useMostTargetedPorts } from "../hooks/use-global-network";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function MostTargetedPorts({
  className,
  title = "Most Targeted Ports",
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

  const { data, isLoading, isError } = useMostTargetedPorts(apiParams);

  const chartData = React.useMemo(() => {
    if (!data) return [];
    return data.map((d) => ({
      name: `Port ${d.port}`,
      value: Number(d.attacks ?? 0),
      raw: d,
    }));
  }, [data]);

  const tableColumns = React.useMemo(
    () => [
      {
        key: "port",
        header: "Port",
        render: (it: any) => String(it.port),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "attacks",
        header: "Attacks",
        render: (it: any) => String(it.attacks),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "unique",
        header: "Unique Sources",
        render: (it: any) => String(it.uniqueSources ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
    ],
    []
  );

  return (
    <HorizontalBarChart
      title={title}
      data={chartData as any[]}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      className={className}
      valueFormatter={(v) => String(v)}
    />
  );
}
