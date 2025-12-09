import { AppSidebar } from "../components/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/shared/components/navigations/breadcrumb";
import { Separator } from "~/shared/components/separators/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "~/shared/components/sidebars/sidebar";
import {
  NavUser,
  NavUserSkeleton,
} from "~/shared/components/navigations/nav-user";
import React from "react";
import { useLocation } from "react-router";
import { useTenantId, useTenantIdStore } from "../hooks/use-tenant-id";
import { Outlet } from "react-router";
import { useUserInfo } from "../hooks/use-user-info";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "~/shared/components/resizables/resizable";
import { useAiChatSidebarVisibility } from "~/modules/tenant-ai-chat/hooks/use-ai-chat-sidebar-visibility";
import { AiChatSession } from "~/modules/tenant-ai-chat/components/ai-chat-session";

export default function DashboardMainLayout() {
  const { data: user, isLoading, error } = useUserInfo();
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(Boolean);
  const tenantIdVal = useTenantId();
  const { getTenantId } = useTenantIdStore();
  const tenantId = tenantIdVal ?? getTenantId();
  const { isOpen: aiChatVisibility } = useAiChatSidebarVisibility();

  function formatSlug(slug: string) {
    if (!slug) return "";
    return slug
      .split("-")
      .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : ""))
      .join(" ");
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={70}>
            <div className="h-screen overflow-auto">
              <header className="flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                <div className="flex items-center gap-2 px-4">
                  <SidebarTrigger className="-ml-1" />
                  <Separator
                    orientation="vertical"
                    className="mr-2 data-[orientation=vertical]:h-4"
                  />
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem className="hidden md:block">
                        <BreadcrumbLink href="/dashboard">
                          Dashboard
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      {pathnames.map((segment: string, idx: number) => {
                        const to = `/${pathnames.slice(0, idx + 1).join("/")}`;
                        const isLast = idx === pathnames.length - 1;
                        if (segment != "tenant" && segment != tenantId) {
                          return (
                            <React.Fragment key={segment}>
                              <BreadcrumbSeparator className="hidden md:block" />
                              <BreadcrumbItem>
                                {isLast ? (
                                  <BreadcrumbPage>
                                    {formatSlug(segment)}
                                  </BreadcrumbPage>
                                ) : (
                                  <BreadcrumbLink href={to}>
                                    {formatSlug(segment)}
                                  </BreadcrumbLink>
                                )}
                              </BreadcrumbItem>
                            </React.Fragment>
                          );
                        }
                      })}
                    </BreadcrumbList>
                  </Breadcrumb>
                </div>
                <div className="flex items-center pr-4">
                  {isLoading ? (
                    <NavUserSkeleton />
                  ) : (
                    <NavUser
                      user={{
                        name: user?.name ?? "Unknown",
                        email: user?.email ?? "",
                        avatar: user?.avatarUrl ?? "",
                      }}
                    />
                  )}
                </div>
              </header>

              <div className="flex flex-1 flex-col">
                <Outlet />
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          {aiChatVisibility && (
            <ResizablePanel
              defaultSize={30}
              maxSize={50}
              className="flex flex-col h-screen"
            >
              <AiChatSession
                user={{
                  name: user?.name || undefined,
                  avatarUrl: user?.avatarUrl || undefined,
                }}
              />
            </ResizablePanel>
          )}
        </ResizablePanelGroup>
      </SidebarInset>
    </SidebarProvider>
  );
}
