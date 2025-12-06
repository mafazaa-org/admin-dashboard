import { useState } from "react";
import { DomainEntry } from "../components/domain/DomainTable";
import { DomainData } from "../components/domain/DomainDialog";

const generateId = () => Math.random().toString(36).substr(2, 9);

export function useDomains(type: "blacklist" | "whitelist") {
  const initialData: DomainEntry[] =
    type === "blacklist"
      ? [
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
        ]
      : [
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
