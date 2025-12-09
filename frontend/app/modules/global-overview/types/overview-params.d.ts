export interface OverviewTimeRangeParams {
  startTime?: string; // ISO or url-encoded date-time
  endTime?: string;
}

export interface ActivityTimelineParams extends OverviewTimeRangeParams {
  /**
   * Interval expressed as HH:MM:SS (e.g. "01:00:00")
   */
  interval?: string;
}
