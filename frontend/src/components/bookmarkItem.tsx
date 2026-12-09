import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Icon } from "lucide-react";

const BookmarkItem = () => {
  return (

    <Item variant="outline"
      size="sm"
      render={<a href="#">

        <ItemContent>
          <ItemTitle>Bookmark 1</ItemTitle>
        </ItemContent>

      </a>} />

  )
}

export default BookmarkItem;
