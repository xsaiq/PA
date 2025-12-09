export type CountryAttackTrendPointDto = {
  time?: string;
  country?: string;
  // API uses `events` per swagger; keep `attacks` for backwards compatibility
  events?: number;
  attacks?: number;
};
