import FolderCombobox from "@/components/folderCombobox";
import TagsField from "@/components/tagsField";
import TagsCombobox from "@/components/tagsField";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const EditView = () => {

  const folderList = ["A", "B", "C", "DD"]

  const [tags, setTags] = useState([]);

  return (
    <FieldSet>
      {/* <FieldLegend>Title</FieldLegend> */}
      <FieldGroup>

        <Field>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input id="title" autoComplete="off" placeholder="Old Bookmark name" />
        </Field>

        <Field>
          <FieldLabel htmlFor="url">URL*</FieldLabel>
          <Input required id="url" autoComplete="off" placeholder="URL" aria-invalid />
        </Field>

        <Field>
          <FieldLabel htmlFor="folder">Folder</FieldLabel>
          <FolderCombobox folders={folderList} />
        </Field>

        <Field>
          <FieldLabel htmlFor="tags">Tags</FieldLabel>
          <TagsField tags={tags} setTags={setTags} />
        </Field>


        <Field>
          <FieldLabel htmlFor="description">description</FieldLabel>
          {/* TODO: Either make the right side and left side independently scrollable or make the inside of description scrollable */}
          <Textarea id="description" placeholder="description"></Textarea>
        </Field>

      </FieldGroup>

    </FieldSet>
  )
}

export default EditView;
