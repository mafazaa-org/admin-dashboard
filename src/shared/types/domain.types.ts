export interface DomainData {
  id?: string;
  domain: string;
  reason: string;
  category: string;
}

export interface DomainEntry {
  id: string;
  domain: string;
  category: string;
  reason: string;
  addedAt: string;
  status: "active" | "inactive";
}
