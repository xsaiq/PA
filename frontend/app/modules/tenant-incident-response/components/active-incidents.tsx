"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { useTenantActiveIncidents } from "../hooks/use-tenant-incident-response";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export default function ActiveIncidents({
  className,
  title = "Active Incidents",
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

  const { data, isLoading, isError } = useTenantActiveIncidents(
    apiParams as any
  );

  const columns = React.useMemo(
    () => [
      {
        key: "sourceIp",
        header: "Source IP",
        render: (it: any) => it.sourceIp ?? it.sourceIP ?? "-",
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "country",
        header: "Country",
        render: (it: any) => it.sourceCountry ?? "-",
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "type",
        header: "Type",
        render: (it: any) => it.incidentType ?? "-",
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "count",
        header: "Events",
        render: (it: any) => String(it.eventCount ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "severity",
        header: "Severity",
        render: (it: any) => it.severity ?? "-",
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "status",
        header: "Status",
        render: (it: any) => it.status ?? "-",
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "priority",
        header: "Priority",
        render: (it: any) => String(it.priority ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-8" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title={title}
      data={data}
      columns={columns}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      className={className}
      height={260}
    />
  );
}
