"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Badge } from "~/modules/shared/components/badges/badge";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useHighRiskSourceIps } from "../hooks/use-overview";
import type { ChartPropsWithLimitAndHeight } from "../types/chart-props";
import type { HighRiskSourceIp } from "../types/high-risk-source-ip";

function nFormatter(num: number) {
  if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(1) + "K";
  return String(num);
}

export default function HighRiskSourceIpsChart({
  params,
  className,
  title = "High-risk source IPs",
  showLimitSelector = true,
  height = 224,
}: ChartPropsWithLimitAndHeight) {
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({ ...(params ?? {}), limit }),
    [params, limit]
  );

  const { data, isLoading, isError } = useHighRiskSourceIps(queryParams);

  // Define columns with render functions
  const columns: DataTableColumn<HighRiskSourceIp>[] = React.useMemo(
    () => [
      {
        key: "rank",
        header: "Rank",
        headerClassName: "w-12 text-center",
        className: "text-center",
        render: (_, index) => {
          const rank = index + 1;
          return rank <= 3 ? (
            <Badge
              className={cn(
                "text-xs px-2",
                rank === 1
                  ? "bg-red-500 text-black"
                  : rank === 2
                    ? "bg-orange-400 text-black"
                    : "bg-yellow-500 text-black"
              )}
            >
              #{rank}
            </Badge>
          ) : (
            <span className="text-muted-foreground">#{rank}</span>
          );
        },
        skeleton: () => <Skeleton className="h-4 w-8 mx-auto" />,
      },
      {
        key: "ip",
        header: "IP Address",
        render: (item) => <span className="font-medium">{item.sourceIp}</span>,
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
      {
        key: "events",
        header: "Events",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (item) => nFormatter(item.events),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "categories",
        header: "Categories",
        headerClassName: "w-24 text-center",
        className: "text-center",
        render: (item) => (
          <span className="inline-flex items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
            {item.categories}
          </span>
        ),
        skeleton: () => <Skeleton className="h-4 w-10 mx-auto" />,
      },
      {
        key: "lastSeen",
        header: "Last Seen",
        headerClassName: "w-36",
        className: "text-sm text-muted-foreground",
        render: (item) =>
          item.lastSeen ? new Date(item.lastSeen).toLocaleString() : "-",
        skeleton: () => <Skeleton className="h-4 w-32" />,
      },
    ],
    []
  );

  const handleLimitChange = React.useCallback((newLimit: number) => {
    setLimit(newLimit);
  }, []);

  return (
    <DataTable
      title={title}
      data={data}
      columns={columns}
      isLoading={isLoading}
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={handleLimitChange}
      height={height}
      emptyMessage="No data"
      errorMessage="Failed to load"
      className={className}
    />
  );
}
