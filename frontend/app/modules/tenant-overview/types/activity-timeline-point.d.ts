export interface ActivityTimelinePoint {
  /** ISO timestamp string for the point */
  time: string;
  /** Number of threat events at this time */
  threatEvents: number;
}
