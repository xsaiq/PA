import { useMemo } from "react";
import { TimeRangeProvider } from "~/modules/shared/components/time-range/time-range-provider";
import { useTimeRange } from "~/modules/shared/hooks/use-time-range";
import { actorAttributeKeys } from "~/modules/global-actor-attribute/hooks/use-actor-attribute";
import ActorProfiles from "../components/actor-profiles";
import ActorAsns from "../components/actor-asns";
import ActorDistribution from "../components/actor-distribution";
import ActorEvolution from "../components/actor-evolution";
import ActorPersistence from "../components/actor-persistence";
import ActorActivityTimeline from "../components/actor-activity-timeline";
import ActorTtp from "../components/actor-ttp";
import ActorSimilarity from "../components/actor-similarity";
import { AiChatSidebarToggle } from "~/modules/global-ai-chat/components/ai-chat-sidebar-visibility-toggle";

export default function ActorAttributePage() {
  const { params } = useTimeRange();
  const actorAllKey = useMemo(() => actorAttributeKeys.all, []);

  return (
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <h1 className="text-3xl font-semibold">Threat Actors</h1>
        <div className="flex items-center gap-2">
          <TimeRangeProvider
            invalidateKeys={[actorAllKey]}
            loadingKeys={[actorAllKey]}
          />
          <AiChatSidebarToggle />
        </div>
      </div>

      <div className="grid gap-4 px-4 lg:px-6 grid-cols-12 pb-6">
        <ActorActivityTimeline className="col-span-12" />
        <ActorAsns className="col-span-4" />
        <ActorEvolution className="col-span-8" />
        <ActorProfiles className="col-span-9" />
        <ActorDistribution className="col-span-3" />
        <ActorPersistence className="col-span-3" />
        <ActorSimilarity className="col-span-9" />
        <ActorTtp className="col-span-12" />
      </div>
    </div>
  );
}
