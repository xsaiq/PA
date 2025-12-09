export interface ThreatCategoryAnalysisItem {
  category: string;
  totalEvents: number;
  uniqueIps: number;
  countries: number;
  firstSeen?: string;
  lastSeen?: string;
}
