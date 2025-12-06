import { cn } from "@/shared/utils/utils";
import { Edit2, MoreVertical, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export interface DomainEntry {
  id: string;
  domain: string;
  category: string;
  reason: string;
  addedAt: string;
  status: "active" | "inactive";
}

interface DomainTableProps {
  data: DomainEntry[];
  type: "blacklist" | "whitelist";
  onEdit: (entry: DomainEntry) => void;
  onDelete: (entry: DomainEntry) => void;
  className?: string;
}

export function DomainTable({
  data,
  type,
  onEdit,
  onDelete,
  className,
}: DomainTableProps) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-border/50", className)}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50 bg-muted/30">
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              النطاق
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              الفئة
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              الحالة
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              تم الإضافة
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              الإجراءات
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/30">
          {data.map((entry) => (
            <tr
              key={entry.id}
              className="transition-colors hover:bg-muted/20"
            >
              <td className="px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {entry.domain}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {entry.reason}
                  </p>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center rounded-md bg-muted/50 px-2 py-1 text-xs font-medium text-foreground">
                  {entry.category}
                </span>
              </td>
              <td className="px-4 py-3">
                <StatusBadge
                  status={entry.status === "active" ? (type === "blacklist" ? "error" : "success") : "default"}
                  label={entry.status === "active" ? "نشط" : "غير نشط"}
                />
              </td>
              <td className="px-4 py-3 text-sm text-muted-foreground">
                {entry.addedAt}
              </td>
              <td className="px-4 py-3 text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass-card border-border/50">
                    <DropdownMenuItem
                      onClick={() => onEdit(entry)}
                      className="cursor-pointer"
                    >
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
