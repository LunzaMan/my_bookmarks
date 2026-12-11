import { createContext } from "react"


export type resolvedTheme = "light" | "dark"

export type Theme = "light" | "dark" | "system"

export type ThemeContextType = {
  resolvedTheme: resolvedTheme,
  setTheme: React.Dispatch<React.SetStateAction<resolvedTheme>>
}

export const getSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export const ThemeContext = createContext<ThemeContextType | null>(null)



