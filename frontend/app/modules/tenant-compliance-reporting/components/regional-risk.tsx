"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import type { RegionalRiskDto } from "../types";
import { useRegionalRisk } from "../hooks/use-compliance-reporting";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";

type Props = {
  className?: string;
  title?: string;
  params?: { start?: string; end?: string };
  showLimitSelector?: boolean;
  height?: number;
};

export default function RegionalRisk({
  className,
  title = "Regional Risk",
  params,
  showLimitSelector = true,
  height = 224,
}: Props) {
  const { params: trParams } = useTimeRange();
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(() => {
    const start = trParams?.startTime ?? params?.start;
    const end = trParams?.endTime ?? params?.end;
    return { start, end, limit };
  }, [trParams, params, limit]);

  const { data, isLoading, isError } = useRegionalRisk(queryParams as any);

  const columns: DataTableColumn<RegionalRiskDto>[] = React.useMemo(
    () => [
      {
        key: "country",
        header: "Country",
        render: (it) => String(it.topRiskCountry ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "events",
        header: "Threat Events",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.threatEvents ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "sources",
        header: "Unique Sources",
        render: (it) => String(it.uniqueSources ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16" />,
      },
      {
        key: "attackTypes",
        header: "Attack Types",
        render: (it) => String(it.attackTypes ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-28" />,
      },
      {
        key: "riskScore",
        header: "Risk Score",
        headerClassName: "w-24 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.riskScore ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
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
      isError={isError}
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={handleLimitChange}
      height={height}
      className={className}
    />
  );
}
