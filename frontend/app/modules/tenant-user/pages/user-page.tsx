import React from "react";
import type { TenantUserDto } from "../types";
import { Badge } from "~/modules/shared/components/badges/badge";
import { Button } from "~/modules/shared/components/buttons/button";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/modules/shared/components/dialogs";
import { CreateUserForm } from "../components/create-user-form";
import { EditUserForm } from "../components/edit-user-form";
import {
  useCreateTenantUserForm,
  useEditTenantUserForm,
} from "../hooks/use-tenant-user-form";
import {
  useCreateUser,
  useUpdateUser,
  useDeleteUser,
  useUsersPagination,
} from "../hooks/use-tenant-user";
import { useUsersPaginationController } from "../hooks/use-user-pagination-controller";
import { PaginationTable } from "~/modules/shared/components/tables/pagination-table";
import type { Column } from "~/modules/shared/components/tables/pagination-table";
import { DeleteInlineButton } from "~/modules/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/modules/shared/components/buttons/EditInlineButton";

export default function TenantUsersManagementPage() {
  const controller = useUsersPaginationController();

  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] =
    React.useState<TenantUserDto | null>(null);
  const [selectedUserForDelete, setSelectedUserForDelete] =
    React.useState<TenantUserDto | null>(null);

  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser(selectedUserForEdit?.id || "");
  const deleteUserMutation = useDeleteUser();

  const createForm = useCreateTenantUserForm();
  const editForm = useEditTenantUserForm(selectedUserForEdit || undefined);

  const columns: Column<TenantUserDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "username", label: "Username", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "roles",
      label: "Roles",
      sortable: false,
      render: (value: any) => {
        const roles = Array.isArray(value) ? value : [];
        if (roles.length === 0) {
          return <Badge variant="outline">No roles</Badge>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {roles.map((role: any, index: number) => (
              <Badge key={role.id || index} variant="secondary">
                {role.name}
              </Badge>
            ))}
          </div>
        );
      },
    },
    {
      key: "isSuspended",
      label: "Status",
      sortable: true,
      render: (value: any) => {
        const isSuspended = value === true;
        return (
          <Badge variant={isSuspended ? "destructive" : "default"}>
            {isSuspended ? "Suspended" : "Active"}
          </Badge>
        );
      },
    },
    {
      key: "actions" as keyof TenantUserDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, user: TenantUserDto) => (
        <div className="flex items-center gap-1">
          <EditInlineButton
            entity={user}
            entityType="user"
            onEditClick={setSelectedUserForEdit}
          />
          <DeleteInlineButton
            entity={user}
            entityType="user"
            onDeleteClick={setSelectedUserForDelete}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tenant User Management</h1>
        <Button
          onClick={() => setCreateDialogOpen(true)}
          className="flex items-center gap-2 h-10"
        >
          <Plus className="h-4 w-4" />
          Create User
        </Button>
      </div>
      <PaginationTable<TenantUserDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search users..."
        controller={controller}
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create User"
        description="Fill in the details below to create a new user account."
        FormComponent={CreateUserForm}
        formProps={{
          form: createForm,
          onSubmit: (data: any) =>
            createUserMutation.mutate(data, {
              onSuccess: () => {
                setCreateDialogOpen(false);
                createForm.reset();
              },
            }),
          loading: createUserMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {selectedUserForEdit && (
        <EditDialog
          open={!!selectedUserForEdit}
          onOpenChange={(open: boolean) =>
            !open && setSelectedUserForEdit(null)
          }
          title="Edit User"
          description="Update the details below to edit the user account."
          FormComponent={EditUserForm}
          formProps={{
            form: editForm,
            onSubmit: (data: any) =>
              updateUserMutation.mutate(data, {
                onSuccess: () => {
                  setSelectedUserForEdit(null);
                  editForm.reset();
                },
              }),
            loading: updateUserMutation.isPending,
            onCancel: () => setSelectedUserForEdit(null),
          }}
        />
      )}

      {selectedUserForDelete && (
        <DeleteDialog
          open={!!selectedUserForDelete}
          onOpenChange={(open: boolean) =>
            !open && setSelectedUserForDelete(null)
          }
          title="Delete User"
          itemName={`"${selectedUserForDelete.name}"`}
          onConfirm={() =>
            deleteUserMutation.mutate(selectedUserForDelete.id!, {
              onSuccess: () => setSelectedUserForDelete(null),
            })
          }
          loading={deleteUserMutation.isPending}
        />
      )}
    </div>
  );
}
