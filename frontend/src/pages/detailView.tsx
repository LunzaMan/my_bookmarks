import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { SquarePen, X } from "lucide-react"
import { useState } from "react"
import EditView from "./editView"
import ReadOnlyView from "./readOnlyView"
import { Separator } from "@/components/ui/separator"

const DetailView = () => {

  const [editMode, setEditMode] = useState(false);

  const toggleEditMode = () => {
    editMode ? setEditMode(false) : setEditMode(true)
  }

  return (
    <div className="p-4 ">

      <header className="flex justify-between items-end ">

        <div><h3>{editMode ? "Edit Mode" : "View Mode"}</h3></div>

        <div>Notes or Bookmark</div>

        <div className="flex min-h-10">
          {
            editMode ?

              <ButtonGroup className="flex  w-full">
                <Button className="flex-1 h-full basis-0 min-w-0 truncate"
                  onClick={() => toggleEditMode()}>Save</Button>
                <Button className="flex-1 h-full basis-0 min-w-0 truncate "
                  onClick={() => toggleEditMode()}>Discard</Button>
              </ButtonGroup>
              :
              <Button
                className=" h-auto flex-1"
                onClick={() => toggleEditMode()}
              >
                <SquarePen />
              </Button>

          }
          <Button className="h-auto flex-1   ">
            <X />
          </Button>
        </div>
      </header>

      <Separator />


      <div>
        {editMode ? <EditView /> : <ReadOnlyView />}
      </div>

    </div>
  )
}

export default DetailView
