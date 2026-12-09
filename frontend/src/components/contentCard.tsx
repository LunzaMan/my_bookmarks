import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ButtonGroup } from "./ui/button-group";

const ContentCard = () => {
  return (
    <Card className="max-w-sm">

      <CardHeader>
        <CardTitle className="font-bold">Title Name</CardTitle>

        <CardDescription className="flex flex-col gap-1 my-2">
          <div className="flex gap-1 overflow-x-scroll no-scrollbar">
            <Badge variant="secondary">Featured</Badge>
            <Badge variant="secondary">Featured</Badge>
            <Badge variant="secondary">Featured</Badge>
            <Badge variant="secondary">Featured</Badge>
          </div>

          <div className="font-bold">
            Folder: Folder Name
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent className="line-clamp-2">
        <p>Card Content</p>
        <p>Card Content</p>
        <p>Card Content</p>
        <p>Card Content</p>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2 w-full">
        <ButtonGroup className="flex w-full gap-1  ">
          <Button className="flex-1">Edit</Button>
          <Button variant="destructive" className="flex-1">Delete</Button>
        </ButtonGroup>
        {/* TODO: Add condition to check if bookmark, if yes show else hide */}
        <Button className="flex w-full">Go to Website</Button>
      </CardFooter>
    </Card >
  )
}

export default ContentCard;
