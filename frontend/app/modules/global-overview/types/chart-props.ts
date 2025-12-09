import type { OverviewTimeRangeParams } from "./overview-params";

/**
 * Base props interface for all overview chart components
 */
export interface BaseChartProps {
    /** Query parameters for data filtering */
    params?: OverviewTimeRangeParams;
    /** CSS class name for styling */
    className?: string;
    /** Chart title (optional, each component has its own default) */
    title?: string;
}

/**
 * Props for charts that support limit selection
 */
export interface ChartPropsWithLimit extends BaseChartProps {
    /** Whether to show the limit selector dropdown */
    showLimitSelector?: boolean;
}

/**
 * Props for charts that support height customization
 */
export interface ChartPropsWithHeight extends BaseChartProps {
    /** Chart height in pixels */
    height?: number;
}

/**
 * Props for charts that support both limit selection and height customization
 */
export interface ChartPropsWithLimitAndHeight extends BaseChartProps {
    /** Whether to show the limit selector dropdown */
    showLimitSelector?: boolean;
    /** Chart height in pixels */
    height?: number;
}

/**
 * Props for timeline charts with interval selection
 */
export interface TimelineChartProps extends ChartPropsWithHeight {
    /** Whether to show the interval selector dropdown */
    showIntervalSelector?: boolean;
    /** Stroke color for the timeline */
    strokeColor?: string;
    /** Gradient ID for the fill */
    gradientId?: string;
}

/**
 * Props for metrics grid components
 */
export interface MetricsChartProps extends BaseChartProps {
    /** Maximum number of items to display */
    maxItems?: number;
}