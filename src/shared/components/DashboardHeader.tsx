import { Bell, LogOut, Search, Settings, User } from "lucide-react";
import { cn } from "@/shared/utils/utils";
import { version } from "@/shared/config/version";
import { useAuth } from "@/shared/hooks/useAuth";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function DashboardHeader({
  title,
  subtitle,
  className,
}: DashboardHeaderProps) {
  const { user, logout } = useAuth();

  return (
    <header
      className={cn(
        "flex flex-col gap-4 border-b border-border/50 bg-background/80 px-6 py-4 backdrop-blur-sm md:flex-row md:items-center md:justify-between",
        className
      )}
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="بحث..."
            className="h-10 w-64 rounded-lg border border-border/50 bg-muted/30 pr-10 pl-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Actions */}
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute left-1 top-1 h-2 w-2 rounded-full bg-primary" />
        </button>

        <button className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground">
          <Settings className="h-5 w-5" />
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 bg-muted/30">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-xs font-semibold text-white">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden text-right text-xs md:block">
            <p className="font-medium text-foreground line-clamp-1">
              {user?.name ?? "مستخدم غير معروف"}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {user?.isGuest ? "زائر" : user?.role ?? "–"}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="h-3 w-3" />
          <span className="hidden md:inline">تسجيل الخروج</span>
        </button>

        {/* Version */}
        <div className="flex items-center gap-2 rounded-lg px-3 py-1.5 bg-muted/30">
          <span className="text-xs text-muted-foreground">v{version}</span>
        </div>
      </div>
    </header>
  );
}
