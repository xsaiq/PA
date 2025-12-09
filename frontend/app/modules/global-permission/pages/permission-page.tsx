import { usePermissionsPaginationController } from "../hooks";
import { PaginationTable } from "~/shared/components/tables/pagination-table";
import type { Column } from "~/shared/components/tables/pagination-table";

export default function PermissionPage() {
  const controller = usePermissionsPaginationController();

  const columns: Column<any>[] = [
    { key: "resourceCode", label: "Resource Code" },
    {
      key: "resource",
      label: "Resource Name",
      render: (_: any, row: any) => row.resource?.name,
    },
    { key: "actionCode", label: "Action Code" },
    {
      key: "action",
      label: "Action Name",
      render: (_: any, row: any) => row.action?.name,
    },
  ];

  return (
    <div className="flex flex-col w-full h-full p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Permissions</h1>
      </div>
      <PaginationTable
        columns={columns}
        controller={controller}
        searchable={true}
        searchPlaceholder="Search permissions..."
        pageSizeOptions={[10, 20, 50, 100]}
      />
    </div>
  );
}
