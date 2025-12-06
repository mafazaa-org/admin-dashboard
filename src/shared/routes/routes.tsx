import { RouteObject } from "react-router-dom";
import DashboardPage from "@/dashboard/pages/DashboardPage";
import BlacklistPage from "@/blacklist/pages/BlacklistPage";
import WhitelistPage from "@/whitelist/pages/WhitelistPage";
import NotFound from "@/shared/pages/NotFound";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <DashboardPage />,
  },
  {
    path: "/blacklist",
    element: <BlacklistPage />,
  },
  {
    path: "/whitelist",
    element: <WhitelistPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
