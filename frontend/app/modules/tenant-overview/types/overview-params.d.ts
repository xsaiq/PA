export interface OverviewTimeRangeParams {
  startTime?: string; // ISO or url-encoded date-time
  endTime?: string;
}

/** Activity timeline params allow optional time range (component may only pass interval) */
export interface ActivityTimelineParams
  extends Partial<OverviewTimeRangeParams> {
  /** Interval expressed as HH:MM:SS (e.g. "01:00:00") */
  interval?: string;
}
