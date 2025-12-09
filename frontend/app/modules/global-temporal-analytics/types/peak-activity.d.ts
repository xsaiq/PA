export interface PeakActivity {
    hour: number; // 0-23
    attackCategory: string;
    totalEvents: number;
    uniqueSources: number;
    portsTargeted: number;
    avgEventsPerHour: number;
}