// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FaShoppingCart, FaHeart } from "react-icons/fa";
// import { useFavorites } from "../Context/FavoritesContext";
// import { useCart } from "../Context/CartContext";
// const ProductCard = ({ product  }) => {
//   // const [fav, setFav] = useState(false);

//   const { addFavorite, removeFavorite, favorites } = useFavorites();

//   const isFav = favorites.some((item) => item.id === product.id);

//   const { addToCart } = useCart();

//   const toggleFavorite = () => {
//     if (isFav) removeFavorite(product.id);
//     else addFavorite(product);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 1.06 }}
//       transition={{ duration: 0.4 }}
//       className="
//         relative p-4 rounded-2xl 
//         bg-gradient-to-br from-black/50 to-black/20 
//         backdrop-blur-xl 
//         border border-white/10 
//         shadow-[0_0_30px_rgba(255,255,255,0.12)] 
//         hover:shadow-[0_0_50px_rgba(255,255,255,0.22)] 
//         transition-all duration-500 group overflow-hidden
//       "
//     >
//       {/* GOLDEN GLOW */}
//       <div
//         className="
//         absolute inset-0 opacity-0 group-hover:opacity-20 
//         transition bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.25),transparent_60%)]
//       "
//       ></div>

//       {/* TOP ACTIONS */}
//       <div className="absolute top-3 right-3 flex gap-3 z-20">
//         {/* FAVORITE */}
//         <motion.button
//           whileTap={{ scale: 0.7 }}
//           onClick={() => toggleFavorite()}
//           className="
//             p-2 rounded-full bg-black/40 backdrop-blur-lg border border-white/20 
//             hover:border-yellow-400 transition shadow-lg
//           "
//         >
//           <FaHeart
//             size={18}
//             className={`${
//               isFav ? "text-yellow-400" : "text-white/70"
//             } transition`}
//           />
//         </motion.button>
//       </div>

//       {/* PRODUCT IMAGE */}
//       <Link to={`/products/${product.id}`} className="block">
//         <div className="relative w-full h-64 overflow-hidden rounded-xl pointer-events-none">
//           {/* IMAGE SPOTLIGHT */}
//           <div
//             className="
//             absolute inset-0 opacity-0 group-hover:opacity-30 
//             transition 
//             bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4),transparent_70%)]
//           "
//           ></div>

//           <motion.img
//             src={product.image}
//             alt={product.title}
//             className="
//               w-full h-full object-cover 
//               rounded-xl 
//               transition-all duration-700 
//               group-hover:scale-[1.18]
//               group-hover:rotate-[-1.5deg]
              
//             "
//           />
//         </div>
//       </Link>

//       {/* CONTENT */}
//       <div className="mt-5">
//         {/* Title */}
//         <h3 className="text-white text-xl font-['Playfair_Display'] font-semibold tracking-wide">
//           {product.title}
//         </h3>

//         {/* Category */}
//         <span
//           className="
//           inline-block mt-2 px-3 py-1 
//           text-xs uppercase tracking-wide
//           bg-white/10 text-gray-300 
//           backdrop-blur-md rounded-full 
//           border border-white/20
//         "
//         >
//           {product.category}
//         </span>

//         {/* Price + Buttons */}
//         <div className="flex items-center justify-between mt-5">
//           {/* Price */}
//           <span className="text-yellow-400 text-2xl font-bold drop-shadow-[0_0_10px_rgba(255,215,0,0.35)]">
//             ${product.price}
//           </span>

//           {/* Add to Cart */}
//           <motion.button
//             whileTap={{ scale: 0.9 }}
//             onClick={(e) => {
//               e.stopPropagation();
//               addToCart(product);
//               console.log("Added to cart", product.title);
//             }}
//             className="
//               bg-yellow-400 text-black px-5 py-2 rounded-lg 
//               text-sm font-semibold 
//               flex items-center gap-2
//               hover:bg-yellow-300 transition
//               shadow-[0_0_12px_rgba(255,215,0,0.45)]
//               cursor-pointer pointer-events-auto
//             "
//           >
//             <FaShoppingCart />
//             Add
//           </motion.button>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default ProductCard;


import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { useFavorites } from "../Context/FavoritesContext";
import { useCart } from "../Context/CartContext";

const ProductCard = ({ product }) => {
  const { addFavorite, removeFavorite, favorites } = useFavorites();
  const isFav = favorites.some((item) => item.id === product.id);

  const { addToCart } = useCart();

  const toggleFavorite = () => {
    if (isFav) removeFavorite(product.id);
    else addFavorite(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.06 }}
      transition={{ duration: 0.4 }}
      className="
        relative p-4 rounded-2xl 
        bg-gradient-to-br from-black/50 to-black/20 
        backdrop-blur-xl 
        border border-white/10 
        shadow-[0_0_30px_rgba(255,255,255,0.12)] 
        hover:shadow-[0_0_50px_rgba(255,255,255,0.22)] 
        transition-all duration-500 group overflow-hidden
      "
    >
      {/* GLOW */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.25),transparent_60%)]"></div>

      {/* FAVORITE BUTTON */}
      <div className="absolute top-3 right-3 flex gap-3 z-20">
        <motion.button
          whileTap={{ scale: 0.7 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite();
          }}
          className="
            p-2 rounded-full bg-black/40 backdrop-blur-lg border border-white/20 
            hover:border-yellow-400 transition shadow-lg
          "
        >
          <FaHeart
            size={18}
            className={`${isFav ? "text-yellow-400" : "text-white/70"} transition`}
          />
        </motion.button>
      </div>

      {/* PRODUCT IMAGE */}
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative w-full h-64 overflow-hidden rounded-xl pointer-events-auto">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.4),transparent_70%)]"></div>

          <motion.img
            src={product.image}
            alt={product.title}
            className="
              w-full h-full object-cover 
              rounded-xl 
              transition-all duration-700 
              group-hover:scale-[1.18]
              group-hover:rotate-[-1.5deg]
            "
          />
        </div>
      </Link>

      {/* INFO */}
      <div className="mt-5">
        <h3 className="text-white text-xl font-['Playfair_Display'] font-semibold tracking-wide">
          {product.title}
        </h3>

        <span className="inline-block mt-2 px-3 py-1 text-xs uppercase tracking-wide bg-white/10 text-gray-300 backdrop-blur-md rounded-full border border-white/20">
          {product.category}
        </span>

        {/* PRICE + ADD TO CART */}
        <div className="flex items-center justify-between mt-5">
          <span className="text-yellow-400 text-2xl font-bold drop-shadow-[0_0_10px_rgba(255,215,0,0.35)]">
            ${product.price}
          </span>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
              console.log("Added to cart:", product.title);
            }}
            className="
              bg-yellow-400 text-black px-5 py-2 rounded-lg 
              text-sm font-semibold 
              flex items-center gap-2
              hover:bg-yellow-300 transition
              shadow-[0_0_12px_rgba(255,215,0,0.45)]
              cursor-pointer pointer-events-auto z-10
            "
          >
            <FaShoppingCart />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;