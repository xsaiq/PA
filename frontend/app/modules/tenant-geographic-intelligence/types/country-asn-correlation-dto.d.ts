export type CountryAsnCorrelationDto = {
  country?: string;
  asn?: string | number;
  asnDescription?: string;
  events?: number;
  uniqueIps?: number;
  categories?: number;
};
