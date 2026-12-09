import { useContext } from "react";
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import { BookmarkNoteContext } from "@/contexts/BookmarkNoteContext";


const BookmarkNoteSwitcher = () => {

  const activeSectionContext = useContext(BookmarkNoteContext);

  return (
    <ButtonGroup className="flex w-full" >
      <Button
        className="flex-1"
        onClick={() => {
          activeSectionContext.setActiveSidebarSection("bookmark")
        }} >
        Bookmarks
      </Button>

      <Button
        className="flex-1"
        onClick={() => {
          activeSectionContext.setActiveSidebarSection("note")
        }}
      >Notes</Button>

      <Button
        className="flex-1"
        onClick={() => {
          activeSectionContext.setActiveSidebarSection("all")
        }}
      >
        Both
      </Button>
    </ButtonGroup>
  )
}

export default BookmarkNoteSwitcher;
