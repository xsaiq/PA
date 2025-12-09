import React from "react";
import type { ProtocolDto } from "../types";
// Read-only tenant protocol page: no create/update/delete available
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";
import { useProtocolPaginationController } from "../hooks/use-protocol-pagination-controller";

export default function ProtocolPage() {
  const columns: Column<ProtocolDto>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Protocols</h1>
      </div>
      <PaginationTable<ProtocolDto>
        columns={columns}
        searchable={true}
        searchPlaceholder="Search protocols..."
        controller={useProtocolPaginationController()}
      />
    </div>
  );
}
