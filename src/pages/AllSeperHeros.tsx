import SuperHeroCard from "@/components/SuperHeroCard";
import axios from "axios";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import Sort from "@/components/Sort";
import PaginationFunctionality from "@/components/PaginationFunctionality";
import { Loader } from "lucide-react";

const AllSuperHeros = () => {
  const [superHeros, setSuperHeros] = useState([]);
  const [sort, setSort] = useState<string>("");
  const [filter, setFilter] = useState<string>("");
  const [perPage] = useState<number>(8);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
  }, [filter, sort]);

  useEffect(() => {
    axios
      .get(
        `https://superhero-api.innovixmatrixsystem.com/api/collections/superheros/records?sort=${sort}&filter=name~'${filter}'&page=${page}&perPage=${perPage}`
      )
      .then((res) => {
        setSuperHeros(res.data.items);
        setLoading(false);
      });
  }, [sort, filter, page, perPage]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader className="animate-spin w-10 h-10"></Loader>
      </div>
    );

  return (
    <div className="w-11/12 md:w-10/12 mx-auto mt-6">
      <div className="flex flex-col-reverse md:flex-row items-start gap-2 md:justify-between md:items-center mb-16">
        {/* sort  */}
        <Sort setSort={setSort}></Sort>
        {/* filter */}
        <div className="w-56  border-2 rounded-xl">
          <Input
            onChange={(e) => setFilter(e.target.value)}
            value={filter}
            type="text"
            placeholder="Search SuperHeros"
            className="placeholder-white"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {superHeros.map((hero) => (
          <SuperHeroCard hero={hero}></SuperHeroCard>
        ))}
      </div>
      {/* pagination */}
      <div>
        <PaginationFunctionality
          page={page}
          setPage={setPage}
        ></PaginationFunctionality>
      </div>
    </div>
  );
};

export default AllSuperHeros;
