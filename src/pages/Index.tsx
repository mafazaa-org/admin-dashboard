import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Clock,
  AlertCircle,
  Package,
  UserPlus,
  CreditCard,
} from "lucide-react";
import {
  StatsCard,
  DataCard,
  ChartCard,
  StatusBadge,
  ProgressBar,
  DashboardHeader,
  DashboardSidebar,
  DataTable,
  ActionButton,
  ActivityItem,
} from "@/components/dashboard";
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

const revenueData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Apr", value: 4500 },
  { name: "May", value: 6000 },
  { name: "Jun", value: 5500 },
  { name: "Jul", value: 7000 },
];

const ordersData = [
  { name: "Mon", orders: 120 },
  { name: "Tue", orders: 180 },
  { name: "Wed", orders: 150 },
  { name: "Thu", orders: 200 },
  { name: "Fri", orders: 280 },
  { name: "Sat", orders: 220 },
  { name: "Sun", orders: 160 },
];

interface Transaction {
  id: string;
  customer: string;
  amount: string;
  status: "success" | "warning" | "error";
  date: string;
}

const transactions: Transaction[] = [
  { id: "#3210", customer: "Ahmed Hassan", amount: "$2,500", status: "success", date: "Dec 5, 2025" },
  { id: "#3209", customer: "Sara Ali", amount: "$1,200", status: "success", date: "Dec 5, 2025" },
  { id: "#3208", customer: "Omar Khan", amount: "$890", status: "warning", date: "Dec 4, 2025" },
  { id: "#3207", customer: "Layla Mahmoud", amount: "$3,100", status: "success", date: "Dec 4, 2025" },
  { id: "#3206", customer: "Youssef Salem", amount: "$450", status: "error", date: "Dec 3, 2025" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      
      <div className="pl-64 transition-all duration-300">
        <DashboardHeader
          title="Dashboard"
          subtitle="Welcome back! Here's what's happening today."
        />

        <main className="p-6">
          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Revenue"
              value="$45,231"
              change={{ value: 12.5, type: "increase" }}
              icon={DollarSign}
            />
            <StatsCard
              title="Active Users"
              value="2,350"
              change={{ value: 8.2, type: "increase" }}
              icon={Users}
            />
            <StatsCard
              title="Total Orders"
              value="1,234"
              change={{ value: 3.1, type: "decrease" }}
              icon={ShoppingCart}
            />
            <StatsCard
              title="Growth Rate"
              value="23.5%"
              change={{ value: 4.5, type: "increase" }}
              icon={TrendingUp}
            />
          </div>

          {/* Charts Row */}
          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <ChartCard
              title="Revenue Overview"
              subtitle="Monthly revenue performance"
            >
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(174, 100%, 42%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(174, 100%, 42%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(204, 40%, 25%)" />
                    <XAxis
                      dataKey="name"
                      stroke="hsl(200, 30%, 60%)"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="hsl(200, 30%, 60%)"
                      fontSize={12}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(204, 51%, 16%)",
                        border: "1px solid hsl(204, 40%, 30%)",
                        borderRadius: "8px",
                        color: "hsl(180, 100%, 95%)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(174, 100%, 42%)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard
              title="Weekly Orders"
              subtitle="Order volume by day"
            >
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ordersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(204, 40%, 25%)" />
                    <XAxis
                      dataKey="name"
                      stroke="hsl(200, 30%, 60%)"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="hsl(200, 30%, 60%)"
                      fontSize={12}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(204, 51%, 16%)",
                        border: "1px solid hsl(204, 40%, 30%)",
                        borderRadius: "8px",
                        color: "hsl(180, 100%, 95%)",
                      }}
                    />
                    <Bar
                      dataKey="orders"
                      fill="hsl(168, 100%, 52%)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>

          {/* Data Row */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Transactions Table */}
            <DataCard
              title="Recent Transactions"
              subtitle="Latest payment activity"
              action={
                <ActionButton variant="ghost" size="sm">
                  View All
                </ActionButton>
              }
              className="lg:col-span-2"
            >
              <DataTable
                data={transactions}
                columns={[
                  { key: "id", header: "Order ID" },
                  { key: "customer", header: "Customer" },
                  { key: "amount", header: "Amount" },
                  {
                    key: "status",
                    header: "Status",
                    render: (item: Transaction) => (
                      <StatusBadge
                        status={item.status}
                        label={
                          item.status === "success"
                            ? "Completed"
                            : item.status === "warning"
                            ? "Pending"
                            : "Failed"
                        }
                      />
                    ),
                  },
                  { key: "date", header: "Date" },
                ]}
              />
            </DataCard>

            {/* Activity Feed */}
            <DataCard
              title="Recent Activity"
              subtitle="Latest system events"
            >
              <div className="space-y-4">
                <ActivityItem
                  icon={UserPlus}
                  title="New user registered"
                  description="Ahmed joined the platform"
                  time="2m ago"
                  iconColor="success"
                />
                <ActivityItem
                  icon={CreditCard}
                  title="Payment received"
                  description="Order #3210 completed"
                  time="15m ago"
                  iconColor="primary"
                />
                <ActivityItem
                  icon={Package}
                  title="Order shipped"
                  description="Order #3209 in transit"
                  time="1h ago"
                  iconColor="warning"
                />
                <ActivityItem
                  icon={AlertCircle}
                  title="Low stock alert"
                  description="Product SKU-001 running low"
                  time="2h ago"
                  iconColor="destructive"
                />
              </div>
            </DataCard>
          </div>

          {/* Progress Section */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <DataCard title="Project Progress">
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">Website Redesign</span>
                    <span className="text-foreground font-medium">75%</span>
                  </div>
                  <ProgressBar value={75} variant="gradient" />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">Mobile App</span>
                    <span className="text-foreground font-medium">45%</span>
                  </div>
                  <ProgressBar value={45} />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">API Integration</span>
                    <span className="text-foreground font-medium">90%</span>
                  </div>
                  <ProgressBar value={90} variant="gradient" />
                </div>
              </div>
            </DataCard>

            <DataCard title="Quick Actions" className="lg:col-span-2">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <ActionButton variant="gradient" icon={UserPlus}>
                  Add User
                </ActionButton>
                <ActionButton variant="secondary" icon={Package}>
                  New Order
                </ActionButton>
                <ActionButton variant="secondary" icon={CreditCard}>
                  Payment
                </ActionButton>
                <ActionButton variant="ghost" icon={TrendingUp}>
                  Reports
                </ActionButton>
              </div>
            </DataCard>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
