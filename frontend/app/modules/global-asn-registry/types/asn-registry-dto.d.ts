export interface AsnRegistryDto {
  id: string;
  number: string; // e.g. "AS10137"
  description: string;
  createdAt: string; // ISO datetime
  updatedAt?: string | null;
}
