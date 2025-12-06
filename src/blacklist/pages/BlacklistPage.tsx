import { useState } from "react";
import { Plus, ShieldBan, Download, Upload, Edit2, MoreVertical, Trash2 } from "lucide-react";
import { PageLayout } from "@/shared/components/PageLayout";
import { ActionButton } from "@/shared/components/ActionButton";
import { DomainEntry } from "@/shared/types/domain.types";
import { useBlacklist } from "../hooks";
import { filterDomains } from "@/shared/utils/filter";
import { TableColumn } from "@/shared/types/table.types";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { getStatusBadgeVariant, getStatusLabel } from "@/shared/utils/status";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export default function BlacklistPage() {
  const { domains, handleAdd, handleEdit, handleDelete } = useBlacklist();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDomains = filterDomains(domains, searchQuery);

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
          status={getStatusBadgeVariant(entry, "blacklist")}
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
              <DropdownMenuItem onClick={() => handleEdit(entry)} className="cursor-pointer">
                <Edit2 className="mr-2 h-4 w-4" />
                تعديل
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleDelete(entry)}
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

  const activeCount = domains.filter((d) => d.status === "active").length;

  return (
    <PageLayout
      pageTitle="إدارة القائمة السوداء"
      pageSubtitle="حظر النطاقات الخبيثة وغير المرغوب فيها"
      stats={[
        {
          title: "إجمالي المحظور",
          value: domains.length,
          icon: ShieldBan,
          change: { value: 12, type: "increase" },
        },
        {
          title: "القواعد النشطة",
          value: activeCount,
          icon: ShieldBan,
          change: { value: 5, type: "increase" },
        },
        {
          title: "المحظور اليوم",
          value: "2,847",
          icon: ShieldBan,
          change: { value: 23, type: "increase" },
        },
      ]}
      tableTitle="النطاقات المحظورة"
      tableSubtitle={`${domains.length} نطاقات في القائمة السوداء`}
      data={filteredDomains}
      columns={columns}
      searchPlaceholder="بحث في النطاقات..."
      searchValue={searchQuery}
      onSearchChange={setSearchQuery}
      filterFunction={(item, query) => filterDomains([item], query).length > 0}
      actionButtons={[
        { label: "تصدير", icon: Download, variant: "secondary" },
        { label: "استيراد", icon: Upload, variant: "secondary" },
        { label: "إضافة نطاق", icon: Plus, variant: "primary", onClick: handleAdd },
      ]}
      emptyState={{
        icon: ShieldBan,
        title: "لا توجد نطاقات محظورة",
        description: "أضف نطاقات إلى القائمة السوداء لحظر الوصول عبر شبكتك.",
        action: (
          <ActionButton variant="primary" icon={Plus} onClick={handleAdd}>
            إضافة أول نطاق
          </ActionButton>
        ),
      }}
    />
  );
}
