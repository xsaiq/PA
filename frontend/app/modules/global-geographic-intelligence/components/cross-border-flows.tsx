"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useCrossBorderFlows } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { CrossBorderFlowDto } from "../types";

export default function CrossBorderFlows({
  className,
  title = "Cross Border Flows",
  showLimitSelector = true,
  height = 224,
}: {
  className?: string;
  title?: string;
  showLimitSelector?: boolean;
  height?: number;
}) {
  const { params } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit,
    }),
    [params, limit]
  );

  const { data, isLoading, isError } = useCrossBorderFlows(queryParams as any);

  const columns: DataTableColumn<CrossBorderFlowDto>[] = React.useMemo(
    () => [
      {
        key: "source",
        header: "Source Country",
        render: (it) => String(it.sourceCountry ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "dest",
        header: "Destination Country",
        render: (it) => String(it.destinationCountry ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "category",
        header: "Categories",
        render: (it) => String(it.category ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "events",
        header: "Events",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.events ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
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
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={(v) => setLimit(v)}
      height={height}
      className={className}
    />
  );
}
