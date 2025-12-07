import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import OUDE1 from "../assets/collections14.jpeg";
import Fresh1 from "../assets/collections15.jpeg";
import Unisex1 from "../assets/collections16.jpeg";
import Niche1 from "../assets/collections17.jpeg";
const collectionsData = [
  {
    id: "oud",
    title: "Oud Collection",
    image: OUDE1,
    label: "OUD",
  },
  {
    id: "fresh",
    title: "Fresh Collection",
    image: Fresh1,
    label: "FRESH",
  },
  {
    id: "unisex",
    title: "Unisex Collection",
    image: Unisex1,
    label: "UNISEX",
  },
  {
    id: "niche",
    title: "Niche Collection",
    image: Niche1,
    label: "NICHE",
  },
];

const CollectionsSection = () => {
  return (
    <section className="w-full py-20 bg-[#f7f5f0]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 font-['Playfair_Display'] mb-12"
        >
          Explore Our <span className="text-yellow-600">Collections</span>
        </motion.h2>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {collectionsData.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-xl overflow-hidden shadow-md group"
            >
              <Link to={`/collections/${col.id}`}>
                {/* Image */}
                <div className="relative w-full h-72">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all"></div>

                  {/* Collection Label */}
                  <span
                    className="
                      absolute top-3 left-3 
                      bg-white/20 backdrop-blur-xl 
                      text-white text-xs font-semibold 
                      px-3 py-1 rounded-full border border-white/20
                    "
                  >
                    {col.label}
                  </span>

                  {/* Heart Icon */}
                  <div
                    className="
                      absolute top-3 right-3 bg-white/20 
                      p-2 rounded-full backdrop-blur-xl 
                      border border-white/20
                    "
                  >
                    <FaHeart className="text-white text-lg opacity-80" />
                  </div>
                </div>

                {/* Title */}
                <div className="p-4">
                  <h3
                    className="
                      text-gray-900 font-semibold 
                      text-xl font-['Playfair_Display']
                      group-hover:text-yellow-600 transition
                    "
                  >
                    {col.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;