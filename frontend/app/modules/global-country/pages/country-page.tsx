import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { CreateCountryForm } from "../components/create-country-form";
import { EditCountryForm } from "../components/edit-country-form";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";
import React from "react";
import type { CountryDto } from "../types";
import {
  useCreateCountry,
  useUpdateCountry,
  useDeleteCountry,
} from "../hooks/use-country";
import {
  useCreateCountryForm,
  useEditCountryForm,
} from "../hooks/use-country-form";
import { useCountryTableController } from "../hooks/use-country-pagination-controller";
import {
  PaginationTable,
  type Column,
} from "~/shared/components/tables/pagination-table";
import { Button } from "~/shared/components/buttons/button";
import { Plus } from "lucide-react";

export default function CountryPage() {
  const controller = useCountryTableController();
  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedCountryForEdit, setSelectedCountryForEdit] =
    React.useState<CountryDto | null>(null);
  const [selectedCountryForDelete, setSelectedCountryForDelete] =
    React.useState<CountryDto | null>(null);

  const createCountryMutation = useCreateCountry();
  const updateCountryMutation = useUpdateCountry(
    selectedCountryForEdit?.id || ""
  );
  const deleteCountryMutation = useDeleteCountry();

  const createForm = useCreateCountryForm();
  const editForm = useEditCountryForm(selectedCountryForEdit);

  const handleCreateCountrySubmit = async (data: any) => {
    createCountryMutation.mutate(data, {
      onSuccess: () => {
        setCreateDialogOpen(false);
      },
    });
  };

  const handleEditCountry = (country: CountryDto) => {
    setSelectedCountryForEdit(country);
  };

  const handleDeleteCountry = (country: CountryDto) => {
    setSelectedCountryForDelete(country);
  };

  const handleEditSubmit = (data: any) => {
    if (selectedCountryForEdit) {
      updateCountryMutation.mutate(data, {
        onSuccess: () => setSelectedCountryForEdit(null),
      });
    }
  };

  const columns: Column<CountryDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "code", label: "Code", sortable: true },
    {
      key: "actions" as keyof CountryDto,
      label: "Actions",
      sortable: false,
      render: (_: unknown, country: CountryDto) => (
        <div className="flex items-center gap-1">
          <EditInlineButton
            entity={country}
            entityType="country"
            onEditClick={handleEditCountry}
          />
          <DeleteInlineButton
            entity={country}
            entityType="country"
            onDeleteClick={handleDeleteCountry}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Country Management</h1>
      </div>
      <PaginationTable<CountryDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search countries..."
        controller={controller}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create Country
          </Button>
        }
      />

      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create Country"
        description="Fill in the details below to create a new country."
        FormComponent={CreateCountryForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreateCountrySubmit,
          loading: createCountryMutation.isPending,
          onCancel: () => setCreateDialogOpen(false),
        }}
      />

      {selectedCountryForEdit && (
        <EditDialog
          open={!!selectedCountryForEdit}
          onOpenChange={(open: boolean) =>
            !open && setSelectedCountryForEdit(null)
          }
          title="Edit Country"
          description="Update the details below to edit the country."
          FormComponent={EditCountryForm}
          formProps={{
            form: editForm,
            onSubmit: handleEditSubmit,
            loading: updateCountryMutation.isPending,
            onCancel: () => setSelectedCountryForEdit(null),
          }}
        />
      )}

      {selectedCountryForDelete && (
        <DeleteDialog
          open={!!selectedCountryForDelete}
          onOpenChange={(open: boolean) =>
            !open && setSelectedCountryForDelete(null)
          }
          title="Delete Country"
          itemName={selectedCountryForDelete.name}
          onConfirm={() => {
            if (selectedCountryForDelete) {
              deleteCountryMutation.mutate(selectedCountryForDelete.id!, {
                onSuccess: () => setSelectedCountryForDelete(null),
              });
            }
          }}
          loading={deleteCountryMutation.isPending}
        />
      )}
    </div>
  );
}
