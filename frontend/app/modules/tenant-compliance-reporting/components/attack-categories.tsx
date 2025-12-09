"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useAttackCategories } from "../hooks/use-compliance-reporting";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { AttackCategoryDto } from "../types";

type Props = { className?: string; title?: string; limit?: number };

export default function AttackCategories({
  className,
  title = "Top Attack Categories",
  limit = 10,
}: Props) {
  const { params } = useTimeRange();
  const [currentLimit, setCurrentLimit] = React.useState<number>(limit);

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit: currentLimit,
    }),
    [params, currentLimit]
  );

  const { data, isLoading, isError } = useAttackCategories(apiParams as any);

  const columns: DataTableColumn<AttackCategoryDto>[] = React.useMemo(
    () => [
      {
        key: "category",
        header: "Category",
        render: (it) => String(it.attackCategory ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "events",
        header: "Events",
        headerClassName: "w-28 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.totalEvents ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "sources",
        header: "Unique Sources",
        render: (it) => String(it.uniqueSources ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
      },
      {
        key: "countries",
        header: "Countries",
        render: (it) => String(it.countries ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "avgAge",
        header: "Avg Age (hrs)",
        headerClassName: "w-32 text-right",
        className: "text-right",
        render: (it) =>
          typeof it.avgAgeHours === "number" ? it.avgAgeHours.toFixed(1) : "-",
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "action",
        header: "Recommended Action",
        render: (it) => String(it.recommendedAction ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
    ],
    [] as any
  );

  return (
    <DataTable
      title={title}
      data={data as any[]}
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
