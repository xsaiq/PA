import type { ActivityTimelinePoint } from "./activity-timeline-point";

// ApiClient already unwraps the response wrapper; DTO here represents the
// inner payload type (array of timeline points).
export type ActivityTimelineDto = ActivityTimelinePoint[];
