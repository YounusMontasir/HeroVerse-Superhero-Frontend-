import type { ISuperhero } from "@/interfaces/ISuperHero";
import { Link } from "react-router";
import { motion } from "framer-motion";

interface SuperHeroCardProps {
  hero: ISuperhero;
}

const SuperHeroCard = ({ hero }: SuperHeroCardProps) => {
  return (
    <motion.div whileHover={{scaleY: 1.05}}  
    transition={{ duration: 0.3, ease: "easeInOut" }} 
    className="flex items-center justify-center">
      <Link to={`/details/${hero.id}`}>
        <div className="relative bg-white rounded-lg overflow-hidden shadow-2xl">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <img src={hero.image?.url} alt={hero.name} />
          </motion.div>
          <div
            className="px-6 py-4 transition-colors duration-300 ease-in-out cursor-pointer bg-[#1e2029] hover:bg-[#E62429]"
          >
            <h2 className="text-white font-bold text-xl mb-1 tracking-wide">
              {hero.name}
            </h2>
            <p className="text-gray-300 text-sm font-medium tracking-wider">
              {hero.biography?.["full-name"] || "None"}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default SuperHeroCard;
