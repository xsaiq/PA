import { useMemo, useEffect } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { tenantTemporalKeys } from "../hooks/use-temporal-analytics";
import TwentyFourHourPatternChart from "../components/24-hour-pattern-chart";
import CampaignDurationChart from "../components/campaign-duration-chart";
import HourDayHeatmapChart from "../components/hour-day-heatmap-chart";
import MonthlyGrowthChart from "../components/monthly-growth-chart";
import PeakActivityChart from "../components/peak-activity-chart";
import TimeOfDayPatternsChart from "../components/time-of-day-patterns-chart";
import WeekdayWeekendTrendsChart from "../components/weekday-weekend-trends-chart";
import WeeklyDistributionChart from "../components/weekly-distribution-chart";
import { useParams } from "react-router";
import { useTenantIdStore } from "~/modules/tenant-auth/hooks/use-tenant-id";
import { AiChatSidebarToggle } from "~/modules/tenant-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function TemporalAnalyticsPage() {
  const { params } = useTimeRange();

  const { tenantId: tenantIdParam } = useParams();
  const { setTenantId } = useTenantIdStore();
  // set tenantId synchronously if available so child hooks see a defined tenantId
  if (typeof tenantIdParam === "string" && tenantIdParam)
    setTenantId(tenantIdParam);

  const temporalAnalyticsAllKey = useMemo(() => tenantTemporalKeys.all(), []);

  const temporalParams = useMemo(() => {
    if (!params?.startTime || !params?.endTime) return undefined;
    return {
      start: params.startTime,
      end: params.endTime,
    };
  }, [params]);

  const chartHeight = 360;

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Temporal Analytics</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[temporalAnalyticsAllKey]}
            loadingKeys={[temporalAnalyticsAllKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <TwentyFourHourPatternChart
          params={temporalParams}
          className="col-span-12"
        />
        <WeeklyDistributionChart
          params={temporalParams}
          className="col-span-3"
        />
        <HourDayHeatmapChart
          params={temporalParams}
          className="col-span-9"
          height={chartHeight}
        />
        <TimeOfDayPatternsChart
          params={temporalParams}
          className="col-span-7"
        />
        <MonthlyGrowthChart params={temporalParams} className="col-span-5" />
        <CampaignDurationChart params={temporalParams} className="col-span-5" />
        <WeekdayWeekendTrendsChart
          params={temporalParams}
          className="col-span-7"
        />
        <PeakActivityChart
          params={temporalParams}
          className="col-span-12"
          height={chartHeight}
        />
      </div>
    </div>
  );
}
