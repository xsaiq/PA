"use client";

import * as React from "react";
import { HorizontalBarChart } from "~/modules/shared/components/charts/horizontal-bar-chart";
import { useTopSourceCountries } from "../hooks/use-overview";
import type { ChartPropsWithLimitAndHeight } from "../types/chart-props";

export default function TopSourceCountriesChart({
  params,
  className,
  title = "Top Source Countries",
  showLimitSelector = true,
  height = 224,
}: ChartPropsWithLimitAndHeight) {
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({ ...(params ?? {}), limit }),
    [params, limit]
  );

  const { data, isLoading, isError } = useTopSourceCountries(queryParams);

  // Convert data for the HorizontalBarChart component
  const chartData = React.useMemo(() => {
    if (!data) return undefined;
    return data.map((item) => ({
      name: item.country,
      value: item.events ?? 0,
    }));
  }, [data]);

  const handleLimitChange = React.useCallback((newLimit: number) => {
    setLimit(newLimit);
  }, []);

  return (
    <HorizontalBarChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={handleLimitChange}
      height={height}
      emptyMessage="No data"
      errorMessage="Failed to load source countries"
      className={className}
    />
  );
}
