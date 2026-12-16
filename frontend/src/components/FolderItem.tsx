import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Icon } from "lucide-react";

type FolderItemProp = {
  folderData: string[],
}

const FolderItem = ({ folderData }: FolderItemProp) => {
  return (

    <Item variant="outline" size="sm" className="pseudo-button">
      <ItemContent>
        <ItemTitle>{folderData}</ItemTitle>
      </ItemContent>

    </Item>


  )
}

export default FolderItem;
