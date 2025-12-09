export interface IncidentSummaryDto {
  sourceIP?: string | null;
  sourceCountry?: string | null;
  incidentType?: string | null;
  eventCount?: number | null;
  firstDetected?: string | null; // date-time
  lastActivity?: string | null; // date-time
  durationHours?: number | null;
  severity?: string | null;
  status?: string | null;
  priority?: number | null;
}
