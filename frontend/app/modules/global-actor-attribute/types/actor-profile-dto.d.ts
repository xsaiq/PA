export interface ActorProfileDto {
  actorIp?: string | null;
  originCountry?: string | null;
  asn?: string | null;
  totalAttacks?: number | null;
  portsTargeted?: number | null;
  attackTypes?: number | null;
  uniqueTargets?: number | null;
  malwareUsed?: number | null;
  campaignDurationDays?: number | null;
  actorThreatScore?: number | null;
  firstSeen?: string | null; // date-time
  lastSeen?: string | null; // date-time
}
