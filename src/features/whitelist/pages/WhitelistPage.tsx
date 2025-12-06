import { useState } from "react";
import { Plus, Search, ShieldCheck, Download, Upload } from "lucide-react";
import {
  DashboardHeader,
  DashboardSidebar,
  DataCard,
  StatsCard,
  ActionButton,
  EmptyState,
} from "@/shared/components";
import { DomainDialog, DomainData } from "@/shared/components/domain/DomainDialog";
import { DomainTable, DomainEntry } from "@/shared/components/domain/DomainTable";
import { useDomains } from "@/shared/hooks/useDomains";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function WhitelistPage() {
  const { domains, addDomain, editDomain, deleteDomain } = useDomains("whitelist");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"add" | "edit">("add");
  const [editingDomain, setEditingDomain] = useState<DomainData | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingEntry, setDeletingEntry] = useState<DomainEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDomains = domains.filter(
    (d) =>
      d.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setDialogMode("add");
    setEditingDomain(undefined);
    setDialogOpen(true);
  };

  const handleEdit = (entry: DomainEntry) => {
    setDialogMode("edit");
    setEditingDomain({
      id: entry.id,
      domain: entry.domain,
      reason: entry.reason,
      category: entry.category,
    });
    setDialogOpen(true);
  };

  const handleDelete = (entry: DomainEntry) => {
    setDeletingEntry(entry);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (deletingEntry) {
      deleteDomain(deletingEntry.id);
    }
    setDeleteDialogOpen(false);
    setDeletingEntry(null);
  };

  const handleSubmit = (data: DomainData) => {
    if (dialogMode === "add") {
      addDomain(data);
    } else {
      editDomain(data);
    }
  };

  const activeCount = domains.filter((d) => d.status === "active").length;

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex flex-1 flex-col">
        <DashboardHeader
          title="Whitelist Management"
          subtitle="Allow trusted domains through your network"
        />

        <main className="flex-1 space-y-6 p-6">
          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <StatsCard
              title="Total Allowed"
              value={domains.length}
              icon={ShieldCheck}
              change={{ value: 8, type: "increase" }}
            />
            <StatsCard
              title="Active Rules"
              value={activeCount}
              change={{ value: 3, type: "increase" }}
            />
            <StatsCard
              title="Requests Today"
              value="15,432"
              change={{ value: 18, type: "increase" }}
            />
          </div>

          {/* Domain List */}
          <DataCard
            title="Trusted Domains"
            subtitle={`${domains.length} domains in whitelist`}
            action={
              <div className="flex items-center gap-2">
                <ActionButton variant="secondary" size="sm" icon={Download}>
                  Export
                </ActionButton>
                <ActionButton variant="secondary" size="sm" icon={Upload}>
                  Import
                </ActionButton>
                <ActionButton variant="primary" size="sm" icon={Plus} onClick={handleAdd}>
                  Add Domain
                </ActionButton>
              </div>
            }
          >
            {/* Search */}
            <div className="mb-4">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search domains..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border/50 bg-muted/30 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {filteredDomains.length > 0 ? (
              <DomainTable
                data={filteredDomains}
                type="whitelist"
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ) : (
              <EmptyState
                icon={ShieldCheck}
                title="No trusted domains"
                description="Add domains to your whitelist to allow unrestricted access."
                action={
                  <ActionButton variant="primary" icon={Plus} onClick={handleAdd}>
                    Add First Domain
                  </ActionButton>
                }
              />
            )}
          </DataCard>
        </main>
      </div>

      {/* Add/Edit Dialog */}
      <DomainDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        type="whitelist"
        mode={dialogMode}
        initialData={editingDomain}
        onSubmit={handleSubmit}
      />

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="glass-card border-border/50">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Domain</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove{" "}
              <span className="font-medium text-foreground">
                {deletingEntry?.domain}
              </span>{" "}
              from the whitelist? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border/50 bg-muted/30">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
