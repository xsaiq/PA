"use client";

import * as React from "react";
import { cn } from "~/modules/shared/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "~/modules/shared/components/cards/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/modules/shared/components/tables/table";
import { Skeleton } from "~/modules/shared/components/skeletons/skeleton";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "~/modules/shared/components/selects/select";
import { ScrollArea } from "~/modules/shared/components/scrolls/scroll-area";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  className?: string;
  headerClassName?: string;
  render: (item: T, index: number) => React.ReactNode;
  skeleton?: () => React.ReactNode;
}

export interface LimitOption {
  value: number;
  label: string;
}

interface DataTableProps<T> {
  title: string;
  data?: T[];
  columns: DataTableColumn<T>[];
  isLoading?: boolean;
  isError?: boolean;
  showLimitSelector?: boolean;
  currentLimit?: number;
  onLimitChange?: (limit: number) => void;
  limitOptions?: LimitOption[];
  height?: number;
  emptyMessage?: string;
  errorMessage?: string;
  className?: string;
}

export function DataTable<T>({
  title,
  data,
  columns,
  isLoading = false,
  isError = false,
  showLimitSelector = true,
  currentLimit = 5,
  onLimitChange,
  limitOptions = [
    { value: 3, label: "3" },
    { value: 5, label: "5" },
    { value: 10, label: "10" },
  ],
  height = 224,
  emptyMessage = "No data",
  errorMessage = "Failed to load data",
  className,
}: DataTableProps<T>) {
  const displayData = React.useMemo(() => {
    if (!data) return [];
    return data.slice(0, currentLimit);
  }, [data, currentLimit]);

  const skeletonRows = React.useMemo(() => {
    const count = currentLimit <= 5 ? currentLimit : 5;
    return Array.from({ length: count }, (_, i) => i);
  }, [currentLimit]);

  return (
    <Card
      className={cn(
        "flex flex-col from-primary/5 to-card bg-gradient-to-t p-3 gap-3",
        className
      )}
    >
      <CardHeader className="p-0 gap-0">
        <div className="flex items-center justify-between w-full">
          <CardTitle>{title}</CardTitle>
          {showLimitSelector && (
            <div className="flex items-center gap-2">
              <Select
                value={String(currentLimit)}
                onValueChange={(v) => onLimitChange?.(Number(v))}
              >
                <SelectTrigger size="sm">
                  <SelectValue placeholder="Limit" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {limitOptions.map((opt) => (
                    <SelectItem key={opt.value} value={String(opt.value)}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0" style={{ height: `${height}px` }}>
        {isLoading ? (
          <ScrollArea style={{ height: `${height}px` }}>
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((column) => (
                    <TableHead
                      key={column.key}
                      className={column.headerClassName}
                    >
                      {column.header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {skeletonRows.map((_, rowIndex) => (
                  <TableRow key={rowIndex}>
                    {columns.map((column) => (
                      <TableCell key={column.key} className={column.className}>
                        {column.skeleton ? (
                          column.skeleton()
                        ) : (
                          <div className="h-4 w-20 bg-slate-200" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        ) : isError ? (
          <div
            className="p-4 text-sm text-destructive flex flex-col items-center justify-center"
            style={{ height: `${height}px` }}
          >
            {errorMessage}
          </div>
        ) : !displayData.length ? (
          <div
            className="p-4 text-sm flex text-muted-foreground flex-col items-center justify-center"
            style={{ height: `${height}px` }}
          >
            {emptyMessage}
          </div>
        ) : (
          <ScrollArea style={{ height: `${height}px` }}>
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((column) => (
                    <TableHead
                      key={column.key}
                      className={column.headerClassName}
                    >
                      {column.header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayData.map((item, index) => (
                  <TableRow key={index}>
                    {columns.map((column) => (
                      <TableCell key={column.key} className={column.className}>
                        {column.render(item, index)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
