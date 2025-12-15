import { RouteObject } from "react-router-dom";
import DashboardPage from "@/dashboard/pages/DashboardPage";
import BlacklistPage from "@/blacklist/pages/BlacklistPage";
import WhitelistPage from "@/whitelist/pages/WhitelistPage";
import NotFound from "@/shared/pages/NotFound";
import LoginPage from "@/auth/pages/LoginPage";
import UsersPage from "@/users/pages/UsersPage";
import { ProtectedRoute } from "@/shared/components/ProtectedRoute";

export const routes: RouteObject[] = [
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/blacklist",
    element: (
      <ProtectedRoute>
        <BlacklistPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/whitelist",
    element: (
      <ProtectedRoute>
        <WhitelistPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/users",
    element: (
      <ProtectedRoute>
        <UsersPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
