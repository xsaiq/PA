export interface HighRiskSourceIp {
  sourceIp: string;
  events: number;
  categories: number;
  lastSeen: string; // ISO datetime
}
