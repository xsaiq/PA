import * as React from "react";
import {
  AudioWaveform,
  Bot,
  Command,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";
import { SidebarGroup } from "~/modules/shared/components/sidebars/sidebar";
import { TeamSwitcher } from "~/modules/shared/components/sidebars/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "~/modules/shared/components/sidebars/sidebar";
import { AppLogo } from "~/shared/components/logos/app-logo";
import { CollapseSidebarMenu } from "~/modules/shared/components/sidebars/collapse-sidebar-menu";
import { RootSidebarMenu } from "~/modules/shared/components/sidebars/root-sidebar-menu";
import { useAccessiblePageGroups } from "../hooks/use-accessible-page-groups";
import type { PageGroupDto } from "../types/page-group-dto";

const iconMap: Record<string, React.ComponentType<any>> = {
  users: GalleryVerticalEnd,
  "users-cog": AudioWaveform,
  database: PieChart,
  activity: Settings2,
  settings: Settings2,
  key: Command,
  globe: Map,
  shield: Bot,
  dashboard: SquareTerminal,
};

export function AppSidebar() {
  const { data: accessibleGroups } = useAccessiblePageGroups();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex h-12 items-center gap-2 px-2">
          <div className="flex aspect-square w-20 h-6 items-center justify-center rounded-lg">
            <AppLogo size="sm" variant="dark" showLabel={false} />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {accessibleGroups && (
            <>
              {accessibleGroups
                .filter((group: PageGroupDto) => group.code.startsWith("2.1"))
                .map((group: PageGroupDto) => (
                  <RootSidebarMenu key={group.code} pages={group.pages} />
                ))}
              {accessibleGroups
                .filter((group: PageGroupDto) => !group.code.startsWith("2.1"))
                .map((group: PageGroupDto) => (
                  <CollapseSidebarMenu
                    key={group.name}
                    group={group}
                    iconMap={iconMap}
                  />
                ))}
            </>
          )}
        </SidebarGroup>
        {/* You can keep NavProjects/TeamSwitcher as needed, or make them dynamic too */}
      </SidebarContent>
      <SidebarFooter>
        <TeamSwitcher teams={[]} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
