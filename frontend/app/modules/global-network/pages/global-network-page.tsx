import { useMemo } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { globalNetworkKeys } from "~/modules/global-network/hooks/use-global-network";
import AsnNetwork from "../components/asn-network";
import CriticalPortTimeline from "../components/critical-port-timeline";
import HighRiskIps from "../components/high-risk-ips";
import MostTargetedPorts from "../components/most-targeted-ports";
import ProtocolDistribution from "../components/protocol-distribution";
import ProtocolTrends from "../components/protocol-trends";
import TargetedInfrastructure from "../components/targeted-infrastructure";
import { AiChatSidebarToggle } from "~/modules/global-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function GlobalNetworkPage() {
  const { params } = useTimeRange();
  const rootKey = useMemo(() => globalNetworkKeys.all, []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Threat Network</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[rootKey]}
            loadingKeys={[rootKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <CriticalPortTimeline className="col-span-12" />
        <AsnNetwork className="col-span-7" />
        <HighRiskIps className="col-span-5" />
        <TargetedInfrastructure className="col-span-5" />
        <MostTargetedPorts className="col-span-7" />
        <ProtocolTrends className="col-span-9" />
        <ProtocolDistribution className="col-span-3" />
      </div>
    </div>
  );
}
