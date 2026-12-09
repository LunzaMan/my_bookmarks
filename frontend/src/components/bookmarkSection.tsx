import BookmarkItem from "./bookmarkItem";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ItemGroup } from "./ui/item";

const BookmarkSection = () => {
  return (
    <>
      <ItemGroup>
        <BookmarkItem />

        <BookmarkItem />
        <BookmarkItem />
        <BookmarkItem />
        <BookmarkItem />
      </ItemGroup>
    </>
  )
}

export default BookmarkSection;
