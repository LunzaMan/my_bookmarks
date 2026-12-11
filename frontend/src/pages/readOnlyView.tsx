import Tag from "@/components/tag";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator";


const ReadOnlyView = () => {

  const tags = ["Hello", "Bye", "GoodNight"]
  return (

    <div className="bg-card p-4 my-4 min-h-screen">

      <h2 className="text-card-foreground">Title</h2>
      <text className="text-secondary-foreground  ">Folder</text>
      <Separator />
      <div className="flex gap-2 my-2">
        <text>Tags: </text>
        {tags.map((item, index) => (
          <Tag key={index} name={item} />
        ))}
      </div>
      <Separator />

      <p>Content</p>


    </div>
  )
}

export default ReadOnlyView;

