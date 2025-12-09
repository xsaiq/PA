export interface HighRiskIpDto {
  ipAddress?: string | null;
  totalAttacks?: number | null;
  portsTargeted?: number | null;
  attackTypes?: number | null;
  protocolsUsed?: number | null;
  attackScore?: number | null;
  firstSeen?: string | null;
  lastSeen?: string | null;
}
