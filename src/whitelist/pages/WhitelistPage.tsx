import { useState } from "react";
import { Plus, ShieldCheck, Download, Upload, Edit2, MoreVertical, Trash2 } from "lucide-react";
import { PageLayout } from "@/shared/components/PageLayout";
import { ActionButton } from "@/shared/components/ActionButton";
import { DomainEntry } from "@/shared/types/domain.types";
import { useWhitelist } from "../hooks";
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

export default function WhitelistPage() {
  const { domains, handleAdd, handleEdit, handleDelete } = useWhitelist();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDomains = filterDomains(domains, searchQuery);

  const activeCount = domains.filter((d) => d.status === "active").length;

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
          status={getStatusBadgeVariant(entry, "whitelist")}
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

  return (
    <PageLayout
      pageTitle="إدارة القائمة البيضاء"
      pageSubtitle="السماح للنطاقات الموثوقة بالمرور عبر شبكتك"
      stats={[
        {
          title: "إجمالي المسموح",
          value: domains.length,
          icon: ShieldCheck,
          change: { value: 8, type: "increase" },
        },
        {
          title: "القواعد النشطة",
          value: activeCount,
          icon: ShieldCheck,
          change: { value: 3, type: "increase" },
        },
        {
          title: "الطلبات اليوم",
          value: "15,432",
          icon: ShieldCheck,
          change: { value: 18, type: "increase" },
        },
      ]}
      tableTitle="النطاقات الموثوقة"
      tableSubtitle={`${domains.length} نطاقات في القائمة البيضاء`}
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
        icon: ShieldCheck,
        title: "لا توجد نطاقات موثوقة",
        description: "أضف نطاقات إلى القائمة البيضاء للسماح بالوصول غير المقيد.",
        action: (
          <ActionButton variant="primary" icon={Plus} onClick={handleAdd}>
            إضافة أول نطاق
          </ActionButton>
        ),
      }}
    />
  );
}
