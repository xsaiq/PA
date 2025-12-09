"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";

export interface MetricCardProps<T> {
  item: T;
  index: number;
}

interface MetricsGridProps<T> {
  data?: T[];
  isLoading?: boolean;
  isError?: boolean;
  maxItems?: number;
  columns?: {
    base?: number;
    sm?: number;
    md?: number;
    lg?: number;
  };
  renderCard: (props: MetricCardProps<T>) => React.ReactNode;
  renderSkeleton?: () => React.ReactNode;
  emptyMessage?: string;
  errorMessage?: string;
  className?: string;
}

export function MetricsGrid<T>({
  data,
  isLoading = false,
  isError = false,
  maxItems = 4,
  columns = { base: 2, sm: 3, md: 3, lg: 4 },
  renderCard,
  renderSkeleton,
  emptyMessage = "No data",
  errorMessage = "Failed to load data",
  className,
}: MetricsGridProps<T>) {
  const displayData = React.useMemo(() => {
    if (!data) return [];
    return data.slice(0, maxItems);
  }, [data, maxItems]);

  const skeletonItems = React.useMemo(() => {
    return Array.from({ length: maxItems }, (_, i) => i);
  }, [maxItems]);

  const gridClasses = React.useMemo(() => {
    const baseClass = "grid gap-4";

    // Use explicit class mappings to ensure Tailwind includes them
    const getGridCols = (cols?: number) => {
      switch (cols) {
        case 1:
          return "grid-cols-1";
        case 2:
          return "grid-cols-2";
        case 3:
          return "grid-cols-3";
        case 4:
          return "grid-cols-4";
        case 5:
          return "grid-cols-5";
        case 6:
          return "grid-cols-6";
        default:
          return "grid-cols-1";
      }
    };

    const getSmGridCols = (cols?: number) => {
      switch (cols) {
        case 1:
          return "sm:grid-cols-1";
        case 2:
          return "sm:grid-cols-2";
        case 3:
          return "sm:grid-cols-3";
        case 4:
          return "sm:grid-cols-4";
        case 5:
          return "sm:grid-cols-5";
        case 6:
          return "sm:grid-cols-6";
        default:
          return "";
      }
    };

    const getMdGridCols = (cols?: number) => {
      switch (cols) {
        case 1:
          return "md:grid-cols-1";
        case 2:
          return "md:grid-cols-2";
        case 3:
          return "md:grid-cols-3";
        case 4:
          return "md:grid-cols-4";
        case 5:
          return "md:grid-cols-5";
        case 6:
          return "md:grid-cols-6";
        default:
          return "";
      }
    };

    const getLgGridCols = (cols?: number) => {
      switch (cols) {
        case 1:
          return "lg:grid-cols-1";
        case 2:
          return "lg:grid-cols-2";
        case 3:
          return "lg:grid-cols-3";
        case 4:
          return "lg:grid-cols-4";
        case 5:
          return "lg:grid-cols-5";
        case 6:
          return "lg:grid-cols-6";
        default:
          return "";
      }
    };

    const classes = [
      baseClass,
      getGridCols(columns.base),
      getSmGridCols(columns.sm),
      getMdGridCols(columns.md),
      getLgGridCols(columns.lg),
    ].filter(Boolean);

    return classes.join(" ");
  }, [columns]);

  const defaultSkeleton = () => (
    <div className="rounded-lg border bg-muted/40 p-4">
      <div className="mb-2">
        <Skeleton className="h-[20px] w-24" />
      </div>
      <div className="mb-2">
        <Skeleton className="h-[30px] w-28" />
      </div>
      <div className="flex flex-col gap-1">
        <Skeleton className="h-[14px] w-full max-w-[160px]" />
      </div>
    </div>
  );

  if (isError) {
    return (
      <div
        className={cn("py-6 text-center text-sm text-destructive", className)}
      >
        {errorMessage}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={cn(gridClasses, className)}>
        {skeletonItems.map((i) => (
          <React.Fragment key={i}>
            {renderSkeleton ? renderSkeleton() : defaultSkeleton()}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (!displayData.length) {
    return (
      <div
        className={cn(
          "py-6 text-center text-sm text-muted-foreground",
          className
        )}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn(gridClasses, className)}>
      {displayData.map((item, index) => (
        <React.Fragment key={index}>
          {renderCard({ item, index })}
        </React.Fragment>
      ))}
    </div>
  );
}
