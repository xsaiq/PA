"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useThreatCategoryAnalysis } from "../hooks/use-overview";
import type { ChartPropsWithHeight } from "../types/chart-props";
import type { ThreatCategoryAnalysisItem } from "../types/threat-category-analysis-item";

function nFormatter(num: number) {
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";
  return String(num);
}

function formatDate(date: string | undefined) {
  if (!date) return "-";
  const d = new Date(date);
  return d.toLocaleString();
}

export default function ThreatCategoryAnalysisChart({
  params,
  className,
  title = "Threat Category Analysis",
  height = 300,
}: ChartPropsWithHeight) {
  const { data, isLoading, isError } = useThreatCategoryAnalysis(params ?? {});

  // Define columns with render functions
  const columns: DataTableColumn<ThreatCategoryAnalysisItem>[] = React.useMemo(
    () => [
      {
        key: "category",
        header: "Category",
        render: (item) => item.category,
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "totalEvents",
        header: "Total Events",
        headerClassName: "text-right",
        className: "text-right font-mono font-medium",
        render: (item) => nFormatter(item.totalEvents),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "uniqueIps",
        header: "Unique IPs",
        headerClassName: "text-right",
        className: "text-right",
        render: (item) => item.uniqueIps,
        skeleton: () => <Skeleton className="h-4 w-10 mx-auto" />,
      },
      {
        key: "countries",
        header: "Countries",
        headerClassName: "text-right",
        className: "text-right",
        render: (item) => item.countries,
        skeleton: () => <Skeleton className="h-4 w-10 mx-auto" />,
      },
      {
        key: "firstSeen",
        header: "First Seen",
        render: (item) => formatDate(item.firstSeen),
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "lastSeen",
        header: "Last Seen",
        render: (item) => formatDate(item.lastSeen),
        skeleton: () => <Skeleton className="h-4 w-32" />,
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
      showLimitSelector={false}
      height={height}
      emptyMessage="No data"
      errorMessage="Failed to load"
      className={className}
    />
  );
}
