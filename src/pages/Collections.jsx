import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import productsData from "../data/products"; // نفس ملف الـ 30 منتج

const Collections = () => {
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "Oud",
    "Fresh",
    "Niche",
    "Unisex",
    "Women",
    "Men"
  ];

  const filteredProducts =
    filter === "All"
      ? productsData
      : productsData.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black/40 to-black text-white">

      {/* BANNER */}
      <section
        className="w-full h-[45vh] bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/55/1e/df/551edf43afc4ad5c312ed3bbd53295d1.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <h1 className="relative text-5xl md:text-6xl font-bold text-white font-['Playfair_Display']">
          Explore Our <span className="text-yellow-400">Collections</span>
        </h1>
      </section>

      {/* FILTERS */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap gap-4 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`
              px-6 py-2 rounded-full border text-sm font-semibold 
              transition backdrop-blur-lg
              ${
                filter === cat
                  ? "bg-yellow-400 text-black border-yellow-400"
                  : "border-white/20 text-white hover:border-yellow-400"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            className="bg-black/30 border border-white/10 rounded-xl p-4 backdrop-blur-xl hover:border-yellow-400/40 transition group"
          >
            {/* Image */}
            <Link to={`/products/${product.id}`}>
              <div className="w-full h-64 overflow-hidden rounded-xl">
                <motion.img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition group-hover:scale-110"
                />
              </div>
            </Link>

            {/* Info */}
            <h3 className="mt-3 font-semibold text-xl font-['Playfair_Display']">
              {product.title}
            </h3>

            <p className="text-gray-400 text-sm mt-1">{product.category}</p>

            {/* Price */}
            <h4 className="text-yellow-400 text-lg mt-2 font-semibold">
              ${product.price}
            </h4>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Collections;


