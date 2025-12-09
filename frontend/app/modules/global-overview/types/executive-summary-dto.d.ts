import type { ExecutiveSummaryMetric } from "./executive-summary-metric";

// ApiClient already unwraps the response wrapper; DTO here represents the
// inner payload type (array of metrics).
export type ExecutiveSummaryDto = ExecutiveSummaryMetric[];
