"use client";

import { RefreshCcw } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  TagsInput,
  TagsInputClear,
  TagsInputInput,
  TagsInputItem,
  TagsInputList,
} from "@/components/ui/tags-input";

type TagsFieldProp = {
  tags: string[],
  setTags: React.Dispatch<React.SetStateAction<string[]>>
}


const TagsField = ({ tags, setTags }: TagsFieldProp) => {

  return (
    <TagsInput value={tags} onValueChange={setTags} editable addOnPaste>
      <TagsInputList>
        {tags.map((trick) => (
          <TagsInputItem key={trick} value={trick}>
            {trick}
          </TagsInputItem>
        ))}
        <TagsInputInput placeholder="Add tags..." />
      </TagsInputList>
      <TagsInputClear asChild>
        <Button variant="outline">
          <RefreshCcw className="h-4 w-4" />
          Clear
        </Button>
      </TagsInputClear>
    </TagsInput>
  )
}

export default TagsField;

