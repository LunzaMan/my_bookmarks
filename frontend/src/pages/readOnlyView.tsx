import Tag from "@/components/tag";
import { Separator } from "@/components/ui/separator";


const ReadOnlyView = () => {

  const tags = ["Hello", "Bye", "GoodNight"]
  return (

    <div className="bg-card p-4 my-4 min-h-screen">

      <h2 className="text-card-foreground">Title</h2>
      <p className="text-secondary-foreground  ">Folder</p>
      <Separator />
      <div className="flex gap-2 my-2">
        <p>Tags: </p>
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

