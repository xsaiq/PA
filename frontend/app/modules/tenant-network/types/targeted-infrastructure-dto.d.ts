export interface TargetedInfrastructureDto {
  targetIp?: string | null;
  attacksReceived?: number | null;
  uniqueAttackers?: number | null;
  portsAttacked?: number | null;
  attackTypes?: number | null;
  firstAttack?: string | null;
  lastAttack?: string | null;
}
