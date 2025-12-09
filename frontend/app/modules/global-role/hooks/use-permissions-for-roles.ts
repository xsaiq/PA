import { useMemo } from "react";
import { usePermissionsList } from "~/modules/global-permission/hooks";
import type { PermissionDto } from "~/modules/global-permission/types";

export interface PermissionsByResource {
  resourceId: string;
  resourceCode: string;
  resourceName: string;
  resourceDescription: string;
  actions: Array<{
    actionId: string;
    actionCode: string;
    actionName: string;
    actionDescription: string;
    permissionId: string;
  }>;
}

export function usePermissionsForRoles() {
  const { data: permissions, isLoading, error } = usePermissionsList();

  const permissionsByResource = useMemo(() => {
    if (!permissions) return [];

    const resourceMap = new Map<string, PermissionsByResource>();

    permissions.forEach((permission: PermissionDto) => {
      const resourceId = permission.resourceId;

      if (!resourceMap.has(resourceId)) {
        resourceMap.set(resourceId, {
          resourceId: resourceId,
          resourceCode: permission.resourceCode,
          resourceName: permission.resource.name,
          resourceDescription: permission.resource.description,
          actions: [],
        });
      }

      const resource = resourceMap.get(resourceId)!;
      resource.actions.push({
        actionId: permission.actionId,
        actionCode: permission.actionCode,
        actionName: permission.action.name,
        actionDescription: permission.action.description,
        permissionId: permission.id!,
      });
    });

    // Sort resources by name and actions by name within each resource
    return Array.from(resourceMap.values())
      .sort((a, b) => a.resourceName.localeCompare(b.resourceName))
      .map((resource) => ({
        ...resource,
        actions: resource.actions.sort((a, b) =>
          a.actionName.localeCompare(b.actionName)
        ),
      }));
  }, [permissions]);

  return {
    permissionsByResource,
    allPermissions: permissions || [],
    isLoading,
    error,
  };
}

export function useSelectedPermissions(selectedPermissionIds: string[]) {
  const { allPermissions } = usePermissionsForRoles();

  return useMemo(() => {
    return allPermissions.filter((permission) =>
      selectedPermissionIds.includes(permission.id!)
    );
  }, [allPermissions, selectedPermissionIds]);
}
