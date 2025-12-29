import { cn } from "@/shared/utils/utils";
import {
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
  ShieldBan,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavItem {
  icon: LucideIcon;
  label: string;
  href: string;
  badge?: number;
}

interface DashboardSidebarProps {
  className?: string;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "لوحة التحكم", href: "/" },
  { icon: ShieldBan, label: "القائمة السوداء", href: "/blacklist" },
  { icon: ShieldCheck, label: "القائمة البيضاء", href: "/whitelist" },
  { icon: Users, label: "المستخدمون", href: "/users" },
];

export function DashboardSidebar({ className }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen flex-col border-l border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 flex-shrink-0",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-border/50 px-4">
        <div className="flex items-center justify-center flex-1">
          {!collapsed ? (
            <img
              src="/mafazaa logo 2.jpg"
              alt="Mafazaa Logo"
              className="h-12 w-auto object-contain"
            />
          ) : (
            <img
              src="/mafazaa logo 2.jpg"
              alt="Mafazaa Logo"
              className="h-10 w-10 object-contain"
            />
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground flex-shrink-0"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5 rotate-180" />
          ) : (
            <ChevronLeft className="h-5 w-5 rotate-180" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                collapsed ? "w-full" : "w-56"
              )}
            >
              <item.icon className={cn("h-5 w-5 flex-shrink-0")} />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate" title={item.label}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>
      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-border/50 p-4">
          <div className="rounded-lg bg-muted/30 p-3">
            <p className="text-xs text-muted-foreground">النطاقات المحمية</p>
            <p className="text-lg font-semibold text-foreground">1,247</p>
          </div>
        </div>
      )}
    </aside>
  );
}
