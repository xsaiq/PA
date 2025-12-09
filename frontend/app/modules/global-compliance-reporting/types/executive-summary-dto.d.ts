export type ExecutiveSummaryDto = {
  period: string;
  totalThreats?: number;
  uniqueSources?: number;
  countriesAffected?: number;
  attackCategories?: number;
  portsTargeted?: number;
  avgSeverity?: number;
  growthRate?: number;
  threatLevel?: string;
};
