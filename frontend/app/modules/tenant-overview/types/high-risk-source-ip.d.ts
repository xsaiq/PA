export interface HighRiskSourceIpItem {
  sourceIp: string;
  events: number;
  categories?: number;
  lastSeen?: string;
}

// Backwards-compatible alias expected by some components
export type HighRiskSourceIp = HighRiskSourceIpItem;
