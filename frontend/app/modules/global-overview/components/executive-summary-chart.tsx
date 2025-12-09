"use client";

import * as React from "react";
import { MetricsGrid } from "~/modules/shared/components/metrics/metrics-grid";
import type { MetricCardProps } from "~/modules/shared/components/metrics/metrics-grid";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useExecutiveSummary } from "../hooks/use-overview";
import type { MetricsChartProps } from "../types/chart-props";
import type { ExecutiveSummaryMetric } from "../types/executive-summary-metric";

export default function ExecutiveSummaryChart({
  params,
  className,
  title,
  maxItems = 4,
}: MetricsChartProps) {
  const { data, isLoading, isError } = useExecutiveSummary(params ?? {});

  const formatNumber = React.useCallback((value: number) => {
    return new Intl.NumberFormat().format(value);
  }, []);

  const renderCard = React.useCallback(
    ({ item }: MetricCardProps<ExecutiveSummaryMetric>) => (
      <div className="rounded-lg border bg-muted/40 p-4 from-primary/5 to-card bg-gradient-to-t shadow-xs">
        <div className="text-sm text-muted-foreground">{item.metric}</div>
        <div className="text-2xl font-semibold tabular-nums leading-tight mt-2">
          {formatNumber(item.count)}
        </div>
        {item.description && (
          <div className="mt-2 text-xs text-muted-foreground">
            {item.description}
          </div>
        )}
      </div>
    ),
    [formatNumber]
  );

  const renderSkeleton = React.useCallback(
    () => (
      <div className="rounded-lg border bg-muted/40 p-4 from-primary/5 to-card bg-gradient-to-t shadow-xs">
        <div className="mb-2">
          <Skeleton className="h-[20px] w-24" />
        </div>
        <div className="mb-2">
          <Skeleton className="h-[30px] w-28" />
        </div>
        <div className="flex flex-col gap-1">
          <Skeleton className="h-4 w-full max-w-[160px]" />
        </div>
      </div>
    ),
    []
  );

  return (
    <MetricsGrid
      data={data}
      isLoading={isLoading}
      maxItems={maxItems}
      columns={{ base: 2, sm: 3, md: 3, lg: 4 }}
      renderCard={renderCard}
      renderSkeleton={renderSkeleton}
      emptyMessage="No metrics available"
      errorMessage="Failed to load executive summary"
      className={className}
    />
  );
}
