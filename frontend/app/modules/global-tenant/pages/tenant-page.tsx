import React from "react";
import type { TenantDto } from "../types";
import { Button } from "~/shared/components/buttons/button";
import { Plus } from "lucide-react";
import {
  CreateDialog,
  EditDialog,
  DeleteDialog,
} from "~/shared/components/dialogs";
import { TenantForm } from "../components/tenant-form";
import { createTenantColumns } from "../components/tenant-columns";
import {
  useCreateTenant,
  useUpdateTenant,
  useDeleteTenant,
  useCreateTenantForm,
  useUpdateTenantForm,
} from "../hooks";
import { useTenantDetail } from "../hooks/use-tenant";
import { useAssignTenantAsnBulk } from "../hooks/use-tenant";
import { useTenantsPaginationController } from "../hooks/use-tenant-pagination-controller";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";

export default function TenantPage() {
  const controller = useTenantsPaginationController();

  const [createDialogOpen, setCreateDialogOpen] = React.useState(false);
  const [selectedTenantForEdit, setSelectedTenantForEdit] = React.useState<TenantDto | null>(null);
  const [selectedTenantForDelete, setSelectedTenantForDelete] = React.useState<TenantDto | null>(null);

  const createTenantMutation = useCreateTenant();
  const updateTenantMutation = useUpdateTenant(selectedTenantForEdit?.id || "");
  const deleteTenantMutation = useDeleteTenant();
  const assignAsnBulk = useAssignTenantAsnBulk();

  // Form instances
  const createForm = useCreateTenantForm();
  const updateForm = useUpdateTenantForm();

  // Fetch tenant detail when editing to prefill ASN assignments (if provided by API)
  const { data: tenantDetail } = useTenantDetail(
    selectedTenantForEdit?.id || undefined
  );

  const handleEditTenant = (tenant: TenantDto) => {
    setSelectedTenantForEdit(tenant);
    updateForm.reset({
      name: tenant.name,
      description: tenant.description,
      contactEmail: tenant.contactEmail,
      contactPhone: tenant.contactPhone,
      asnRegistryIds: tenant.asnRegistryIds ?? [],
      isActive: tenant.isActive,
    });
  };

  // When detail arrives, prefer its ASN assignments (and other fields if provided)
  React.useEffect(() => {
    if (selectedTenantForEdit?.id && tenantDetail?.data) {
      const t = tenantDetail.data as TenantDto;
      updateForm.reset({
        name: t.name,
        description: t.description,
        contactEmail: t.contactEmail,
        contactPhone: t.contactPhone,
        isActive: t.isActive,
        asnRegistryIds: t.asnRegistryIds ?? [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tenantDetail?.data, selectedTenantForEdit?.id]);

  const handleDeleteTenant = (tenant: TenantDto) => {
    setSelectedTenantForDelete(tenant);
  };

  const handleCreateTenantSubmit = async (data: any) => {
    try {
      const res = await createTenantMutation.mutateAsync(data);
      const newId = res?.data as string | undefined;
      if (newId && Array.isArray(data.asnRegistryIds)) {
        await assignAsnBulk.mutateAsync({
          tenantId: newId,
          asnRegistryIds: data.asnRegistryIds,
        });
      }
      setCreateDialogOpen(false);
      createForm.reset();
    } catch (error) {
      console.error("Failed to create tenant:", error);
    }
  };

  const handleEditTenantSubmit = async (data: any) => {
    if (!selectedTenantForEdit?.id) return;
    
    try {
      await updateTenantMutation.mutateAsync(data);
      if (Array.isArray(data.asnRegistryIds)) {
        await assignAsnBulk.mutateAsync({
          tenantId: selectedTenantForEdit.id,
          asnRegistryIds: data.asnRegistryIds,
        });
      }
      setSelectedTenantForEdit(null);
      updateForm.reset();
    } catch (error) {
      console.error("Failed to update tenant:", error);
    }
  };

  const handleDeleteTenantConfirm = async () => {
    if (!selectedTenantForDelete?.id) return;
    
    try {
      await deleteTenantMutation.mutateAsync(selectedTenantForDelete.id);
      setSelectedTenantForDelete(null);
    } catch (error) {
      console.error("Failed to delete tenant:", error);
    }
  };

  const columns: Column<TenantDto>[] = createTenantColumns(
    handleEditTenant,
    handleDeleteTenant
  );

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Tenant Management</h1>
        <p className="text-muted-foreground">
          Manage tenant organizations and their settings.
        </p>
      </div>
      
      <PaginationTable<TenantDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search tenants..."
        controller={controller}
        actions={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="flex items-center gap-2 h-10"
          >
            <Plus className="h-4 w-4" />
            Create Tenant
          </Button>
        }
      />

      {/* Create Dialog */}
      <CreateDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        title="Create Tenant"
        description="Fill in the details below to create a new tenant organization."
        FormComponent={TenantForm}
        formProps={{
          form: createForm,
          onSubmit: handleCreateTenantSubmit,
          loading: createTenantMutation.isPending,
          submitLabel: "Create Tenant",
          showCancelButton: true,
          onCancel: () => setCreateDialogOpen(false),
          showActiveToggle: false,
        }}
      />

      {/* Edit Dialog */}
      <EditDialog
        open={!!selectedTenantForEdit}
        onOpenChange={(open) => !open && setSelectedTenantForEdit(null)}
        title="Edit Tenant"
        description="Update tenant information and settings."
        FormComponent={TenantForm}
        formProps={{
          form: updateForm,
          onSubmit: handleEditTenantSubmit,
          loading: updateTenantMutation.isPending,
          submitLabel: "Update Tenant",
          showCancelButton: true,
          onCancel: () => setSelectedTenantForEdit(null),
          showActiveToggle: true,
        }}
      />

      {/* Delete Dialog */}
      <DeleteDialog
        open={!!selectedTenantForDelete}
        onOpenChange={(open) => !open && setSelectedTenantForDelete(null)}
        title="Delete Tenant"
        description={`Are you sure you want to delete "${selectedTenantForDelete?.name}"? This action cannot be undone.`}
        onConfirm={handleDeleteTenantConfirm}
        loading={deleteTenantMutation.isPending}
        confirmLabel="Delete Tenant"
        cancelLabel="Cancel"
        itemName={selectedTenantForDelete?.name}
      />
    </div>
  );
}
