
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import { useCart } from "../Context/CartContext";

const CollectionDetails = () => {
  const { name } = useParams();

  const {addToCart  } = useCart();
  // Filter products for this collection (category)
  const collectionItems = products.filter(
    (product) => product.category.toLowerCase() === name.toLowerCase()
  );

  // If no items found
  if (collectionItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold">Collection Not Found</h1>
        <Link
          to="/collections"
          className="mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md"
        >
          Back to Collections
        </Link>
      </div>
    );
  }

  // Hero image for the page (first image in category)
  const heroImage = collectionItems[0].image;

  return (
    <div className="text-white">

      {/* HERO SECTION */}
      <div className="relative w-full h-[60vh] overflow-hidden mb-16">
        <img
          src={heroImage}
          alt={name}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/90"></div>

        <div className="absolute left-10 bottom-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold"
          >
            {name} Collection
          </motion.h1>

          <p className="text-gray-300 mt-3 text-lg max-w-xl">
            Explore premium {name} fragrances crafted to perfection.
          </p>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold font-['Playfair_Display']">
            Products
          </h2>
          <p className="text-gray-400">({collectionItems.length} items)</p>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {collectionItems.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 25 },
                show: { opacity: 1, y: 0 },
              }}
            >
              <ProductCard addToCart={addToCart} product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* BACK BUTTON */}
      <div className="text-center mt-16 pb-20">
        <Link
          to="/collections"
          className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-300 transition"
        >
          ← Back to Collections
        </Link>
      </div>
    </div>
  );
};

export default CollectionDetails;