import { useEffect, useState } from "react";
import MainLayout from "./layouts/mainLayout";
import { getSystemTheme, ThemeContext, type resolvedTheme } from "./contexts/ThemeContext";

const App = () => {

  const [resolvedTheme, setTheme] = useState<resolvedTheme>(getSystemTheme())

  useEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark")
  }, [resolvedTheme])

  return (
    <ThemeContext value={{ resolvedTheme, setTheme }}>
      <MainLayout />
    </ThemeContext>
  )
};

export default App;
