import {
  DashboardHeader,
  DashboardSidebar,
  StatsCard,
  DataCard,
  ChartCard,
  StatusBadge,
  ProgressBar,
  DataTable,
  ActionButton,
  ActivityItem,
} from "@/shared/components";
import {
  Activity,
  TrendingUp,
  Users,
  Zap,
  Plus,
  ShieldBan,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const chartData = [
  { name: "Mon", blocked: 4000, allowed: 2400 },
  { name: "Tue", blocked: 3000, allowed: 1398 },
  { name: "Wed", blocked: 2000, allowed: 9800 },
  { name: "Thu", blocked: 2780, allowed: 3908 },
  { name: "Fri", blocked: 1890, allowed: 4800 },
  { name: "Sat", blocked: 2390, allowed: 3800 },
  { name: "Sun", blocked: 3490, allowed: 4300 },
];

const barData = [
  { category: "Malware", count: 450 },
  { category: "Phishing", count: 320 },
  { category: "Spam", count: 280 },
  { category: "Adult", count: 150 },
  { category: "Gambling", count: 90 },
];

interface TableItem {
  domain: string;
  requests: number;
  status: "blocked" | "allowed" | "warning";
}

const tableData: TableItem[] = [
  { domain: "malware-site.com", requests: 1234, status: "blocked" },
  { domain: "trusted-cdn.net", requests: 892, status: "allowed" },
  { domain: "suspicious.io", requests: 567, status: "warning" },
  { domain: "safe-api.com", requests: 445, status: "allowed" },
  { domain: "spam-domain.org", requests: 234, status: "blocked" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex flex-1 flex-col">
        <DashboardHeader
          title="Dashboard"
          subtitle="Welcome back! Here's your network overview."
        />

        <main className="flex-1 space-y-6 p-6">
          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Requests"
              value="284,532"
              icon={Activity}
              change={{ value: 12.5, type: "increase" }}
            />
            <StatsCard
              title="Blocked Domains"
              value="1,247"
              icon={ShieldBan}
              change={{ value: 8.2, type: "increase" }}
            />
            <StatsCard
              title="Whitelisted"
              value="342"
              icon={ShieldCheck}
              change={{ value: 3.1, type: "increase" }}
            />
            <StatsCard
              title="Threats Detected"
              value="89"
              icon={AlertTriangle}
              change={{ value: 2.4, type: "decrease" }}
            />
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard
              title="Traffic Overview"
              subtitle="Blocked vs Allowed requests this week"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorAllowed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="allowed"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorAllowed)"
                  />
                  <Area
                    type="monotone"
                    dataKey="blocked"
                    stroke="hsl(var(--destructive))"
                    fillOpacity={1}
                    fill="url(#colorBlocked)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Blocked by Category"
              subtitle="Distribution of blocked content"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis dataKey="category" type="category" stroke="hsl(var(--muted-foreground))" fontSize={12} width={80} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Bottom Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Domains Table */}
            <DataCard
              title="Recent Activity"
              subtitle="Latest domain requests"
              className="lg:col-span-2"
              action={
                <ActionButton variant="ghost" size="sm">
                  View All
                </ActionButton>
              }
            >
              <DataTable
                data={tableData}
                columns={[
                  { key: "domain", header: "Domain" },
                  { key: "requests", header: "Requests" },
                  {
                    key: "status",
                    header: "Status",
                    render: (item: TableItem) => (
                      <StatusBadge
                        status={
                          item.status === "blocked"
                            ? "error"
                            : item.status === "allowed"
                            ? "success"
                            : "warning"
                        }
                        label={item.status}
                      />
                    ),
                  },
                ]}
              />
            </DataCard>

            {/* Activity Feed */}
            <DataCard title="Recent Events" subtitle="Latest system activity">
              <div className="space-y-1 divide-y divide-border/30">
                <ActivityItem
                  icon={ShieldBan}
                  title="Domain Blocked"
                  description="malware-site.com added to blacklist"
                  time="2m ago"
                  variant="error"
                />
                <ActivityItem
                  icon={ShieldCheck}
                  title="Domain Whitelisted"
                  description="trusted-api.com added to whitelist"
                  time="15m ago"
                  variant="success"
                />
                <ActivityItem
                  icon={AlertTriangle}
                  title="Threat Detected"
                  description="Phishing attempt from suspicious.io"
                  time="1h ago"
                  variant="warning"
                />
                <ActivityItem
                  icon={Users}
                  title="New User"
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
