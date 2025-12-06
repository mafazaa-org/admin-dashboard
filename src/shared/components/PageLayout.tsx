import { ReactNode } from "react";
import { Search, LucideIcon } from "lucide-react";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardSidebar } from "./DashboardSidebar";
import { DataCard } from "./DataCard";
import { StatsCard } from "./StatsCard";
import { ActionButton } from "./ActionButton";
import { EmptyState } from "./EmptyState";
import { DataTable } from "./DataTable";
import { cn } from "@/shared/utils/utils";
import { filterData } from "@/shared/utils/filter";
import { useSearch } from "@/shared/hooks/useSearch";
import { StatsItem, ActionButtonConfig, TableColumn } from "@/shared/types/table.types";

interface PageLayoutProps<T> {
  // Page header
  pageTitle: string;
  pageSubtitle?: string;

  // Stats section (optional)
  stats?: StatsItem[];

  // Table section
  tableTitle: string;
  tableSubtitle?: string;
  data: T[];
  columns: TableColumn<T>[];
  emptyState?: {
    icon: LucideIcon;
    title: string;
    description: string;
    action?: ReactNode;
  };

  // Search
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  filterFunction?: (item: T, query: string) => boolean;

  // Action buttons
  actionButtons?: ActionButtonConfig[];

  // Additional content
  children?: ReactNode;
  className?: string;
}

export function PageLayout<T extends { id: string }>({
  pageTitle,
  pageSubtitle,
  stats,
  tableTitle,
  tableSubtitle,
  data,
  columns,
  emptyState,
  searchPlaceholder = "بحث...",
  searchValue: controlledSearchValue,
  onSearchChange,
  filterFunction,
  actionButtons = [],
  children,
  className,
}: PageLayoutProps<T>) {
  const { value: searchValue, onChange: handleSearchChange } = useSearch({
    initialValue: controlledSearchValue,
    onSearchChange,
  });

  const filteredData = filterFunction ? filterData(data, searchValue, filterFunction) : data;

  const hasData = filteredData.length > 0;

  return (
    <div className={cn("flex min-h-screen bg-background", className)}>
      <DashboardSidebar />

      <div className="flex flex-1 flex-col">
        <DashboardHeader title={pageTitle} subtitle={pageSubtitle} />

        <main className="flex-1 space-y-6 p-6">
          {/* Stats Section */}
          {stats && stats.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stats.map((stat, index) => (
                <StatsCard
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  change={stat.change}
                />
              ))}
            </div>
          )}

          {/* Table Section */}
          <DataCard
            title={tableTitle}
            subtitle={tableSubtitle}
            action={
              actionButtons.length > 0 ? (
                <div className="flex items-center gap-2">
                  {actionButtons.map((button, index) => (
                    <ActionButton
                      key={index}
                      variant={button.variant || "secondary"}
                      size={button.size || "sm"}
                      icon={button.icon}
                      onClick={button.onClick}
                    >
                      {button.label}
                    </ActionButton>
                  ))}
                </div>
              ) : undefined
            }
          >
            {/* Search */}
            <div className="mb-4">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchValue}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border/50 bg-muted/30 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Table or Empty State */}
            <DataTable
              data={filteredData}
              columns={columns}
              emptyState={
                emptyState ? (
                  <EmptyState
                    icon={emptyState.icon}
                    title={emptyState.title}
                    description={emptyState.description}
                    action={emptyState.action}
                  />
                ) : undefined
              }
            />

            {/* Additional children content */}
            {children}
          </DataCard>
        </main>
      </div>
    </div>
  );
}

