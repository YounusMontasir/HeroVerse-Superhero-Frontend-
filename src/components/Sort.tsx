import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

const Sort = ({ setSort }: { setSort: React.Dispatch<React.SetStateAction<string>> }) => {
  return (
    <div className="flex justify-center  rounded-2xl">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button  className="bg-[#1e2029] w-40 justify-between font-semibold">
            Sort By
            <ChevronDown className="h-4 w-4 opacity-70" />
          </Button>
        </DropdownMenuTrigger>


        <DropdownMenuContent className="w-40 shadow-lg">
          <DropdownMenuSeparator />
          <DropdownMenuItem  onSelect={() => setSort("name")}>
            Ascending
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setSort("-name")}>
            Descending
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default Sort
