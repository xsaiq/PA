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
import { SidebarGroup } from "../../shared/components/sidebars/sidebar";
import { TeamSwitcher } from "../../shared/components/sidebars/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../../shared/components/sidebars/sidebar";
import { AppLogo } from "../../shared/components/logos/app-logo";
import { CollapseSidebarMenu } from "../../shared/components/sidebars/collapse-sidebar-menu";
import { RootSidebarMenu } from "../../shared/components/sidebars/root-sidebar-menu";
import { useAccessiblePageGroups } from "../hooks";
import { useTheme } from "~/modules/shared/components/themes/theme-provider";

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
  const { theme } = useTheme();

  const logoVariant =
    theme !== "system"
      ? theme
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex h-12 items-center gap-2 px-2">
          <div className="flex aspect-square w-20 h-6 items-center justify-center rounded-lg">
            <AppLogo size="sm" variant={logoVariant} showLabel={false} />
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {accessibleGroups && (
            <>
              {accessibleGroups
                .filter((group) => group.code.startsWith("1.1"))
                .map((group) => (
                  <RootSidebarMenu key="dashboard" pages={group.pages} />
                ))}
              {accessibleGroups
                .filter((group) => !group.code.startsWith("1.1"))
                .map((group) => (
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
