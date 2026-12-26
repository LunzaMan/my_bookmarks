import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import type { Bookmark } from "@/features/bookmark/bookmark.types";
import Tag from "./tag";

type ContentCardProp = {
  content: Bookmark,
}

const ContentCard = ({ content }: ContentCardProp) => {

  return (
    <Card
      className="card-as-button  h-[325px]" onClick={() => (console.log("Clicked"))}
    >
      <CardHeader>
        <CardTitle className="font-bold">{content.title}</CardTitle>

        <CardDescription className="flex flex-col gap-1 my-2 px-1">
          <div className="flex gap-1 overflow-x-scroll no-scrollbar">
            {Array.isArray(content.tags) && content.tags != null ?
              content.tags.map((item) => (
                <Tag key={item.name} name={item.name} />
              )) : null
            }
          </div>

          <div className="font-bold">
            Folder: {content.folder}
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent className="line-clamp-2 h-fit">
        {content.description}
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2 w-full">
        <ButtonGroup className="flex w-full gap-1  ">
          <Button className="flex-1">Edit</Button>
          <Button variant="destructive" className="flex-1" >Delete</Button>
        </ButtonGroup>
        {/* TODO: Add condition to check if bookmark, if yes show else hide */}
        <Button className="flex w-full">Go to Website</Button>
      </CardFooter>
    </Card >
  )
}

export default ContentCard;
