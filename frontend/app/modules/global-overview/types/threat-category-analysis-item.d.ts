export interface ThreatCategoryAnalysisItem {
  category: string;
  totalEvents: number;
  uniqueIps: number;
  countries: number;
  firstSeen: string; // ISO timestamp
  lastSeen: string; // ISO timestamp
}
