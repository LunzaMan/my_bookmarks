import ProfileButton from "@/components/profileButton";
import SearchBar from "@/components/searchBar";
import AppSidebar from "@/components/sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { BookmarkNoteContext, type SidebarSections } from "@/contexts/BookmarkNoteContext";
import BookmarksListPage from "@/pages/bookmarksListPage";
import { useState } from "react";

const MainLayout = () => {


  const [activeSidebarSection, setActiveSidebarSection] = useState<SidebarSections>("all");

  return (

    <BookmarkNoteContext.Provider
      value={{ activeSidebarSection, setActiveSidebarSection }}
    >
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="flex">
          <header className="flex justify-between p-2  z-50 gap-2  bg-sidebar">

            {/* Left side */}
            <div className=" items-center">
              <SidebarTrigger />
            </div>

            {/* Middle */}
            <div className=" items-center">
              <SearchBar />
            </div>

            {/* Right Side  */}
            <div className=" items-center">
              <ProfileButton />
            </div>

          </header>

          <div className="flex-1 p-4 overflow-auto ">
            {/* use router later */}
            <BookmarksListPage />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </BookmarkNoteContext.Provider>
  )
}

export default MainLayout;
