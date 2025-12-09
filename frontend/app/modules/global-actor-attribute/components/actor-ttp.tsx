"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useActorTtpProfile } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { ActorTtpDto } from "../types/actor-ttp-dto.d";

export default function ActorTtp({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorTtpProfile(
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

  const columns: DataTableColumn<ActorTtpDto>[] = React.useMemo(
    () => [
      {
        key: "actorIp",
        header: "Actor IP",
        headerClassName: "w-40",
        render: (r) => r.actorIp ?? "-",
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "ttpProfile",
        header: "TTP Profile",
        render: (r) => r.ttpProfile ?? "-",
        skeleton: () => <Skeleton className="h-4 w-36" />,
      },
      {
        key: "ttpDiversity",
        header: "Diversity",
        headerClassName: "w-24 text-right",
        className: "text-right font-mono font-medium",
        render: (r) => (r.ttpDiversity != null ? String(r.ttpDiversity) : "-"),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "totalEvents",
        header: "Total Events",
        headerClassName: "w-28 text-right",
        className: "text-right font-mono",
        render: (r) => (r.totalEvents != null ? String(r.totalEvents) : "-"),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title="Top TTP Profiles"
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
      emptyMessage="No TTP profiles"
      errorMessage="Failed to load TTP profiles"
      className={className}
    />
  );
}
