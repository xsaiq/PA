import React from "react";
import type { AsnRegistryDto } from "../types/asn-registry-dto";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { useTenantAsnPaginationController } from "../hooks/use-tenant-asn-pagination-controller";

export default function TenantAsnRegistryPage() {
  const columns: Column<AsnRegistryDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "number", label: "ASN", sortable: true },
    { key: "description", label: "Description", sortable: true },
    { key: "createdAt", label: "Created At", sortable: true },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">ASN Registry (Tenant)</h1>
      </div>
      <PaginationTable<AsnRegistryDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search ASN..."
        controller={useTenantAsnPaginationController()}
      />
    </div>
  );
}
