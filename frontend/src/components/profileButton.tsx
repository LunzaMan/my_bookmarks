import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getSystemTheme, ThemeContext } from "@/contexts/ThemeContext"
import { MonitorSmartphone, Moon, Settings, Sun, SunMoon } from "lucide-react"
import { useContext } from "react"

const ProfileButton = () => {

  const themeContext = useContext(ThemeContext)

  return (
    <DropdownMenu>

      <DropdownMenuTrigger render={
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      }>
      </DropdownMenuTrigger>

      <DropdownMenuContent>

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Settings />
            Settings
          </DropdownMenuItem>

          <DropdownMenuItem>
            Logout
          </DropdownMenuItem>

        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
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
        </DropdownMenuGroup>

      </DropdownMenuContent>

    </DropdownMenu>

  )
}

export default ProfileButton;
