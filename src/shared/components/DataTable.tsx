import { ReactNode } from "react";
import { cn } from "@/shared/utils/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { TableColumn } from "@/shared/types/table.types";

interface DataTableProps<T extends { id: string }> {
  data: T[];
  columns: TableColumn<T>[];
  className?: string;
  emptyState?: ReactNode;
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  className,
  emptyState,
}: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return (
      <div className={cn("rounded-lg border border-border/50 bg-card p-8", className)}>
        {emptyState}
      </div>
    );
  }

  return (
    <div className={cn("rounded-lg border border-border/50 bg-card overflow-hidden", className)}>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {columns.map((column) => (
              <TableHead key={column.key} className="text-right">
                {column.header}
              </TableHead>
            ))}
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow
                key={item.id}
                className="border-b border-border/30 transition-colors hover:bg-muted/20"
              >
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    {column.render
                      ? column.render(item)
                      : String((item as Record<string, unknown>)[column.key] ?? "")}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
