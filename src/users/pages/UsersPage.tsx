import { useUsers } from "@/users/hooks/useUsers";
import { PageLayout } from "@/shared/components/PageLayout";
import { TableColumn } from "@/shared/types/table.types";
import { User } from "@/shared/types/user.types";
import { BadgeCheck, Shield, UserCircle, Users } from "lucide-react";
import { StatusBadge } from "@/shared/components/StatusBadge";

const UsersPage = () => {
  const { users, isLoading, isError, deleteUser, isDeleting } = useUsers();

  const columns: TableColumn<User>[] = [
    {
      key: "name",
      header: "الاسم",
      render: (user) => (
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-white">
            <UserCircle className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground ltr">{user._id}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "الدور",
      render: (user) => (
        <span className="inline-flex items-center gap-1 rounded-md bg-muted/50 px-2 py-1 text-xs font-medium text-foreground">
          <Shield className="h-3 w-3" />
          {user.role}
        </span>
      ),
    },
    {
      key: "isGuest",
      header: "نوع المستخدم",
      render: (user) => (
        <StatusBadge
          status={user.isGuest ? "warning" : "success"}
          label={user.isGuest ? "زائر" : "حساب مسجل"}
        />
      ),
    },
    {
      key: "actions",
      header: "الإجراءات",
      render: (user) => (
        <button
          className="text-xs text-destructive hover:underline disabled:opacity-50"
          disabled={isDeleting}
          onClick={() => deleteUser(user._id)}
        >
          حذف
        </button>
      ),
    },
  ];

  const data = isLoading || isError ? [] : users;

  return (
    <PageLayout<User>
      pageTitle="إدارة المستخدمين"
      pageSubtitle="عرض وإدارة مستخدمي نظام مفازة"
      stats={[
        {
          title: "إجمالي المستخدمين",
          value: users.length,
          icon: Users,
          change: { value: 0, type: "increase" },
        },
        {
          title: "حسابات الزوار",
          value: users.filter((u) => u.isGuest).length,
          icon: BadgeCheck,
          change: { value: 0, type: "increase" },
        },
      ]}
      tableTitle={isLoading ? "جاري جلب المستخدمين..." : "قائمة المستخدمين"}
      tableSubtitle={isError ? "حدث خطأ أثناء جلب المستخدمين" : `${users.length} مستخدم في النظام`}
      data={data}
      columns={columns}
      searchPlaceholder="بحث عن مستخدم بالاسم..."
      filterFunction={(user, query) =>
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user._id.toLowerCase().includes(query.toLowerCase())
      }
    />
  );
};

export default UsersPage;



