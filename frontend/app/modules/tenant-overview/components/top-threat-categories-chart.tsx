"use client";
"use client";

import * as React from "react";
import { PieChart } from "~/modules/shared/components/charts/pie-chart";
import { useTopThreatCategories } from "../hooks/use-overview";
import type { ChartPropsWithLimitAndHeight } from "../types/chart-props";

export default function TopThreatCategoriesChart({
  params,
  className,
  title = "Top Threat Categories",
  showLimitSelector = true,
  height = 180,
}: ChartPropsWithLimitAndHeight) {
  const [limit, setLimit] = React.useState<number>(5);

  const queryParams = React.useMemo(
    () => ({ ...(params ?? {}), limit }),
    [params, limit]
  );

  const { data, isLoading, isError } = useTopThreatCategories(queryParams);

  // Convert data for the PieChart component
  const chartData = React.useMemo(() => {
    if (!data) return undefined;
    return data.map((item) => ({
      name: item.category,
      value: item.events ?? 0,
    }));
  }, [data]);

  const handleLimitChange = React.useCallback((newLimit: number) => {
    setLimit(newLimit);
  }, []);

  return (
    <PieChart
      title={title}
      data={chartData}
      isLoading={isLoading}
      dataKey="value"
      nameKey="name"
      showLimitSelector={showLimitSelector}
      currentLimit={limit}
      onLimitChange={handleLimitChange}
      height={height}
      emptyMessage="No data"
      className={className}
    />
  );
}
