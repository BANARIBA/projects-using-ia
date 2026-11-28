import { createBrowserRouter, Navigate } from "react-router";
import { DashboardLayout } from "./shared/layouts/DashboardLayout";
import { menuRoutes } from "./shared/consts";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      ...menuRoutes.map((route) => ({
        path: route.to,
        element: route.component,
      })),
      {
        path: "",
        element: <Navigate to={menuRoutes[0].to} replace />,
      },
    ],
  },
]);
