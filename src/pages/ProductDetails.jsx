import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useState } from "react";
import { useFavorites } from "../Context/FavoritesContext";
import { useCart } from "../Context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const { addToCart } = useCart();

const { addFavorite, removeFavorite, favorites } = useFavorites();

const isFav = favorites.some((item) => item.id === product.id);

const toggleFavorite = () => {
  if (isFav) removeFavorite(product.id);
  else addFavorite(product);  // ← هنا كان عندك الخطأ
};

  if (!product) {
    return (
      <div className="text-center text-white py-20 text-3xl">
        Product Not Found ❌
      </div>
    );
  }

  // Get related products (same category)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-white">

      {/* TOP SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT — IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-xl overflow-hidden border border-white/10 shadow-xl"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>

        {/* RIGHT — DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-bold font-['Playfair_Display']">
            {product.title}
          </h1>

          <p className="mt-3 text-gray-400 text-sm">{product.category}</p>

          <h2 className="text-yellow-400 text-3xl font-semibold mt-4">
            ${product.price}
          </h2>

          <p className="mt-6 text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex items-center gap-4">

            {/* Favorite */}
            <motion.button

              whileTap={{ scale: 0.8 }}
              onClick={() => toggleFavorite()}
              className="p-4 rounded-lg border border-black/10 bg-white/10 
              hover:border-yellow-400 transition text-xl"
            >
              <FaHeart className={`${isFav ? "text-yellow-400" : "text-black"} transition`} />
            </motion.button>

            {/* Add to Cart */}
            <motion.button
              onClick={() => addToCart(product)}
              whileTap={{ scale: 0.9 }}
              className="bg-yellow-400 text-black px-6 py-3 rounded-lg 
              font-semibold text-lg flex items-center gap-2
              hover:bg-yellow-300 transition"
            >
              <FaShoppingCart />
              Add to Cart
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-20">
        <h3 className="text-3xl font-bold font-['Playfair_Display'] mb-8">
          Related Products
        </h3>

        {related.length === 0 ? (
          <p className="text-gray-400">No related products found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;