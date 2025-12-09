import React from "react";
import type { ProtocolDto } from "../types";
import { Button } from "~/shared/components/buttons/button";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { CreateProtocolForm } from "../components/create-protocol-form";
import { EditProtocolForm } from "../components/edit-protocol-form";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";
import {
  useCreateProtocol,
  useUpdateProtocol,
  useDeleteProtocol,
} from "../hooks/use-protocol";
import {
  useCreateProtocolForm,
  useEditProtocolForm,
} from "../hooks/user-protocol-form";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { useProtocolPaginationController } from "../hooks/use-protocol-pagination-controller";

export default function ProtocolPage() {
  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedProtocolForEdit, setSelectedProtocolForEdit] =
    React.useState<ProtocolDto | null>(null);
  const [selectedProtocolForDelete, setSelectedProtocolForDelete] =
    React.useState<ProtocolDto | null>(null);

  const createProtocolMutation = useCreateProtocol();
  const updateProtocolMutation = useUpdateProtocol(
    selectedProtocolForEdit?.id || ""
  );
  const deleteProtocolMutation = useDeleteProtocol();

  const createForm = useCreateProtocolForm();
  const editForm = useEditProtocolForm(selectedProtocolForEdit || undefined);

  const handleCreateProtocolSubmit = async (data: { name: string }) => {
    createProtocolMutation.mutate(data, {
      onSuccess: () => {
        setCreateDialogOpen(false);
      },
    });
  };

  const handleEditSubmit = (data: any) => {
    if (selectedProtocolForEdit) {
      updateProtocolMutation.mutate(data, {
        onSuccess: () => setSelectedProtocolForEdit(null),
      });
    }
  };

  const columns: Column<ProtocolDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    {
      key: "actions" as keyof ProtocolDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, protocol: ProtocolDto) => (
        <div className="flex items-center gap-1">
          <EditInlineButton
            entity={protocol}
            entityType="protocol"
            onEditClick={setSelectedProtocolForEdit}
          />
          <DeleteInlineButton
            entity={protocol}
            entityType="protocol"
            onDeleteClick={setSelectedProtocolForDelete}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Protocol Management</h1>
      </div>
      <PaginationTable<ProtocolDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search protocols..."
        controller={useProtocolPaginationController()}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create Protocol
          </Button>
        }
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create Protocol"
        description="Fill in the details below to create a new protocol."
        FormComponent={CreateProtocolForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreateProtocolSubmit,
          loading: createProtocolMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {selectedProtocolForEdit && (
        <EditDialog
          open={!!selectedProtocolForEdit}
          onOpenChange={(open: boolean) =>
            !open && setSelectedProtocolForEdit(null)
          }
          title="Edit Protocol"
          description="Update the details below to edit the protocol."
          FormComponent={EditProtocolForm}
          formProps={{
            form: editForm,
            onSubmit: handleEditSubmit,
            loading: updateProtocolMutation.isPending,
            onCancel: () => setSelectedProtocolForEdit(null),
          }}
        />
      )}

      {selectedProtocolForDelete && (
        <DeleteDialog
          open={!!selectedProtocolForDelete}
          onOpenChange={(open: boolean) =>
            !open && setSelectedProtocolForDelete(null)
          }
          title="Delete Protocol"
          itemName={selectedProtocolForDelete.name}
          onConfirm={() => {
            if (selectedProtocolForDelete) {
              deleteProtocolMutation.mutate(selectedProtocolForDelete.id!, {
                onSuccess: () => setSelectedProtocolForDelete(null),
              });
            }
          }}
          loading={deleteProtocolMutation.isPending}
        />
      )}
    </div>
  );
}
