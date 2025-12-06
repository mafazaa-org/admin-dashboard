import { ActionButton } from "@/shared/components/ActionButton";
import { ActivityItem } from "@/shared/components/ActivityItem";
import { DashboardHeader } from "@/shared/components/DashboardHeader";
import { DashboardSidebar } from "@/shared/components/DashboardSidebar";
import { DataCard } from "@/shared/components/DataCard";
import { DataTable } from "@/shared/components/DataTable";
import { StatsCard } from "@/shared/components/StatsCard";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Activity, Users, ShieldBan, ShieldCheck, AlertTriangle } from "lucide-react";

interface TableItem {
  id: string;
  domain: string;
  requests: number;
  status: "blocked" | "allowed" | "warning";
}

const tableData: TableItem[] = [
  { id: "1", domain: "malware-site.com", requests: 1234, status: "blocked" },
  { id: "2", domain: "trusted-cdn.net", requests: 892, status: "allowed" },
  { id: "3", domain: "suspicious.io", requests: 567, status: "warning" },
  { id: "4", domain: "safe-api.com", requests: 445, status: "allowed" },
  { id: "5", domain: "spam-domain.org", requests: 234, status: "blocked" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex flex-1 flex-col">
        <DashboardHeader title="لوحة التحكم" subtitle="مرحباً بعودتك! إليك نظرة عامة على شبكتك." />

        <main className="flex-1 space-y-6 p-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="إجمالي الطلبات"
              value="284,532"
              icon={Activity}
              change={{ value: 12.5, type: "increase" }}
            />
            <StatsCard
              title="النطاقات المحظورة"
              value="1,247"
              icon={ShieldBan}
              change={{ value: 8.2, type: "increase" }}
            />
            <StatsCard
              title="القائمة البيضاء"
              value="342"
              icon={ShieldCheck}
              change={{ value: 3.1, type: "increase" }}
            />
            <StatsCard
              title="التهديدات المكتشفة"
              value="89"
              icon={AlertTriangle}
              change={{ value: 2.4, type: "decrease" }}
            />
          </div>

          {/* Bottom Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Domains Table */}
            <DataCard
              title="النشاط الأخير"
              subtitle="أحدث طلبات النطاق"
              className="lg:col-span-2"
              action={
                <ActionButton variant="ghost" size="sm">
                  عرض الكل
                </ActionButton>
              }
            >
              <DataTable
                data={tableData}
                columns={[
                  { key: "domain", header: "النطاق" },
                  { key: "requests", header: "الطلبات" },
                  {
                    key: "status",
                    header: "الحالة",
                    render: (item: TableItem) => (
                      <StatusBadge
                        status={
                          item.status === "blocked"
                            ? "error"
                            : item.status === "allowed"
                            ? "success"
                            : "warning"
                        }
                        label={
                          item.status === "blocked"
                            ? "محظور"
                            : item.status === "allowed"
                            ? "مسموح"
                            : "تحذير"
                        }
                      />
                    ),
                  },
                ]}
              />
            </DataCard>

            {/* Activity Feed */}
            <DataCard title="الأحداث الأخيرة" subtitle="أحدث نشاط النظام">
              <div className="space-y-1 divide-y divide-border/30">
                <ActivityItem
                  icon={ShieldBan}
                  title="تم حظر النطاق"
                  description="malware-site.com added to blacklist"
                  time="2m ago"
                  variant="error"
                />
                <ActivityItem
                  icon={ShieldCheck}
                  title="تم إضافة النطاق للقائمة البيضاء"
                  description="trusted-api.com added to whitelist"
                  time="15m ago"
                  variant="success"
                />
                <ActivityItem
                  icon={AlertTriangle}
                  title="تم اكتشاف تهديد"
                  description="Phishing attempt from suspicious.io"
                  time="1h ago"
                  variant="warning"
                />
                <ActivityItem
                  icon={Users}
                  title="مستخدم جديد"
                  description="admin@company.com joined"
                  time="3h ago"
                />
              </div>
            </DataCard>
          </div>
        </main>
      </div>
    </div>
  );
}
