import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-[#1e2029] px-4 py-6">
      <div className="w-11/12 md:w-10/12 mx-auto">
       <Link to={"/"}>
        <div className=" text-white text-2xl font-bold cursor-pointer select-none">
          HeroVerse
        </div>
       </Link>
      </div>
    </div>
  );
};

export default Navbar;
