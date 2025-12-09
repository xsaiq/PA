import { useMemo } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { overviewKeys } from "~/modules/tenant-overview/hooks/use-overview";
import ExecutiveSummaryChart from "~/modules/tenant-overview/components/executive-summary-chart";
import ActivityTimelineChart from "~/modules/tenant-overview/components/activity-timeline-chart";
import TopThreatCategoriesChart from "~/modules/tenant-overview/components/top-threat-categories-chart";
import TopSourceCountriesChart from "~/modules/tenant-overview/components/top-source-countries-chart";
import ProtocolDistributionChart from "~/modules/tenant-overview/components/protocol-distribution-chart";
import TopTargetedPortsChart from "~/modules/tenant-overview/components/top-targeted-ports-chart";
import HighRiskSourceIpsChart from "~/modules/tenant-overview/components/high-risk-source-ips-chart";
import ThreatCategoryAnalysisChart from "~/modules/tenant-overview/components/threat-category-analysis-chart";
import { AiChatSidebarToggle } from "~/modules/tenant-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function TenantOverviewPage() {
  const { params } = useTimeRange();

  const overviewAllKey = useMemo(() => overviewKeys.all(), []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Tenant Overview</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[overviewAllKey]}
            loadingKeys={[overviewAllKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <ExecutiveSummaryChart params={params} className="col-span-12" />
        <ActivityTimelineChart params={params} className="col-span-12" />
        <TopThreatCategoriesChart params={params} className="col-span-3" />
        <TopSourceCountriesChart params={params} className="col-span-6" />
        <ProtocolDistributionChart params={params} className="col-span-3" />
        <HighRiskSourceIpsChart params={params} className="col-span-6" />
        <TopTargetedPortsChart params={params} className="col-span-6" />
        <ThreatCategoryAnalysisChart params={params} className="col-span-12" />
      </div>
    </div>
  );
}
