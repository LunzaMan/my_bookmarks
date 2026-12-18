import { useEffect, useState } from "react";
import MainLayout from "./layouts/mainLayout";
import { getSystemTheme, ThemeContext, type resolvedTheme } from "./contexts/ThemeContext";
import LoginPage from "./pages/loginPage";
import { RouterProvider } from "react-router";
import router from "./router";

const App = () => {

  const [resolvedTheme, setTheme] = useState<resolvedTheme>(getSystemTheme())

  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark")
  }, [resolvedTheme])

  return (
    <ThemeContext value={{ resolvedTheme, setTheme }}>
      <RouterProvider router={router} />
    </ThemeContext>
  )
};

export default App;
