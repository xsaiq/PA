export interface ActorEvolutionDto {
  actorIp?: string | null;
  activeDays?: number | null;
  avgEventsPerDay?: number | null;
  peakEventsPerDay?: number | null;
  avgPortsPerDay?: number | null;
  avgCategoriesPerDay?: number | null;
  eventVariance?: number | null;
}
