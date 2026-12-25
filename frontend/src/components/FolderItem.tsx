import type { Folder } from "@/features/folder/folder.types";
import { Field, FieldContent, FieldLabel, FieldTitle } from "./ui/field";
import { RadioGroupItem } from "./ui/radio-group";

type FolderItemProp = {
  folder: Folder,
}

const FolderItem = ({ folder }: FolderItemProp) => {
  return (
    <FieldLabel htmlFor={folder.name}>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>{folder.name}</FieldTitle>
        </FieldContent>
        <RadioGroupItem className="sr-only" value={folder.name} id={folder.name} />
      </Field>
    </FieldLabel>

  )
}

export default FolderItem;
