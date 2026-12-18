import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/loginPage";
import MainLayout from "./layouts/mainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />
  },

  {
    path: "home",
    element: <MainLayout />
  }
]);

export default router;
