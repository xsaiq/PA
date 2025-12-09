import React from "react";
import type { UserDto } from "../types";
import { Badge } from "~/shared/components/badges/badge";
import { Button } from "~/shared/components/buttons/button";
import { Card, CardContent } from "~/shared/components/cards/card";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { CreateUserForm } from "../components/create-user-form";
import { EditUserForm } from "../components/edit-user-form";
import { useCreateUserForm, useEditUserForm } from "../hooks/use-user-form";
import type { CreateUserFormValues } from "../hooks/use-user-form";
import { useCreateUser, useUpdateUser, useDeleteUser } from "../hooks/use-user";
import { useUsersPaginationController } from "../hooks/use-user-pagination-controller";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";
import type { RoleDto } from "~/modules/global-role/types";

export default function UsersManagementPage() {
  const controller = useUsersPaginationController();

  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedUserForEdit, setSelectedUserForEdit] =
    React.useState<UserDto | null>(null);
  const [selectedUserForDelete, setSelectedUserForDelete] =
    React.useState<UserDto | null>(null);

  const createUserMutation = useCreateUser();
  const updateUserMutation = useUpdateUser(selectedUserForEdit?.id || "");
  const deleteUserMutation = useDeleteUser();

  const createForm = useCreateUserForm();
  const editForm = useEditUserForm(selectedUserForEdit || undefined);

  React.useEffect(() => {
    if (!createDialogOpen) {
      createForm.reset();
    }
  }, [createDialogOpen, createForm]);

  React.useEffect(() => {
    if (selectedUserForEdit) {
      editForm.reset({
        name: selectedUserForEdit.name || "",
        username: selectedUserForEdit.username || "",
        email: selectedUserForEdit.email || "",
        roleIds:
          selectedUserForEdit.roles?.map((r) => r.id!).filter(Boolean) || [],
      });
    }
  }, [selectedUserForEdit, editForm]);

  const handleCreateUserSubmit = async (data: CreateUserFormValues) => {
    const payload = {
      name: data.name,
      username: data.username,
      email: data.email,
      password: data.password,
      roleIds: data.roleIds,
    };
    createUserMutation.mutate(payload, {
      onSuccess: () => {
        setCreateDialogOpen(false);
        createForm.reset();
      },
    });
  };

  const handleEditSubmit = (data: any) => {
    if (selectedUserForEdit) {
      updateUserMutation.mutate(data, {
        onSuccess: () => {
          setSelectedUserForEdit(null);
          editForm.reset();
        },
      });
    }
  };

  const handleDeleteConfirm = () => {
    if (selectedUserForDelete) {
      deleteUserMutation.mutate(selectedUserForDelete.id!, {
        onSuccess: () => {
          setSelectedUserForDelete(null);
        },
      });
    }
  };

  const columns: Column<UserDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "username", label: "Username", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "roles",
      label: "Roles",
      sortable: false,
      render: (value: string | boolean | RoleDto[] | null | undefined) => {
        const roles = Array.isArray(value) ? value : [];
        if (roles.length === 0) {
          return <Badge variant="outline">No roles</Badge>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {roles.map((role, index) => (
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
      filter: {
        label: "Status",
        type: "multi",
        options: [
          { label: "Active", value: "active" },
          { label: "Inactive", value: "inactive" },
        ],
        toValue: (v: string) => (v === "inactive" ? true : false),
      },
      render: (value: string | boolean | RoleDto[] | null | undefined) => {
        const isSuspended = value === true;
        return (
          <Badge variant={isSuspended ? "destructive" : "default"}>
            {isSuspended ? "Suspended" : "Active"}
          </Badge>
        );
      },
    },
    {
      key: "actions" as keyof UserDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, user: UserDto) => (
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
      <div className="mb-10">
        <h1 className="text-3xl font-bold">User Management</h1>
      </div>
      <PaginationTable<UserDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search users..."
        controller={controller}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create User
          </Button>
        }
      />

      {/* Create User Dialog */}
      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create User"
        description="Fill in the details below to create a new user account."
        FormComponent={CreateUserForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreateUserSubmit,
          loading: createUserMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {/* Edit User Dialog */}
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
            onSubmit: handleEditSubmit,
            loading: updateUserMutation.isPending,
            onCancel: () => setSelectedUserForEdit(null),
          }}
        />
      )}

      {/* Delete User Dialog */}
      {selectedUserForDelete && (
        <DeleteDialog
          open={!!selectedUserForDelete}
          onOpenChange={(open: boolean) =>
            !open && setSelectedUserForDelete(null)
          }
          title="Delete User"
          itemName={`"${selectedUserForDelete.name}"`}
          onConfirm={handleDeleteConfirm}
          loading={deleteUserMutation.isPending}
        />
      )}
    </div>
  );
}
