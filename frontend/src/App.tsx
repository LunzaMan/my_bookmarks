import { useEffect, useState } from "react";
import { getSystemTheme, ThemeContext, type resolvedTheme } from "./contexts/ThemeContext";
import { RouterProvider } from "react-router";
import router from "./routes/router";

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
