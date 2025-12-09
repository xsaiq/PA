"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useActorEvolution } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { ActorEvolutionDto } from "../types/actor-evolution-dto.d";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function ActorEvolution({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorEvolution(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
      limit,
    }
  );

  const displayedData = React.useMemo(
    () => (data ?? []).slice(0, limit),
    [data, limit]
  );

  const columns: DataTableColumn<ActorEvolutionDto>[] = React.useMemo(
    () => [
      {
        key: "actorIp",
        header: "Actor IP",
        headerClassName: "w-40",
        render: (item) => (
          <span className="font-medium">{item.actorIp ?? "-"}</span>
        ),
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "activeDays",
        header: "Active Days",
        headerClassName: "w-24 text-right",
        className: "text-right",
        render: (item) => String(item.activeDays ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "avgEventsPerDay",
        header: "Avg Events/Day",
        headerClassName: "w-28 text-right",
        className: "text-right",
        render: (item) => String(item.avgEventsPerDay ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "peakEventsPerDay",
        header: "Peak Events/Day",
        headerClassName: "w-28 text-right",
        className: "text-right",
        render: (item) => String(item.peakEventsPerDay ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "avgPortsPerDay",
        header: "Avg Ports/Day",
        headerClassName: "w-24 text-right",
        className: "text-right",
        render: (item) => String(item.avgPortsPerDay ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "avgCategoriesPerDay",
        header: "Avg Categories/Day",
        headerClassName: "w-24 text-right",
        className: "text-right",
        render: (item) => String(item.avgCategoriesPerDay ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "eventVariance",
        header: "Event Variance",
        headerClassName: "w-24 text-right",
        className: "text-right",
        render: (item) => String(item.eventVariance ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title="Actor Evolution"
      data={displayedData}
      columns={columns}
      isLoading={isLoading}
      isError={Boolean(isError)}
      showLimitSelector={true}
      limitOptions={[
        { value: 5, label: "5" },
        { value: 10, label: "10" },
        { value: 25, label: "25" },
        { value: 50, label: "50" },
      ]}
      currentLimit={limit}
      onLimitChange={(newLimit) => setLimit(newLimit)}
      emptyMessage="No evolution data"
      errorMessage="Failed to load evolution"
      className={className}
    />
  );
}
