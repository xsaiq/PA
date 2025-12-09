import React from "react";
import type { TenantDto } from "../types";
import type { Column } from "~/shared/components/tables/pagination-table";
import { Badge } from "~/shared/components/badges/badge";
import { DeleteInlineButton } from "~/shared/components/buttons/DeleteInlineButton";
import { EditInlineButton } from "~/shared/components/buttons/EditInlineButton";

export function createTenantColumns(
  onEdit?: (tenant: TenantDto) => void,
  onDelete?: (tenant: TenantDto) => void
): Column<TenantDto>[] {
  return [
    {
      key: "name",
      label: "Name",
      sortable: true,
      render: (value, row) => (
        <div className="font-medium">{value as string}</div>
      ),
    },
    {
      key: "description",
      label: "Description",
      render: (value) => (
        <div className="max-w-[300px] truncate" title={value as string}>
          {value as string}
        </div>
      ),
    },
    {
      key: "contactEmail",
      label: "Contact Email",
      render: (value) => (
        <div className="text-sm text-muted-foreground">{value as string}</div>
      ),
    },
    {
      key: "contactPhone",
      label: "Contact Phone",
      render: (value) => (
        <div className="text-sm text-muted-foreground">{value as string}</div>
      ),
    },
    {
      key: "isActive",
      label: "Status",
      sortable: true,
      render: (value) => (
        <Badge variant={value ? "default" : "secondary"}>
          {value ? "Active" : "Inactive"}
        </Badge>
      ),
      filter: {
        label: "Status",
        type: "single",
        options: [
          { label: "Active", value: "true" },
          { label: "Inactive", value: "false" },
        ],
        toValue: (value: string) => value === "true",
      },
    },
    {
      key: "createdAt",
      label: "Created",
      sortable: true,
      render: (value) => {
        const date = new Date(value as string);
        return (
          <div className="text-sm text-muted-foreground">
            {date.toLocaleDateString()}
          </div>
        );
      },
    },
    {
      key: "id",
      label: "Actions",
      render: (_, tenant) => (
        <div className="flex items-center gap-1">
          {onEdit && (
            <EditInlineButton
              entity={tenant}
              entityType="tenant"
              onEditClick={onEdit}
            />
          )}
          {onDelete && (
            <DeleteInlineButton
              entity={tenant}
              entityType="tenant"
              onDeleteClick={onDelete}
            />
          )}
        </div>
      ),
    },
  ];
}
