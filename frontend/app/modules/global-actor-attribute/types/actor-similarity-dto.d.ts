export interface ActorSimilarityDto {
  actor1?: string | null;
  actor2?: string | null;
  a1AttackTypes?: number | null;
  a2AttackTypes?: number | null;
  a1Ports?: number | null;
  a2Ports?: number | null;
  a1Malware?: number | null;
  a2Malware?: number | null;
  commonAttackTypes?: number | null;
  commonPorts?: number | null;
  commonMalware?: number | null;
  similarityScore?: number | null;
}
