"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import { Card, CardHeader, CardTitle, CardContent } from "../cards/card";
import { Skeleton } from "../skeletons/skeleton";

export interface HeatmapDataPoint {
  x: string | number; // X-axis value (e.g., hour)
  y: string; // Y-axis value (e.g., category)
  value: number; // Intensity value
  [key: string]: string | number | undefined; // Additional data for tooltips
}

export interface HeatmapChartProps {
  data?: HeatmapDataPoint[];
  isLoading?: boolean;
  isError?: boolean;
  className?: string;
  title?: string;
  emptyMessage?: string;
  errorMessage?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  // colorScheme can be a preset name (blue/green/...) or a CSS chart variable name like "chart-1" or a full CSS var string "var(--chart-1)".
  colorScheme?: "blue" | "green" | "red" | "purple" | "orange" | string;
  height?: number;
  tooltipFormatter?: (point: any) => React.ReactNode;
}

const colorSchemes = {
  blue: {
    low: "bg-blue-50 hover:bg-blue-100",
    medium: "bg-blue-200 hover:bg-blue-300",
    high: "bg-blue-400 hover:bg-blue-500 text-white",
    intense: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  green: {
    low: "bg-green-50 hover:bg-green-100",
    medium: "bg-green-200 hover:bg-green-300",
    high: "bg-green-400 hover:bg-green-500 text-white",
    intense: "bg-green-600 hover:bg-green-700 text-white",
  },
  red: {
    low: "bg-red-50 hover:bg-red-100",
    medium: "bg-red-200 hover:bg-red-300",
    high: "bg-red-400 hover:bg-red-500 text-white",
    intense: "bg-red-600 hover:bg-red-700 text-white",
  },
  purple: {
    low: "bg-purple-50 hover:bg-purple-100",
    medium: "bg-purple-200 hover:bg-purple-300",
    high: "bg-purple-400 hover:bg-purple-500 text-white",
    intense: "bg-purple-600 hover:bg-purple-700 text-white",
  },
  orange: {
    low: "bg-orange-50 hover:bg-orange-100",
    medium: "bg-orange-200 hover:bg-orange-300",
    high: "bg-orange-400 hover:bg-orange-500 text-white",
    intense: "bg-orange-600 hover:bg-orange-700 text-white",
  },
};

export function HeatmapChart({
  data,
  isLoading = false,
  isError = false,
  className,
  title = "Heatmap",
  emptyMessage = "No data available",
  errorMessage = "Failed to load data",
  xAxisLabel,
  yAxisLabel,
  colorScheme = "red",
  height = 400,
  tooltipFormatter,
}: HeatmapChartProps) {
  // adaptive height (uses prop `height` when provided)
  // Transform data for CSS Grid heatmap
  const { xValues, yValues, dataMap, maxValue } = React.useMemo(() => {
    if (!data || data.length === 0) {
      return { xValues: [], yValues: [], dataMap: new Map(), maxValue: 0 };
    }

    const xSet = new Set<string>();
    const ySet = new Set<string>();
    const map = new Map<string, HeatmapDataPoint>();
    let max = 0;

    data.forEach((point) => {
      const xStr = String(point.x);
      const yStr = String(point.y);
      xSet.add(xStr);
      ySet.add(yStr);
      map.set(`${xStr}-${yStr}`, point);
      max = Math.max(max, point.value);
    });

    // Sort X values (hours 0-23)
    const sortedX = Array.from(xSet).sort((a, b) => {
      const numA = Number(a);
      const numB = Number(b);
      if (!isNaN(numA) && !isNaN(numB)) {
        return numA - numB;
      }
      return a.localeCompare(b);
    });

    // Sort Y values (categories alphabetically)
    const sortedY = Array.from(ySet).sort();

    return {
      xValues: sortedX,
      yValues: sortedY,
      dataMap: map,
      maxValue: max,
    };
  }, [data]);

  // Get color intensity based on value
  // Compute inline style and text color based on intensity using a base color.
  const normalizeColor = React.useCallback((scheme: string) => {
    if (!scheme) return "var(--chart-1)";
    const trimmed = scheme.trim();
    if (trimmed.startsWith("var(")) return trimmed;
    // if passed like 'chart-1' -> convert to var(--chart-1)
    if (/^[a-z0-9\-]+$/i.test(trimmed)) return `var(--${trimmed})`;
    // fallback to presets by mapping to a default CSS variable
    return trimmed;
  }, []);

  const baseColorVar = normalizeColor(colorScheme as string);

  const getCellStyle = React.useCallback(
    (value: number) => {
      const intensity = maxValue === 0 ? 0 : value / maxValue;
      // scale opacity between 0.12 and 1
      const opacity = Math.min(1, Math.max(0.12, intensity));
      const style: React.CSSProperties = {
        backgroundColor: baseColorVar,
        opacity,
      } as React.CSSProperties;

      const isHigh = intensity >= 0.75;

      return { style, isHigh };
    },
    [maxValue, baseColorVar]
  );

  // Tooltip state
  const [tooltip, setTooltip] = React.useState<{
    visible: boolean;
    x: number;
    y: number;
    content: React.ReactNode;
  }>({ visible: false, x: 0, y: 0, content: null });

  const hasData = data && data.length > 0;
  // measure container height so the grid can size to real available space
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = React.useState<number | null>(
    null
  );
  const [containerWidth, setContainerWidth] = React.useState<number | null>(
    null
  );
  const [viewportHeight, setViewportHeight] = React.useState<number | null>(
    typeof window !== "undefined" ? window.innerHeight : null
  );

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        setContainerHeight(rect.height);
        setContainerWidth(rect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onResize = () => setViewportHeight(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // compute adaptive height based on container width and viewport when no explicit height is provided
  const adaptiveHeight = React.useMemo(() => {
    const minH = 200;
    const maxH = viewportHeight
      ? Math.max(300, Math.floor(viewportHeight * 0.6))
      : 800;
    if (containerWidth) {
      // use a fraction of available width to keep aspect reasonable
      const wBased = Math.max(minH, Math.floor(containerWidth * 0.45));
      return Math.min(maxH, wBased);
    }
    return Math.min(maxH, Math.max(minH, 360));
  }, [containerWidth, viewportHeight]);

  const effectiveHeight = React.useMemo(() => {
    // priority: explicit prop height -> adaptive
    return typeof height === "number" ? height : adaptiveHeight;
  }, [height, adaptiveHeight]);

  // compute dynamic cell size so heatmap fits the measured or provided height
  const { rowsCount, colsCount, cellSize, gridMaxHeight } =
    React.useMemo(() => {
      const rows = yValues.length || 7;
      const cols = xValues.length || 12;

      // reserved space for x headers and paddings (approximation)
      const reserved = 80; // px reserved for labels/headers (left labels + header)

      // prefer measured container height, fallback to provided height or 400
      const baseHeight = containerHeight ?? height ?? 400;

      // available height for the grid area using measured container height
      const availableHeight = Math.max(80, baseHeight - reserved);

      // available width for the grid (subtract left Y labels and some padding)
      const leftLabel = 80; // px
      const availableWidth = Math.max(
        200,
        (containerWidth ?? 800) - leftLabel - 24 // padding
      );

      // compute candidate cell sizes from width and height
      const sizeFromHeight = Math.floor(availableHeight / rows);
      const sizeFromWidth = Math.floor(availableWidth / cols);

      // prefer the larger cell size so cells don't get crushed; clamp to sensible bounds
      const rawSize = Math.max(sizeFromHeight, sizeFromWidth);
      // increase minimum so values/text fit better
      const size = Math.max(12, Math.min(36, Math.floor(rawSize)));

      // limit number of visible rows to avoid very tall grids; let extra rows be scrollable
      const visibleRows = Math.min(rows, 7);

      // grid height based on visible rows + header (x-axis labels) spacing
      const headerH = 28; // approximate header height
      const gridH = visibleRows * size + headerH;

      // cap grid height to a fraction of the viewport so it doesn't force page scroll (fallback)
      const maxViewport = viewportHeight
        ? Math.max(200, Math.floor(viewportHeight * 0.6))
        : Infinity;
      const cappedGridH = Math.min(gridH, maxViewport);

      return {
        rowsCount: rows,
        colsCount: cols,
        cellSize: size,
        gridMaxHeight: cappedGridH,
      };
    }, [yValues.length, xValues.length, height, containerHeight]);

  // fixed left label width (left-aligned layout)
  const LEFT_LABEL = 80; // px reserved for Y labels (matches per-row .w-20)

  if (isError) {
    return (
      <Card
        className={cn(
          "flex flex-col from-primary/5 to-card bg-gradient-to-t p-3 gap-3",
          className
        )}
      >
        <CardHeader className="p-0 gap-0">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <div className="w-full grid place-items-center">
            <span className="text-sm text-destructive">{errorMessage}</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "flex flex-col from-primary/5 to-card bg-gradient-to-t p-3 gap-3",
        className
      )}
    >
      <CardHeader className="p-0 gap-0 flex items-start justify-between">
        <CardTitle>{title}</CardTitle>

        {/* header actions (none) */}
      </CardHeader>
      <CardContent
        ref={containerRef}
        className="flex-1 min-h-0 p-0"
        style={{
          height: effectiveHeight,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {isLoading ? (
          <div className="w-full rounded">
            {/* Heatmap-style loading skeleton: left y labels + grid cells + x headers */}
            <div className="mb-3">
              <Skeleton className="h-6 w-48" />
            </div>
            <div className="flex">
              {/* Y labels column */}
              <div className="w-20 pr-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="mb-1.5">
                    <Skeleton className="h-4 w-full" />
                  </div>
                ))}
              </div>

              {/* Grid */}
              <div className="flex-1 overflow-auto">
                {/* x headers preview */}
                <div className="flex mb-1" style={{ paddingLeft: LEFT_LABEL }}>
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="flex-1 text-center">
                      <Skeleton className="h-3 w-full" />
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  {Array.from({ length: 7 }).map((_, r) => (
                    <div key={r} className="flex items-center">
                      <div className="flex-1 grid grid-cols-12 gap-1">
                        {Array.from({ length: 12 }).map((_, c) => (
                          <div key={c} className="h-6 rounded-sm">
                            <Skeleton className="h-6 w-full rounded-sm" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : !hasData ? (
          <div className="w-full grid place-items-center" style={{ height }}>
            <span className="text-sm text-muted-foreground">
              {emptyMessage}
            </span>
          </div>
        ) : (
          <div
            className="relative w-full overflow-x-auto flex-1"
            style={{
              // let this wrapper fill CardContent and handle scrolling
              flex: 1,
              // left-align the combined Y-label + grid block
              paddingLeft: 0,
              // prefer overlay scrollbars when supported so they don't take layout space
              // cast to any to satisfy TS for uncommon 'overlay' value
              overflowY:
                typeof window !== "undefined" &&
                "overlay" in document.documentElement.style
                  ? ("overlay" as any)
                  : ("auto" as any),
              paddingRight: 0,
              boxSizing: "border-box",
              // try to keep stable gutter where supported
              scrollbarGutter: "stable both-edges",
            }}
          >
            {/* Axis Labels */}
            <div className="flex flex-col">
              {/* X-axis label */}
              {xAxisLabel && (
                <div className="text-center text-xs font-medium text-muted-foreground mb-1">
                  {xAxisLabel}
                </div>
              )}

              <div className="flex flex-1">
                {/* Y-axis label */}
                {yAxisLabel && (
                  <div className="flex items-center mr-2">
                    <div className="text-xs font-medium text-muted-foreground transform -rotate-90 whitespace-nowrap">
                      {yAxisLabel}
                    </div>
                  </div>
                )}

                {/* Heatmap Grid */}
                <div className="flex-1 min-w-0" style={{ minHeight: 0 }}>
                  {/* X-axis headers (fixed column widths) */}
                  <div
                    className="mb-0.5"
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${colsCount}, ${cellSize}px)`,
                      gap: 4,
                      marginLeft: LEFT_LABEL,
                    }}
                  >
                    {xValues.map((x) => (
                      <div
                        key={x}
                        className="text-xs text-center text-muted-foreground font-medium"
                        style={{ width: cellSize }}
                      >
                        {x}
                      </div>
                    ))}
                  </div>

                  {/* Heatmap rows */}
                  <div className="space-y-0.5">
                    {yValues.map((y) => (
                      <div key={y} className="flex items-center">
                        {/* Y-axis label */}
                        <div className="w-20 text-xs text-right text-muted-foreground font-medium pr-0.5 truncate">
                          {y}
                        </div>

                        {/* Data cells as fixed-width grid */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: `repeat(${colsCount}, ${cellSize}px)`,
                            gap: 4,
                            alignItems: "stretch",
                            // allow the grid to be its intrinsic size but not force the parent to expand
                            minWidth: colsCount * cellSize,
                            width: "auto",
                          }}
                        >
                          {xValues.map((x) => {
                            const point = dataMap.get(`${x}-${y}`);
                            const value = point?.value || 0;
                            const { style: cellStyle, isHigh } =
                              getCellStyle(value);

                            const mergedStyle: React.CSSProperties = {
                              ...cellStyle,
                              height: cellSize,
                              minHeight: cellSize,
                              width: cellSize,
                              minWidth: cellSize,
                            };

                            return (
                              <div
                                key={`${x}-${y}`}
                                className={cn(
                                  "flex-1 min-w-6 rounded-sm cursor-pointer transition-all duration-200 flex items-center justify-center text-xs font-medium border border-border/10",
                                  isHigh ? "text-white" : ""
                                )}
                                style={mergedStyle}
                                onMouseEnter={(e) => {
                                  const rect =
                                    e.currentTarget.getBoundingClientRect();
                                  const content =
                                    tooltipFormatter && point ? (
                                      tooltipFormatter(point)
                                    ) : (
                                      <div>
                                        <div className="font-semibold">
                                          {y} at {x}:00
                                        </div>
                                        <div>
                                          Events: {value.toLocaleString()}
                                        </div>
                                      </div>
                                    );

                                  setTooltip({
                                    visible: true,
                                    x: rect.left + rect.width / 2,
                                    y: rect.top - 10,
                                    content,
                                  });
                                }}
                                onMouseLeave={() => {
                                  setTooltip((prev) => ({
                                    ...prev,
                                    visible: false,
                                  }));
                                }}
                              >
                                {/* Optional: show values for high intensity cells */}
                                {value > maxValue * 0.7 && value > 0 && (
                                  <span className="text-xs">
                                    {value > 999
                                      ? `${(value / 1000).toFixed(1)}k`
                                      : value}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Tooltip */}
            {tooltip.visible && (
              <div
                className="fixed z-50 bg-background border rounded-lg shadow-lg p-3 text-sm pointer-events-none"
                style={{
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: "translate(-50%, -100%)",
                }}
              >
                {tooltip.content}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
