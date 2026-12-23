import { MonitorSmartphone, Moon, Sun, SunMoon } from "lucide-react"
import { DropdownMenuItem, DropdownMenuPortal, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "./ui/dropdown-menu"

import { useContext } from "react"
import { getSystemTheme, ThemeContext } from "@/contexts/ThemeContext"

const DarkModeSubMenu = () => {

  const themeContext = useContext(ThemeContext)

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <SunMoon />
        Dark Mode
      </DropdownMenuSubTrigger>

      <DropdownMenuPortal>
        <DropdownMenuSubContent>
          <DropdownMenuItem onClick={() => themeContext.setTheme("light")} >
            <Sun />
            Light
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => themeContext.setTheme("dark")}>
            <Moon />
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => {
            const systemTheme = getSystemTheme()
            themeContext.setTheme(systemTheme)
          }}>
            <MonitorSmartphone />
            Follow System
          </DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuPortal>

    </DropdownMenuSub>
  )
}

export default DarkModeSubMenu;
