import { DomainEntry } from "@/shared/types/domain.types";

/**
 * Gets the status badge variant based on entry status and list type
 */
export function getStatusBadgeVariant(
  entry: DomainEntry,
  type: "blacklist" | "whitelist"
): "error" | "success" | "default" {
  if (entry.status === "active") {
    return type === "blacklist" ? "error" : "success";
  }
  return "default";
}

/**
 * Gets the status label in Arabic
 */
export function getStatusLabel(status: "active" | "inactive"): string {
  return status === "active" ? "نشط" : "غير نشط";
}

