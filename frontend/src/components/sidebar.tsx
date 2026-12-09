import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import BookmarkNoteSwitcher from "./bookmarkNoteSwitcher";
import { Button } from "./ui/button";
import { useContext } from "react";
import { BookmarkNoteContext } from "@/contexts/BookmarkNoteContext";
import FolderSection from "./folderSection";

const AppSidebar = () => {


  const activeSection = useContext(BookmarkNoteContext).activeSidebarSection;

  return (
    <Sidebar>

      <SidebarHeader>
        <h2>my_bookmark</h2>
      </SidebarHeader>

      <SidebarContent>

        <SidebarGroup className="flex items-center">
          <div className="flex font-bold">
            FOLDERS
          </div>
        </SidebarGroup>

        <SidebarGroup>
          <Button>All</Button>
        </SidebarGroup>

        <SidebarGroup>
          <Button>Unsorted</Button>
        </SidebarGroup>

        <SidebarGroup>
          <FolderSection />
        </SidebarGroup>

      </SidebarContent>

      <SidebarFooter className="flex items-center ">
        <BookmarkNoteSwitcher />
      </SidebarFooter>

    </Sidebar>
  )
}

export default AppSidebar;
