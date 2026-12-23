import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import DarkModeSubMenu from "./darkModeSubMenu";
import { Settings } from "lucide-react";
import LogoutMenuItem from "./logoutMenuItem";

const ProfileButton = () => {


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

          <LogoutMenuItem />
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DarkModeSubMenu />
        </DropdownMenuGroup>

      </DropdownMenuContent>

    </DropdownMenu>

  )
}

export default ProfileButton;
