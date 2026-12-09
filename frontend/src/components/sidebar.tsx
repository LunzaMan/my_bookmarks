import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import BookmarkNoteSwitcher from "./BookmarkNoteSwitcher";
import { Button } from "./ui/button";
import { useContext } from "react";
import { BookmarkNoteContext } from "@/contexts/BookmarkNoteContext";
import BookmarkSection from "./bookmarkSection";
import NoteSection from "./noteSection";

const AppSidebar = () => {


  const activeSection = useContext(BookmarkNoteContext).activeSidebarSection;

  return (
    <Sidebar>

      <SidebarHeader>
        <h2>my_bookmark</h2>
      </SidebarHeader>

      <SidebarContent>

        <SidebarGroup>
          <Button>All</Button>
        </SidebarGroup>

        <SidebarGroup>
          <Button>Unsorted</Button>
        </SidebarGroup>

        <SidebarGroup>

          {activeSection == "bookmark" ? <BookmarkSection /> : <NoteSection />}

        </SidebarGroup>

      </SidebarContent>

      <SidebarFooter className="flex items-center">
        <BookmarkNoteSwitcher />
      </SidebarFooter>

    </Sidebar>
  )
}

export default AppSidebar;
