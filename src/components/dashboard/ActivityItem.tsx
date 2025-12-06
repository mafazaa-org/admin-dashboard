import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  time: string;
  iconColor?: "primary" | "success" | "warning" | "destructive";
  className?: string;
}

export function ActivityItem({
  icon: Icon,
  title,
  description,
  time,
  iconColor = "primary",
  className,
}: ActivityItemProps) {
  const iconColorStyles = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    destructive: "bg-destructive/10 text-destructive",
  };

  return (
    <div className={cn("flex items-start gap-4", className)}>
      <div className={cn("rounded-lg p-2", iconColorStyles[iconColor])}>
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
