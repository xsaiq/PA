import React from "react";
import { Badge } from "~/modules/shared/components/badges/badge";
import { ScrollArea } from "~/modules/shared/components/scrolls/scroll-area";
import {
  Shield,
  Key,
  FolderOpen,
  FileText,
  Users,
  Settings,
  Database,
  Globe,
  Lock,
  Unlock,
  Eye,
  Edit,
  Trash2,
  Plus,
} from "lucide-react";
import type { RoleDto } from "../types/role-dto";
import type { PermissionDto } from "~/modules/global-permission/types";

interface RoleDetailContentProps {
  role: RoleDto;
}

// Helper function to get icon for action
const getActionIcon = (actionName: string) => {
  const name = actionName.toLowerCase();
  if (name.includes("create") || name.includes("add")) return Plus;
  if (name.includes("read") || name.includes("view") || name.includes("get"))
    return Eye;
  if (
    name.includes("update") ||
    name.includes("edit") ||
    name.includes("modify")
  )
    return Edit;
  if (name.includes("delete") || name.includes("remove")) return Trash2;
  if (name.includes("lock")) return Lock;
  if (name.includes("unlock")) return Unlock;
  return Key;
};

// Helper function to get icon for resource
const getResourceIcon = (resourceName: string) => {
  const name = resourceName.toLowerCase();
  if (name.includes("user") || name.includes("profile")) return Users;
  if (name.includes("role") || name.includes("permission")) return Shield;
  if (name.includes("page") || name.includes("menu")) return FileText;
  if (name.includes("setting") || name.includes("config")) return Settings;
  if (name.includes("data") || name.includes("record")) return Database;
  if (name.includes("global") || name.includes("system")) return Globe;
  return FolderOpen;
};

// Helper function to group permissions by resource
const groupPermissionsByResource = (permissions: PermissionDto[]) => {
  const grouped = permissions.reduce(
    (acc, permission) => {
      const resourceKey = permission.resource.name;
      if (!acc[resourceKey]) {
        acc[resourceKey] = {
          resource: permission.resource,
          permissions: [],
        };
      }
      acc[resourceKey].permissions.push(permission);
      return acc;
    },
    {} as Record<string, { resource: any; permissions: PermissionDto[] }>
  );

  return Object.values(grouped);
};

interface RoleDetailContentProps {
  role: RoleDto;
}

export function RoleDetailContent({ role }: RoleDetailContentProps) {
  const groupedPermissions = role.permissions
    ? groupPermissionsByResource(role.permissions)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 py-2">
      {/* Permissions Section */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 pb-1 border-b">
          <Shield className="h-4 w-4 text-blue-600" />
          <h3 className="font-semibold text-sm">
            Permissions ({role.permissions?.length || 0})
          </h3>
        </div>

        {groupedPermissions.length > 0 ? (
          <ScrollArea className="h-[240px]">
            <div className="space-y-2 pr-4">
              {groupedPermissions.map((group) => {
                const ResourceIcon = getResourceIcon(group.resource.name);
                return (
                  <div key={group.resource.name} className="space-y-1">
                    {/* Resource Header */}
                    <div className="flex items-center gap-2 bg-muted/40 p-1.5 rounded-md">
                      <ResourceIcon className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-800">
                        {group.resource.name}
                      </span>
                      <Badge variant="outline" className="text-xs ml-auto">
                        {group.permissions.length}
                      </Badge>
                    </div>

                    {/* Actions for this resource */}
                    <div className="ml-4 space-y-0.5">
                      {group.permissions.map((permission) => {
                        const ActionIcon = getActionIcon(
                          permission.action.name
                        );
                        return (
                          <div
                            key={permission.id}
                            className="flex items-center gap-2 p-1.5 rounded-sm hover:bg-muted/20"
                          >
                            <ActionIcon className="h-3 w-3 text-muted-foreground" />
                            <Badge variant="secondary" className="text-xs">
                              {permission.action.name}
                            </Badge>
                            <span className="text-xs text-muted-foreground ml-auto">
                              {permission.resourceCode}:{permission.actionCode}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground text-sm py-4">
            <Key className="h-4 w-4" />
            <span>No permissions assigned</span>
          </div>
        )}
      </div>

      {/* Accessible Page Groups Section */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 pb-1 border-b">
          <FolderOpen className="h-4 w-4 text-green-600" />
          <h3 className="font-semibold text-sm">
            Page Access ({role.accessiblePageGroups?.length || 0})
          </h3>
        </div>

        {role.accessiblePageGroups && role.accessiblePageGroups.length > 0 ? (
          <ScrollArea className="h-[240px]">
            <div className="space-y-2 pr-4">
              {role.accessiblePageGroups.map((pageGroup) => (
                <div key={pageGroup.id} className="space-y-1">
                  {/* Page Group Header */}
                  <div className="flex items-center gap-2 bg-muted/40 p-1.5 rounded-md">
                    <Globe className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-800">
                      {pageGroup.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({pageGroup.code})
                    </span>
                    {pageGroup.pages && (
                      <Badge variant="outline" className="text-xs ml-auto">
                        {pageGroup.pages.length}
                      </Badge>
                    )}
                  </div>

                  {/* Pages in this group */}
                  {pageGroup.pages && pageGroup.pages.length > 0 && (
                    <div className="ml-4 space-y-0.5">
                      {pageGroup.pages.map((page) => (
                        <div
                          key={page.id}
                          className="flex items-center gap-2 p-1.5 rounded-sm hover:bg-muted/20"
                        >
                          <FileText className="h-3 w-3 text-muted-foreground" />
                          <Badge variant="secondary" className="text-xs">
                            {page.name}
                          </Badge>
                          {page.path && (
                            <span className="text-xs text-muted-foreground ml-auto">
                              {page.path}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex items-center gap-2 text-muted-foreground text-sm py-4">
            <FolderOpen className="h-4 w-4" />
            <span>No page groups accessible</span>
          </div>
        )}
      </div>
    </div>
  );
}
