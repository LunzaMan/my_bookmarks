import { ItemGroup } from "./ui/item";
import FolderItem from "./FolderItem";
import { Tabs, TabsTrigger } from "./ui/tabs";
import { RadioGroup } from "@base-ui/react";
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "./ui/field";
import { RadioGroupItem } from "./ui/radio-group";
import { useGetFoldersQuery } from "@/features/folder/folderApi";

export const AllRadioItem = () => {
  return (
    <FieldLabel htmlFor="all">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>All</FieldTitle>
        </FieldContent>
        <RadioGroupItem className="sr-only" value="all" id="all" />
      </Field>
    </FieldLabel>
  )
}

export const UnsortedRadioItem = () => {
  return (
    <FieldLabel htmlFor="unsorted">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle>Unsorted</FieldTitle>
        </FieldContent>
        <RadioGroupItem className="sr-only" value="unsorted" id="unsorted" />
      </Field>
    </FieldLabel>
  )
}


const FolderSection = () => {

  const { data, isLoading } = useGetFoldersQuery();

  return (
    <RadioGroup defaultValue="all" className="max-w-sm">
      <AllRadioItem />
      <UnsortedRadioItem />

      {
        isLoading ? <h1>Loading</h1> :
          data.map((item) => (
            <FolderItem key={item._id} folder={item} />
          ))}
    </RadioGroup>
  )
}

export default FolderSection;
{/* <ItemGroup> */ }
{/*   {folder.map((index, item) => ( */ }
{/*     <FolderItem key={index} folderData={item} /> */ }
{/**/ }
{/*   ))} */ }
{/* </ItemGroup> */ }
