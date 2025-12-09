import * as React from "react";
import { Link } from "react-router";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "./sidebar";
import { SquareTerminal } from "lucide-react";

interface Page {
  name: string;
  path: string;
}

interface RootSidebarMenuProps {
  pages: Page[];
}

export function RootSidebarMenu({ pages }: RootSidebarMenuProps) {
  return (
    <>
      {pages.map((page) => (
        <SidebarMenu key={page.name}>
          <SidebarMenuItem key={page.name}>
            <SidebarMenuButton asChild>
              <Link to={page.path}>
                <SquareTerminal />
                <span>{page.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      ))}
    </>
  );
}
