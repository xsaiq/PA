"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useActorTtpProfile } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { ActorTtpDto } from "../types";

export default function ActorTtp({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorTtpProfile(apiParams as any);

  const columns: DataTableColumn<ActorTtpDto>[] = React.useMemo(
    () => [
      {
        key: "actorIp",
        header: "Actor",
        render: (it) => it.actorIp ?? "-",
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "ttpProfile",
        header: "TTP",
        render: (it) => it.ttpProfile ?? "-",
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "totalEvents",
        header: "Count",
        render: (it) => String(it.totalEvents ?? 0),
        headerClassName: "w-24 text-right",
        className: "text-right",
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
    ],
    [] as any
  );

  return (
    <DataTable
      title="Actor TTP"
      data={data}
      columns={columns}
      isLoading={isLoading}
      isError={Boolean(isError)}
      className={className}
    />
  );
}
