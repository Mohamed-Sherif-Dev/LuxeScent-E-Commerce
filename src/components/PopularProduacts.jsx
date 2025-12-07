import { useEffect, useState, useRef } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const PopularProducts = () => {
  const [popular, setPopular] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    const items = products.slice(10, 16);
    setPopular(items);
  }, []);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 text-black">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-5xl font-bold text-center mb-10 font-['Playfair_Display'] tracking-wide"
      >
        Popular <span className="text-yellow-400">Products</span>
      </motion.h2>

      {/* Buttons */}
      <div className="flex justify-between items-center mb-5">
        <button
          onClick={slideLeft}
          className="p-3 rounded-full bg-black/10 backdrop-blur-lg border border-white/20 text-black hover:text-yellow-400 hover:border-yellow-400 transition"
        >
          <FiChevronLeft size={22} />
        </button>

        <button
          onClick={slideRight}
          className="p-3 rounded-full bg-black/10 backdrop-blur-lg border border-white/20 text-black hover:text-yellow-400 hover:border-yellow-400 transition"
        >
          <FiChevronRight size={22} />
        </button>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4"
      >
        {popular.map((product) => (
          <div key={product.id} className="min-w-[260px] md:min-w-[300px]">
            <ProductCard hidCart={true} product={product}  />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;