import { ItemGroup } from "./ui/item";
import FolderItem from "./FolderItem";

const FolderSection = () => {

  const folder = ["a", "b", "c", "d", "e"]
  return (
    <ItemGroup>
      {folder.map((index, item) => (
        <FolderItem key={index} folderData={item} />

      ))}
    </ItemGroup>
  )
}

export default FolderSection;
