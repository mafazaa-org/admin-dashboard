import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export interface StatsItem {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: {
    value: number;
    type: "increase" | "decrease";
  };
}

export interface ActionButtonConfig {
  label: string;
  icon?: LucideIcon;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
}

export interface TableColumn<T> {
  key: string;
  header: string;
  width?: string;
  render?: (item: T) => ReactNode;
}
