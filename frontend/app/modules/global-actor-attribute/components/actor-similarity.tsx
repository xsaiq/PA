"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useActorSimilarity } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { ActorSimilarityDto } from "../types/actor-similarity-dto.d";

export default function ActorSimilarity({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorSimilarity(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
      limit,
    }
  );

  const displayed = React.useMemo(
    () => (data ?? []).slice(0, limit),
    [data, limit]
  );

  const columns: DataTableColumn<ActorSimilarityDto>[] = React.useMemo(
    () => [
      {
        key: "actor1",
        header: "Actor A",
        render: (r) => r.actor1 ?? "-",
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "actor2",
        header: "Actor B",
        render: (r) => r.actor2 ?? "-",
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "commonAttackTypes",
        header: "Common Attack Types",
        className: "text-right",
        headerClassName: "w-28 text-right",
        render: (r) => String(r.commonAttackTypes ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "commonPorts",
        header: "Common Ports",
        className: "text-right",
        headerClassName: "w-24 text-right",
        render: (r) => String(r.commonPorts ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "commonMalware",
        header: "Common Malware",
        className: "text-right",
        headerClassName: "w-24 text-right",
        render: (r) => String(r.commonMalware ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "similarityScore",
        header: "Similarity",
        className: "text-right font-mono font-medium",
        headerClassName: "w-24 text-right",
        render: (r) =>
          r.similarityScore != null ? String(r.similarityScore) : "-",
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title="Actor Similarity"
      data={displayed}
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
      onLimitChange={(v) => setLimit(v)}
      emptyMessage="No similarity data"
      errorMessage="Failed to load similarity"
      className={className}
    />
  );
}
