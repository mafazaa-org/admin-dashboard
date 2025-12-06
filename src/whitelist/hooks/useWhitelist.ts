import { useState } from "react";
import { DomainEntry } from "@/shared/types/domain.types";
import { DomainData } from "@/shared/types/domain.types";
import { useDialog } from "@/shared/components/DialogHost";

const generateId = () => Math.random().toString(36).substr(2, 9);

const initialData: DomainEntry[] = [
  {
    id: "1",
    domain: "google.com",
    category: "Business",
    reason: "Essential business tool",
    addedAt: "2024-01-15",
    status: "active",
  },
  {
    id: "2",
    domain: "github.com",
    category: "Business",
    reason: "Development platform",
    addedAt: "2024-01-14",
    status: "active",
  },
  {
    id: "3",
    domain: "slack.com",
    category: "Business",
    reason: "Team communication",
    addedAt: "2024-01-12",
    status: "active",
  },
  {
    id: "4",
    domain: "microsoft.com",
    category: "Trusted",
    reason: "Trusted software provider",
    addedAt: "2024-01-10",
    status: "active",
  },
  {
    id: "5",
    domain: "aws.amazon.com",
    category: "Business",
    reason: "Cloud infrastructure",
    addedAt: "2024-01-08",
    status: "inactive",
  },
];

export function useWhitelist() {
  const [domains, setDomains] = useState<DomainEntry[]>(initialData);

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

  return {
    domains,
    addDomain,
    editDomain,
    deleteDomain,
  };
}
