import React, { Children, useContext, useState } from "react";


export type SidebarSections = "bookmark" | "note" | "all";

export type BookmarkNoteContextType = {
  activeSidebarSection: SidebarSections,
  setActiveSidebarSection: React.Dispatch<React.SetStateAction<SidebarSections>>
}

export const BookmarkNoteContext = React.createContext<BookmarkNoteContextType>(null);


