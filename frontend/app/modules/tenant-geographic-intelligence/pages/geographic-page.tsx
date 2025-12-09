"use client";

import * as React from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { tenantGeographicKeys } from "../hooks/use-geographic";
import TopCountriesCategoryTrend from "../components/top-countries-category-trend";
import CountryAsnCorrelation from "../components/country-asn-correlation";
import CountryAttackTrends from "../components/country-attack-trends";
import CountryRankings from "../components/country-rankings";
import CrossBorderFlows from "../components/cross-border-flows";
import RegionalTimeActivity from "../components/regional-time-activity";
import { AiChatSidebarToggle } from "~/modules/tenant-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function GeographicPage() {
  const { params } = useTimeRange();
  const rootKey = React.useMemo(() => tenantGeographicKeys.all, []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Geographic Intelligence</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[rootKey]}
            loadingKeys={[rootKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <TopCountriesCategoryTrend className="col-span-12" />
        <CountryAsnCorrelation className="col-span-7" />
        <CountryRankings className="col-span-5" />
        <CountryAttackTrends className="col-span-12" />
        <CrossBorderFlows className="col-span-5" />
        <RegionalTimeActivity className="col-span-7" />
      </div>
    </div>
  );
}
