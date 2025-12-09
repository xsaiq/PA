import React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/modules/shared/components/collapsibles/collapsible";
import { Checkbox } from "~/modules/shared/components/checkboxes/checkbox";
import { Button } from "~/modules/shared/components/buttons/button";
import { Input } from "~/modules/shared/components/inputs/input";
import { ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { cn } from "~/shared/utils";
import { ScrollArea } from "~/modules/shared/components/scrolls/scroll-area";
import {
  usePermissionsForRoles,
  type PermissionsByResource,
} from "../hooks/use-permissions-for-roles";

interface PermissionSelectorProps {
  selectedPermissionIds: string[];
  onPermissionChange: (permissionIds: string[]) => void;
  disabled?: boolean;
}

interface ResourcePermissionGroupProps {
  resource: PermissionsByResource;
  selectedPermissionIds: string[];
  onPermissionChange: (permissionIds: string[]) => void;
  disabled?: boolean;
}

function ResourcePermissionGroup({
  resource,
  selectedPermissionIds,
  onPermissionChange,
  disabled,
}: ResourcePermissionGroupProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const resourcePermissionIds = resource.actions.map(
    (action) => action.permissionId
  );
  const selectedResourcePermissions = resourcePermissionIds.filter((id) =>
    selectedPermissionIds.includes(id)
  );

  const isAllSelected =
    resourcePermissionIds.length > 0 &&
    selectedResourcePermissions.length === resourcePermissionIds.length;
  const isIndeterminate =
    selectedResourcePermissions.length > 0 &&
    selectedResourcePermissions.length < resourcePermissionIds.length;

  const handleResourceToggle = () => {
    if (isAllSelected) {
      // Unselect all permissions for this resource
      const newPermissionIds = selectedPermissionIds.filter(
        (id) => !resourcePermissionIds.includes(id)
      );
      onPermissionChange(newPermissionIds);
    } else {
      // Select all permissions for this resource
      const newPermissionIds = [
        ...selectedPermissionIds.filter(
          (id) => !resourcePermissionIds.includes(id)
        ),
        ...resourcePermissionIds,
      ];
      onPermissionChange(newPermissionIds);
    }
  };

  const handleActionToggle = (permissionId: string, checked: boolean) => {
    if (checked) {
      onPermissionChange([...selectedPermissionIds, permissionId]);
    } else {
      onPermissionChange(
        selectedPermissionIds.filter((id) => id !== permissionId)
      );
    }
  };

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="border rounded-lg bg-card"
    >
      <div className="flex items-center space-x-3 p-3 border-b">
        <Checkbox
          checked={isAllSelected}
          onCheckedChange={handleResourceToggle}
          disabled={disabled}
          className={cn(
            isIndeterminate && "data-[state=checked]:bg-primary/50"
          )}
        />
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="flex-1 justify-between h-auto p-0 text-left"
          >
            <div className="flex-1">
              <div className="font-medium text-sm">{resource.resourceName}</div>
              <div className="text-xs text-muted-foreground">
                {resource.resourceDescription}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {selectedResourcePermissions.length} of{" "}
                {resourcePermissionIds.length} selected
              </div>
            </div>
            {isOpen ? (
              <ChevronDown className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0" />
            )}
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent className="px-3 pb-3">
        <div className="space-y-2 pt-2">
          {resource.actions.map((action) => (
            <div
              key={action.permissionId}
              className="flex items-center space-x-3 pl-4"
            >
              <Checkbox
                id={action.permissionId}
                checked={selectedPermissionIds.includes(action.permissionId)}
                onCheckedChange={(checked: boolean) =>
                  handleActionToggle(action.permissionId, checked)
                }
                disabled={disabled}
              />
              <label
                htmlFor={action.permissionId}
                className="text-sm cursor-pointer flex-1"
              >
                <div className="font-medium">{action.actionName}</div>
                <div className="text-xs text-muted-foreground">
                  {action.actionDescription}
                </div>
              </label>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function PermissionSelector({
  selectedPermissionIds,
  onPermissionChange,
  disabled,
}: PermissionSelectorProps) {
  const { permissionsByResource, isLoading, error } = usePermissionsForRoles();
  const [searchValue, setSearchValue] = React.useState("");

  // Filter resources based on search
  const filteredPermissionsByResource = React.useMemo(() => {
    if (!searchValue.trim()) return permissionsByResource;

    return permissionsByResource
      .map((resource) => ({
        ...resource,
        actions: resource.actions.filter(
          (action) =>
            action.actionName
              .toLowerCase()
              .includes(searchValue.toLowerCase()) ||
            action.actionDescription
              .toLowerCase()
              .includes(searchValue.toLowerCase()) ||
            resource.resourceName
              .toLowerCase()
              .includes(searchValue.toLowerCase()) ||
            resource.resourceDescription
              .toLowerCase()
              .includes(searchValue.toLowerCase())
        ),
      }))
      .filter((resource) => resource.actions.length > 0);
  }, [permissionsByResource, searchValue]);

  // Calculate totals for all available permissions
  const totalSelected = selectedPermissionIds.length;
  const totalAvailable = permissionsByResource.reduce(
    (total, resource) => total + resource.actions.length,
    0
  );

  // Calculate totals for filtered permissions
  const filteredTotalAvailable = filteredPermissionsByResource.reduce(
    (total, resource) => total + resource.actions.length,
    0
  );

  // Handle select all / deselect all
  const handleSelectAll = () => {
    if (disabled) return;

    const allPermissionIds = permissionsByResource.flatMap((resource) =>
      resource.actions.map((action) => action.permissionId)
    );
    onPermissionChange(allPermissionIds);
  };

  const handleDeselectAll = () => {
    if (disabled) return;
    onPermissionChange([]);
  };

  const isAllSelected = totalSelected === totalAvailable && totalAvailable > 0;
  const hasAnySelected = totalSelected > 0;

  // Handle keyboard shortcuts
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      if (disabled) return;

      // Ctrl/Cmd + A: Select All
      if ((event.ctrlKey || event.metaKey) && event.key === "a") {
        event.preventDefault();
        handleSelectAll();
      }

      // Ctrl/Cmd + D: Deselect All
      if ((event.ctrlKey || event.metaKey) && event.key === "d") {
        event.preventDefault();
        handleDeselectAll();
      }

      // Escape: Clear search
      if (event.key === "Escape" && searchValue) {
        setSearchValue("");
      }
    },
    [disabled, searchValue, handleSelectAll, handleDeselectAll]
  );

  if (isLoading) {
    return (
      <div className="border rounded-md">
        <ScrollArea className="h-80 p-2">
          <div className="space-y-2">
            <div className="h-20 bg-muted animate-pulse rounded-lg" />
            <div className="h-20 bg-muted animate-pulse rounded-lg" />
            <div className="h-20 bg-muted animate-pulse rounded-lg" />
          </div>
        </ScrollArea>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Failed to load permissions</p>
        <p className="text-sm text-muted-foreground">Please try again later</p>
      </div>
    );
  }

  return (
    <div className="space-y-3" onKeyDown={handleKeyDown} tabIndex={-1}>
      {/* Header with selection count and bulk actions */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {searchValue ? (
            <>
              {filteredTotalAvailable} results found • {totalSelected} of{" "}
              {totalAvailable} permissions selected
            </>
          ) : (
            <>
              {totalSelected} of {totalAvailable} permissions selected
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSelectAll}
            disabled={disabled || isAllSelected}
            className="text-xs"
            title="Select all permissions (Ctrl+A)"
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDeselectAll}
            disabled={disabled || !hasAnySelected}
            className="text-xs"
            title="Clear all selections (Ctrl+D)"
          >
            Clear All
          </Button>
        </div>
      </div>

      {/* Search input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search permissions, resources, or actions... (Press Escape to clear)"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          disabled={disabled}
          className="pl-9 pr-9"
        />
        {searchValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSearchValue("")}
            disabled={disabled}
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0 hover:bg-muted"
            title="Clear search (Escape)"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      {/* Permissions list */}
      <div className="border rounded-md">
        <ScrollArea className="h-80 p-2">
          <div className="space-y-2">
            {filteredPermissionsByResource.length > 0 ? (
              filteredPermissionsByResource.map((resource) => (
                <ResourcePermissionGroup
                  key={resource.resourceId}
                  resource={resource}
                  selectedPermissionIds={selectedPermissionIds}
                  onPermissionChange={onPermissionChange}
                  disabled={disabled}
                />
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                {searchValue ? (
                  <>
                    <p>No permissions found for "{searchValue}"</p>
                    <p className="text-sm mt-1">
                      Try adjusting your search terms
                    </p>
                  </>
                ) : (
                  <p>No permissions available</p>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Keyboard shortcuts help */}
      <div className="text-xs text-muted-foreground text-center">
        <span className="font-mono">Ctrl+A</span> Select all •{" "}
        <span className="font-mono">Ctrl+D</span> Clear all •{" "}
        <span className="font-mono">Esc</span> Clear search
      </div>
    </div>
  );
}
<p>No permissions available</p>;
