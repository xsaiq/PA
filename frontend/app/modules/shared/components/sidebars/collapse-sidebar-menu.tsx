import * as React from "react";
import { Link } from "react-router";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "./sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsibles/collapsible";
import { SquareTerminal, ChevronRight } from "lucide-react";
import type { PageGroupDto } from "~/modules/global-auth/types";

interface CollapseSidebarMenuProps {
  group: PageGroupDto;
  iconMap: Record<string, React.ComponentType<any>>;
}

export function CollapseSidebarMenu({
  group,
  iconMap,
}: CollapseSidebarMenuProps) {
  return (
    <SidebarMenu key={group.name}>
      <Collapsible asChild defaultOpen={true} className="group/collapsible">
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton tooltip={group.name}>
              {group.icon &&
                React.createElement(iconMap[group.icon] || SquareTerminal)}
              <span>{group.name}</span>
              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {group.pages?.map((page) =>
                page.parentId === null ? (
                  <SidebarMenuSubItem key={page.name}>
                    <SidebarMenuSubButton asChild>
                      <Link to={page.path}>
                        <span>{page.name}</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ) : null
              )}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  );
}
