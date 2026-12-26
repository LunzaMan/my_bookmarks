import ContentCard from "@/components/contentCard";
import { cn } from "cn";
import DetailView from "./detailView";
import { Separator } from "@/components/ui/separator";
import { useGetBookmarksQuery } from "@/features/bookmark/bookmarkApi";


const BookmarksListPage = () => {

  const { data, isLoading } = useGetBookmarksQuery();

  const cardSelected = false

  return (
    <div className="flex flex-row w-full  min-h-screen h-full overflow-hidden" >


      <div className={cn(
        "grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] p-4 gap-x-4 gap-y-5  min-h-0 max-h-100vh overflow-y-auto ",
        cardSelected ? "w-1/2" : "w-full "
      )}>

        {!isLoading ?
          data.map((item) => (
            <ContentCard key={item.title} content={item} />
          )) : null
        }

      </div>

      {
        cardSelected ?
          <>
            <Separator orientation="vertical" />
            <div className="w-1/2 max-h-auto overflow-y-auto min-h-0">
              <DetailView />
            </div>
          </>
          : null
      }

    </div >
  )
}

export default BookmarksListPage;
