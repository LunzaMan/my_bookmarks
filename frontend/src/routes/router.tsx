import MainLayout from "@/layouts/mainLayout";
import LoginPage from "@/pages/loginPage";
import { createBrowserRouter } from "react-router";
import GuestRoute from "./guestRoute";
import ProtectedRoute from "./protectedRoute";

const router = createBrowserRouter([

  {
    element: <GuestRoute />,
    children: [
      {
        path: "/",
        element: <LoginPage />
      }
    ]
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/home",
        element: <MainLayout />
      },
    ]
  }

]);

export default router;
