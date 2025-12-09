import type { TemporalTimeRangeParams } from "./temporal-params";

/**
 * Base props interface for all temporal analytics chart components
 */
export interface BaseTemporalChartProps {
  /** Query parameters for data filtering */
  params?: TemporalTimeRangeParams;
  /** CSS class name for styling */
  className?: string;
  /** Chart title (optional, each component has its own default) */
  title?: string;
}

/**
 * Props for charts that support height customization
 */
export interface TemporalChartPropsWithHeight extends BaseTemporalChartProps {
  /** Chart height in pixels */
  height?: number;
}

/**
 * Props for timeline charts
 */
export interface TemporalTimelineChartProps
  extends TemporalChartPropsWithHeight {
  /** Stroke color for the timeline */
  strokeColor?: string;
  /** Gradient ID for the fill */
  gradientId?: string;
}

/**
 * Props for data table charts
 */
export interface TemporalTableChartProps extends BaseTemporalChartProps {
  /** Maximum number of items to display */
  maxItems?: number;
  /** Whether to show pagination */
  showPagination?: boolean;
}

/**
 * Props for heatmap charts
 */
export interface TemporalHeatmapChartProps extends BaseTemporalChartProps {
  /** Color scheme for the heatmap */
  colorScheme?: string[];
  /** Cell size in pixels */
  cellSize?: number;
  /** Optional height in pixels for heatmap charts */
  height?: number;
}

/**
 * Props for bar charts
 */
export interface TemporalBarChartProps extends TemporalChartPropsWithHeight {
  /** Whether to show values on bars */
  showValues?: boolean;
  /** Bar color */
  barColor?: string;
}
