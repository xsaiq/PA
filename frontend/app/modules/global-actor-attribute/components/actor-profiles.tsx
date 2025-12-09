"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useActorProfiles } from "../hooks/use-actor-attribute";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { formatDate } from "~/modules/shared/utils/format";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { ActorProfileDto } from "../types/actor-profile-dto.d";

export default function ActorProfiles({ className }: { className?: string }) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const apiParams = React.useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return { start: params.startTime, end: params.endTime, limit };
  }, [params, limit]);

  const { data, isLoading, isError } = useActorProfiles(
    apiParams ?? {
      start: new Date().toISOString(),
      end: new Date().toISOString(),
      limit,
    }
  );

  const columns: DataTableColumn<ActorProfileDto>[] = React.useMemo(
    () => [
      {
        key: "actorIp",
        header: "Actor IP",
        headerClassName: "w-40",
        render: (item) => <span className="font-medium">{item.actorIp}</span>,
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "originCountry",
        header: "Origin Country",
        render: (item) => item.originCountry ?? "-",
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "asn",
        header: "ASN",
        render: (item) => item.asn ?? "-",
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "totalAttacks",
        header: "Total Attacks",
        headerClassName: "w-24 text-right",
        className: "text-right font-mono font-medium",
        render: (item) => String(item.totalAttacks ?? 0),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "actorThreatScore",
        header: "Threat Score",
        headerClassName: "w-24 text-right",
        className: "text-right",
        render: (item) =>
          item.actorThreatScore != null ? String(item.actorThreatScore) : "-",
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
      {
        key: "firstSeen",
        header: "First Seen",
        headerClassName: "w-36",
        className: "text-sm text-muted-foreground",
        render: (item) => (item.firstSeen ? formatDate(item.firstSeen) : "-"),
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "lastSeen",
        header: "Last Seen",
        headerClassName: "w-36",
        className: "text-sm text-muted-foreground",
        render: (item) => (item.lastSeen ? formatDate(item.lastSeen) : "-"),
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title="Top Actor Profiles"
      data={data}
      columns={columns}
      isLoading={isLoading}
      isError={isError}
      showLimitSelector={true}
      limitOptions={[
        { value: 5, label: "5" },
        { value: 10, label: "10" },
        { value: 25, label: "25" },
        { value: 50, label: "50" },
      ]}
      height={320}
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      emptyMessage="No actor profiles available"
      errorMessage="Failed to load actor profiles"
      className={className}
    />
  );
}
