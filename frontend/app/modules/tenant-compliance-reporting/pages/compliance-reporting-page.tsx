import { useMemo } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import * as React from "react";
import AttackCategories from "../components/attack-categories";
import RegionalRisk from "../components/regional-risk";
import ExecutiveSummary from "../components/executive-summary";
import KpiTrend from "../components/kpi-trend";
import { tenantComplianceReportingKeys } from "../hooks/use-compliance-reporting";
import { AiChatSidebarToggle } from "~/modules/tenant-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function ComplianceReportingPage() {
  const { params } = useTimeRange();
  const rootKey = useMemo(() => tenantComplianceReportingKeys.all, []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 py-3">
        <h1 className="text-3xl font-semibold">Compliance Reporting</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[rootKey]}
            loadingKeys={[rootKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 grid-cols-12 pb-6">
        <KpiTrend className="col-span-6" />
        <AttackCategories className="col-span-6" />
        <ExecutiveSummary className="col-span-6" />
        <RegionalRisk className="col-span-6" />
      </div>
    </div>
  );
}
