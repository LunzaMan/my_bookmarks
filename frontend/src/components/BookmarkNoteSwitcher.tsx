import { useContext, useState } from "react";
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import { BookmarkNoteContext, type SidebarSections } from "@/contexts/BookmarkNoteContext";


const BookmarkNoteSwitcher = () => {

  const activeSectionContext = useContext(BookmarkNoteContext);

  return (
    <ButtonGroup className="flex" >
      <Button onClick={() => {
        activeSectionContext.setActiveSidebarSection("bookmark")
      }} >
        Bookmarks
      </Button>

      <Button
        onClick={() => {
          activeSectionContext.setActiveSidebarSection("note")
        }}
      >Notes</Button>
    </ButtonGroup>
  )
}

export default BookmarkNoteSwitcher;
