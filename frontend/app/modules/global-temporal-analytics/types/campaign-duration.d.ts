export interface CampaignDuration {
    sourceIp: string;
    country: string;
    totalEvents: number;
    campaignDurationHours: number;
    eventsPerHour: number;
    campaignStart: string; // ISO date-time
    campaignEnd: string; // ISO date-time
}