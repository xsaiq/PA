import React from "react";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import { Button } from "~/shared/components/buttons/button";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { CreateAsnForm } from "../components/create-asn-form";
import { EditAsnForm } from "../components/edit-asn-form";
import { useCreateAsn, useUpdateAsn, useDeleteAsn } from "../hooks/use-asn";
import { useCreateAsnForm, useEditAsnForm } from "../hooks/use-asn-form";
import { useAsnPaginationController } from "../hooks/use-asn-pagination-controller";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";

export default function AsnRegistryPage() {
  const controller = useAsnPaginationController();
  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedForEdit, setSelectedForEdit] =
    React.useState<AsnRegistryDto | null>(null);
  const [selectedForDelete, setSelectedForDelete] =
    React.useState<AsnRegistryDto | null>(null);

  const createMutation = useCreateAsn();
  const updateMutation = useUpdateAsn(selectedForEdit?.id || "");
  const deleteMutation = useDeleteAsn();

  const createForm = useCreateAsnForm();
  const editForm = useEditAsnForm(
    selectedForEdit
      ? {
          asn: Number(String(selectedForEdit.number).replace(/\D/g, "")) || 0,
          name: selectedForEdit.description,
        }
      : null
  );

  const handleCreate = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => setCreateDialogOpen(false),
    });
  };

  const handleEditSubmit = (data: any) => {
    if (selectedForEdit) {
      updateMutation.mutate(data, {
        onSuccess: () => setSelectedForEdit(null),
      });
    }
  };

  const columns: Column<AsnRegistryDto>[] = [
    // { key: "id", label: "ID", sortable: true },
    { key: "number" as keyof AsnRegistryDto, label: "ASN", sortable: true },
    {
      key: "description" as keyof AsnRegistryDto,
      label: "Description",
      sortable: true,
    },
    {
      key: "createdAt" as keyof AsnRegistryDto,
      label: "Created At",
      sortable: true,
    },
    {
      key: "actions" as keyof AsnRegistryDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, it: AsnRegistryDto) => (
        <div className="flex items-center gap-1">
          <EditInlineButton
            entity={it}
            entityType="asn"
            onEditClick={setSelectedForEdit}
          />
          <DeleteInlineButton
            entity={it}
            entityType="asn"
            onDeleteClick={setSelectedForDelete}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">ASN Registry Management</h1>
      </div>

      <PaginationTable<AsnRegistryDto>
        columns={columns}
        searchable
        searchPlaceholder="Search ASNs..."
        controller={controller}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create ASN
          </Button>
        }
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create ASN"
        description="Create a new ASN entry"
        FormComponent={CreateAsnForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreate,
          loading: createMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {selectedForEdit && (
        <EditDialog
          open={!!selectedForEdit}
          onOpenChange={(open: boolean) => !open && setSelectedForEdit(null)}
          title="Edit ASN"
          description="Update ASN details"
          FormComponent={EditAsnForm}
          formProps={{
            form: editForm,
            onSubmit: handleEditSubmit,
            loading: updateMutation.isPending,
            onCancel: () => setSelectedForEdit(null),
          }}
        />
      )}

      {selectedForDelete && (
        <DeleteDialog
          open={!!selectedForDelete}
          onOpenChange={(open: boolean) => !open && setSelectedForDelete(null)}
          title="Delete ASN"
          itemName={selectedForDelete.description}
          onConfirm={() => {
            if (selectedForDelete) {
              deleteMutation.mutate(selectedForDelete.id!, {
                onSuccess: () => setSelectedForDelete(null),
              });
            }
          }}
          loading={deleteMutation.isPending}
        />
      )}
    </div>
  );
}
