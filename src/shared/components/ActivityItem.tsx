import { cn } from "@/shared/utils/utils";
import { LucideIcon } from "lucide-react";

interface ActivityItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  time: string;
  variant?: "default" | "success" | "warning" | "error";
  className?: string;
}

export function ActivityItem({
  icon: Icon,
  title,
  description,
  time,
  variant = "default",
  className,
}: ActivityItemProps) {
  const iconStyles = {
    default: "bg-muted text-muted-foreground",
    success: "bg-success/20 text-success",
    warning: "bg-warning/20 text-warning",
    error: "bg-destructive/20 text-destructive",
  };

  return (
    <div className={cn("flex items-start gap-3 py-3", className)}>
      <div className={cn("rounded-lg p-2", iconStyles[variant])}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <span className="text-xs text-muted-foreground">{time}</span>
    </div>
  );
}
