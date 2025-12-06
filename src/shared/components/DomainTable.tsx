import { cn } from "@/shared/utils/utils";
import { Edit2, MoreVertical, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { DataTable } from "./DataTable";
import { DomainEntry } from "@/shared/types/domain.types";
import { getStatusBadgeVariant, getStatusLabel } from "@/shared/utils/status";
import { TableColumn } from "@/shared/types/table.types";

interface DomainTableProps {
  data: DomainEntry[];
  type: "blacklist" | "whitelist";
  onEdit: (entry: DomainEntry) => void;
  onDelete: (entry: DomainEntry) => void;
  className?: string;
}

export function DomainTable({ data, type, onEdit, onDelete, className }: DomainTableProps) {
  const columns: TableColumn<DomainEntry>[] = [
    {
      key: "domain",
      header: "النطاق",
      render: (entry) => (
        <div>
          <p className="text-sm font-medium text-foreground">{entry.domain}</p>
          <p className="text-xs text-muted-foreground line-clamp-1">{entry.reason}</p>
        </div>
      ),
    },
    {
      key: "category",
      header: "الفئة",
      render: (entry) => (
        <span className="inline-flex items-center rounded-md bg-muted/50 px-2 py-1 text-xs font-medium text-foreground">
          {entry.category}
        </span>
      ),
    },
    {
      key: "status",
      header: "الحالة",
      render: (entry) => (
        <StatusBadge
          status={getStatusBadgeVariant(entry, type)}
          label={getStatusLabel(entry.status)}
        />
      ),
    },
    {
      key: "addedAt",
      header: "تم الإضافة",
      render: (entry) => <span className="text-sm text-muted-foreground">{entry.addedAt}</span>,
    },
    {
      key: "actions",
      header: "الإجراءات",
      render: (entry) => (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-card border-border/50">
              <DropdownMenuItem onClick={() => onEdit(entry)} className="cursor-pointer">
                <Edit2 className="mr-2 h-4 w-4" />
                تعديل
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(entry)}
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                حذف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return <DataTable data={data} columns={columns} className={className} />;
}
