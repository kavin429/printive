import type { ReactNode } from "react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type DataTableColumn<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  headClassName?: string;
};

export function DataTable<T>({
  columns,
  data,
  getRowKey,
  empty = "Nothing here yet.",
}: {
  columns: Array<DataTableColumn<T>>;
  data: T[];
  getRowKey: (row: T) => string | number;
  empty?: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <Table>
        <TableHeader className="bg-[var(--panel)]">
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.header} className={column.headClassName}>
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-32 text-center text-sm text-[var(--muted)]">
                {empty}
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={getRowKey(row)}>
                {columns.map((column) => (
                  <TableCell key={column.header} className={cn("align-top", column.className)}>
                    {column.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
