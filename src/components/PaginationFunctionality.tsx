import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useEffect } from "react";

type PaginationFunctionalityProps = {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
};

const PaginationFunctionality = ({page, setPage}: PaginationFunctionalityProps) => {
    useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}, [page]);
    return (
          <div className="my-10 flex justify-center ">
        <Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious
        href="#"
        onClick={(e) => {
          e.preventDefault();
          if (page > 1) setPage(page - 1);
        }}
      />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink
        href="#"
        isActive={page === 1}
        onClick={(e) => {
          e.preventDefault();
          setPage(1);
        }}
      >
        1
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink
        href="#"
        isActive={page === 2}
        onClick={(e) => {
          e.preventDefault();
          setPage(2);
        }}
      >
        2
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink
        href="#"
        isActive={page === 3}
        onClick={(e) => {
          e.preventDefault();
          setPage(3);
        }}
      >
        3
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext
        href="#"
        onClick={(e) => {
          e.preventDefault();
          setPage(page + 1);
        }}
      />
    </PaginationItem>
  </PaginationContent>
</Pagination>
      </div>
    );
};

export default PaginationFunctionality;