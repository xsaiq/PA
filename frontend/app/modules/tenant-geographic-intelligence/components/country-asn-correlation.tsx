"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import type { DataTableColumn } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useCountryAsnCorrelation } from "../hooks/use-geographic";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import type { CountryAsnCorrelationDto } from "../types";

export default function CountryAsnCorrelation({
  className,
  title = "Country-ASN Correlation",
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

  const queryParams = React.useMemo(() => {
    return {
      start: params?.startTime ?? new Date().toISOString(),
      end: params?.endTime ?? new Date().toISOString(),
      limit,
    };
  }, [params, limit]);

  const { data, isLoading, isError } = useCountryAsnCorrelation(
    queryParams as any
  );

  const columns: DataTableColumn<CountryAsnCorrelationDto>[] = React.useMemo(
    () => [
      {
        key: "country",
        header: "Country",
        render: (it) => String(it.country ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "asn",
        header: "ASN",
        render: (it) => String(it.asn ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "asnDescription",
        header: "ASN Description",
        render: (it) => String(it.asnDescription ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-56" />,
      },
      {
        key: "events",
        header: "Events",
        headerClassName: "w-32 text-right",
        className: "text-right font-mono font-medium",
        render: (it) => String(it.events ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "uniqueIps",
        header: "Unique IPs",
        render: (it) => String(it.uniqueIps ?? "-"),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "categories",
        header: "Categories",
        render: (it) => String(it.categories ?? "-"),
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
