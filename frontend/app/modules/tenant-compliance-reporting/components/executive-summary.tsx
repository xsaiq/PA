"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { useExecutiveSummary } from "../hooks/use-compliance-reporting";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { ExecutiveSummaryDto } from "../types";

export default function ExecutiveSummary({
  className,
  title = "Executive Summary",
}: {
  className?: string;
  title?: string;
}) {
  const { params } = useTimeRange();

  const apiParams = React.useMemo(
    () => ({
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
    }),
    [params]
  );

  const { data, isLoading, isError } = useExecutiveSummary(apiParams as any);

  const columns: DataTableColumn<ExecutiveSummaryDto>[] = React.useMemo(
    () => [
      {
        key: "period",
        header: "Period",
        render: (it) => String(it.period ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "threats",
        header: "Total Threats",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.totalThreats ?? "-"),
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
        header: "Countries Affected",
        render: (it) => String(it.countriesAffected ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
      },
      {
        key: "severity",
        header: "Avg Severity",
        render: (it) =>
          typeof it.avgSeverity === "number" ? it.avgSeverity.toFixed(2) : "-",
        skeleton: () => <Skeleton className="h-4 w-12" />,
      },
      {
        key: "threatLevel",
        header: "Threat Level",
        render: (it) => String(it.threatLevel ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title={title}
      data={data as any[]}
      showLimitSelector={false}
      columns={columns}
      isLoading={isLoading}
      isError={isError}
      emptyMessage="No summary available"
      className={className}
    />
  );
}
