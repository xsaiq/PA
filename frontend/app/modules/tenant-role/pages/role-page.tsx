import React from "react";
import type {
  RoleDto,
  CreateRoleFormValues,
  EditRoleFormValues,
} from "../types";
import { Badge } from "~/shared/components/badges/badge";
import { Button } from "~/shared/components/buttons/button";
import { Card, CardContent } from "~/shared/components/cards/card";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { CreateRoleForm } from "../components/create-role-form";
import { EditRoleForm } from "../components/edit-role-form";
import { RoleDetailContent } from "../components/role-detail-content";
import {
  useCreateTenantRole,
  useUpdateTenantRole,
  useDeleteTenantRole,
} from "../hooks/use-tenant-role";
import {
  useCreateTenantRoleForm,
  useEditTenantRoleForm,
} from "../hooks/use-tenant-role-forms";
import { useTenantRolesPaginationController } from "../hooks/use-tenant-role-pagination-controller";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";

export default function TenantRolePage() {
  const controller = useTenantRolesPaginationController();

  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedRoleForEdit, setSelectedRoleForEdit] =
    React.useState<RoleDto | null>(null);
  const [selectedRoleForDelete, setSelectedRoleForDelete] =
    React.useState<RoleDto | null>(null);

  const createRoleMutation = useCreateTenantRole();
  const updateRoleMutation = useUpdateTenantRole(selectedRoleForEdit?.id || "");
  const deleteRoleMutation = useDeleteTenantRole();

  const createForm = useCreateTenantRoleForm();
  const editForm = useEditTenantRoleForm();

  const handleEditRole = (role: RoleDto) => {
    setSelectedRoleForEdit(role);
    // reset edit form values to selected role
    editForm.reset({
      name: role.name,
      description: role.description ?? "",
      permissionIds: role.permissions?.map((p) => p.id!) ?? [],
    });
  };
  const handleDeleteRole = (role: RoleDto) => setSelectedRoleForDelete(role);

  const handleCreateRoleSubmit = async (data: CreateRoleFormValues) => {
    const payload = {
      name: data.name,
      description: data.description,
      permissionIds: data.permissionIds,
    };
    createRoleMutation.mutate(payload, {
      onSuccess: () => setCreateDialogOpen(false),
    });
  };

  const handleEditRoleSubmit = (data: EditRoleFormValues) => {
    if (!selectedRoleForEdit) return;
    const payload = {
      name: data.name,
      description: data.description,
      permissionIds: data.permissionIds,
    };
    updateRoleMutation.mutate(payload, {
      onSuccess: () => setSelectedRoleForEdit(null),
    });
  };

  const columns: Column<RoleDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "description", label: "Description", sortable: false },
    {
      key: "permissions" as keyof RoleDto,
      label: "Permissions",
      sortable: false,
      render: (_: unknown, role: RoleDto) => (
        <div className="flex flex-wrap gap-1">
          {role.permissions && role.permissions.length > 0 ? (
            <>
              {role.permissions.slice(0, 3).map((permission) => (
                <Badge
                  key={permission.id}
                  variant="secondary"
                  className="text-xs"
                >
                  {permission.resource.name}: {permission.action.name}
                </Badge>
              ))}
              {role.permissions.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{role.permissions.length - 3} more
                </Badge>
              )}
            </>
          ) : (
            <span className="text-muted-foreground text-sm">
              No permissions
            </span>
          )}
        </div>
      ),
    },
    {
      key: "accessiblePageGroups" as keyof RoleDto,
      label: "Accessible Pages",
      sortable: false,
      render: (_: unknown, role: RoleDto) => (
        <div className="flex flex-wrap gap-1">
          {role.accessiblePageGroups && role.accessiblePageGroups.length > 0 ? (
            <>
              {role.accessiblePageGroups.slice(0, 3).map((pageGroup) => (
                <Badge
                  key={pageGroup.id}
                  variant="secondary"
                  className="text-xs"
                >
                  {pageGroup.name} ({pageGroup.pages.length})
                </Badge>
              ))}
              {role.accessiblePageGroups.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{role.accessiblePageGroups.length - 3} more
                </Badge>
              )}
            </>
          ) : (
            <span className="text-muted-foreground text-sm">
              No page access
            </span>
          )}
        </div>
      ),
    },
    {
      key: "actions" as keyof RoleDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, role: RoleDto) => (
        <div className="flex items-center gap-1">
          <EditInlineButton
            entity={role}
            entityType="role"
            onEditClick={handleEditRole}
          />
          <DeleteInlineButton
            entity={role}
            entityType="role"
            onDeleteClick={handleDeleteRole}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Role Management (Tenant)</h1>
      </div>
      <PaginationTable<RoleDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search roles..."
        controller={controller}
        expandable={{
          render: (role) => <RoleDetailContent role={role} />,
          getRowId: (role) => String(role.id),
        }}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create Role
          </Button>
        }
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create Role"
        description="Fill in the details below to create a new role."
        FormComponent={CreateRoleForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreateRoleSubmit,
          loading: createRoleMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {selectedRoleForEdit && (
        <EditDialog
          open={!!selectedRoleForEdit}
          onOpenChange={(open: boolean) =>
            !open && setSelectedRoleForEdit(null)
          }
          title="Edit Role"
          description="Update the details below to edit the role."
          FormComponent={EditRoleForm}
          formProps={{
            form: editForm,
            onSubmit: handleEditRoleSubmit,
            loading: updateRoleMutation.isPending,
            onCancel: () => setSelectedRoleForEdit(null),
          }}
        />
      )}

      {selectedRoleForDelete && (
        <DeleteDialog
          open={!!selectedRoleForDelete}
          onOpenChange={(open: boolean) =>
            !open && setSelectedRoleForDelete(null)
          }
          title="Delete Role"
          itemName={selectedRoleForDelete.name}
          onConfirm={() => {
            if (selectedRoleForDelete) {
              deleteRoleMutation.mutate(selectedRoleForDelete.id!, {
                onSuccess: () => setSelectedRoleForDelete(null),
              });
            }
          }}
          loading={deleteRoleMutation.isPending}
        />
      )}
    </div>
  );
}
