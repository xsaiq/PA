"use client";

import { useMemo } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { tenantIncidentResponseKeys } from "~/modules/tenant-incident-response/hooks/use-tenant-incident-response";
import ActiveIncidents from "../components/active-incidents";
import ResponseTimeMetrics from "../components/response-time-metrics";
import SeverityDistribution from "../components/severity-distribution";
import { AiChatSidebarToggle } from "~/modules/tenant-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function IncidentResponsePage() {
  const { params } = useTimeRange();
  const rootKey = useMemo(() => tenantIncidentResponseKeys.all, []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Incident Response</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[rootKey]}
            loadingKeys={[rootKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <ResponseTimeMetrics className="col-span-8" />
        <SeverityDistribution className="col-span-4" />
        <ActiveIncidents className="col-span-12" />
      </div>
    </div>
  );
}
