"use client";

import * as React from "react";
import { DataTable } from "~/modules/shared/components/tables/data-table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import { useCampaignDuration } from "../hooks/use-temporal-analytics";
import type { TemporalTableChartProps } from "../types/chart-props";
import type { CampaignDuration } from "../types/campaign-duration";
import type { UseQueryResult } from "@tanstack/react-query";
import type { CampaignDurationDto } from "../types";

export default function CampaignDurationChart({
  params,
  className,
  title = "Campaign Duration Analysis",
  maxItems = 10,
  showPagination = true,
}: TemporalTableChartProps) {
  const q = useCampaignDuration(params) as UseQueryResult<CampaignDurationDto>;
  const { data: campaignData, isLoading, isError } = q;

  const columns = React.useMemo(
    () => [
      {
        key: "sourceIp",
        header: "Source IP",
        render: (item: CampaignDuration) => item.sourceIp,
        skeleton: () => <Skeleton className="h-4 w-24" />,
      },
      {
        key: "country",
        header: "Country",
        render: (item: CampaignDuration) => item.country,
        skeleton: () => <Skeleton className="h-4 w-20" />,
      },
      {
        key: "totalEvents",
        header: "Total Events",
        render: (item: CampaignDuration) =>
          new Intl.NumberFormat().format(item.totalEvents),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "campaignDurationHours",
        header: "Duration (Hours)",
        render: (item: CampaignDuration) =>
          item.campaignDurationHours.toFixed(2),
        skeleton: () => <Skeleton className="h-4 w-16 mx-auto" />,
      },
      {
        key: "eventsPerHour",
        header: "Events/Hour",
        render: (item: CampaignDuration) => item.eventsPerHour.toFixed(2),
        skeleton: () => <Skeleton className="h-4 w-12 mx-auto" />,
      },
    ],
    []
  );

  return (
    <DataTable
      title={title}
      data={campaignData || []}
      columns={columns}
      isLoading={isLoading}
      showLimitSelector={false}
      emptyMessage="No campaign data available"
      errorMessage="Failed to load campaign duration data"
      className={className}
    />
  );
}
