import React from "react";
import type { CountryDto } from "../types/country-dto";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { useTenantCountryPaginationController } from "../hooks/use-tenant-country-pagination-controller";

export default function TenantCountryPage() {
  const columns: Column<CountryDto>[] = [
    { key: "code", label: "Code", sortable: true },
    { key: "name", label: "Name", sortable: true },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Countries</h1>
      </div>
      <PaginationTable<CountryDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search countries..."
        controller={useTenantCountryPaginationController()}
      />
    </div>
  );
}
