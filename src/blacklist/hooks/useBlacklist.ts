import { useState } from "react";
import { DomainEntry } from "@/shared/types/domain.types";
import { DomainData } from "@/shared/types/domain.types";
import { useDialog } from "@/shared/components/DialogHost";

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialData: DomainEntry[] = [
  {
    id: "1",
    domain: "malware-site.com",
    category: "Malware",
    reason: "Known malware distribution site",
    addedAt: "2024-01-15",
    status: "active",
  },
  {
    id: "2",
    domain: "phishing-example.net",
    category: "Phishing",
    reason: "Reported phishing attempts",
    addedAt: "2024-01-14",
    status: "active",
  },
  {
    id: "3",
    domain: "spam-domain.org",
    category: "Spam",
    reason: "High volume spam origin",
    addedAt: "2024-01-12",
    status: "inactive",
  },
  {
    id: "4",
    domain: "adult-content.xxx",
    category: "Adult Content",
    reason: "Explicit content not allowed",
    addedAt: "2024-01-10",
    status: "active",
  },
  {
    id: "5",
    domain: "gambling-site.bet",
    category: "Gambling",
    reason: "Online gambling prohibited",
    addedAt: "2024-01-08",
    status: "active",
  },
];

export function useBlacklist() {
  const [domains, setDomains] = useState<DomainEntry[]>(initialData);
  const { openDialog, closeDialog } = useDialog();

  const addDomain = (data: DomainData) => {
    const newEntry: DomainEntry = {
      id: generateId(),
      domain: data.domain,
      category: data.category,
      reason: data.reason,
      addedAt: new Date().toISOString().split("T")[0],
      status: "active",
    };
    setDomains((prev) => [newEntry, ...prev]);
  };

  const editDomain = (data: DomainData) => {
    setDomains((prev) =>
      prev.map((d) =>
        d.id === data.id
          ? { ...d, domain: data.domain, category: data.category, reason: data.reason }
          : d
      )
    );
  };

  const deleteDomain = (id: string) => {
    setDomains((prev) => prev.filter((d) => d.id !== id));
  };

  const handleAdd = () => {
    openDialog("add-domain-blacklist", {
      onSubmit: (data: DomainData) => {
        addDomain(data);
      },
    });
  };

  const handleEdit = (entry: DomainEntry) => {
    openDialog("edit-domain-blacklist", {
      initialData: {
        id: entry.id,
        domain: entry.domain,
        reason: entry.reason,
        category: entry.category,
      },
      onSubmit: (data: DomainData) => {
        editDomain(data);
      },
    });
  };

  const handleDelete = (entry: DomainEntry) => {
    openDialog("delete-domain", {
      title: "حذف النطاق",
      description: "هل أنت متأكد من إزالة",
      itemName: entry.domain,
      onConfirm: () => {
        deleteDomain(entry.id);
        closeDialog("delete-domain");
      },
    });
  };

  return {
    domains,
    addDomain,
    editDomain,
    deleteDomain,
    handleAdd,
    handleEdit,
    handleDelete,
  };
}
