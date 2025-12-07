import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useFavorites } from "../Context/FavoritesContext";
import { useCart } from "../Context/CartContext";
import { FaTrash, FaShoppingCart } from "react-icons/fa";

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { addToCart } = useCart();

  // لو فاضي
  if (favorites.length === 0) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center text-black">
        <h1 className="text-4xl font-['Playfair_Display'] font-bold mb-4">
          Your Wishlist is Empty
        </h1>
        <p className="text-gray-400 mb-8">
          Add some luxurious fragrances to your favorites ✨
        </p>
        <Link
          to="/collections"
          className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto text-black">

      <h1 className="text-4xl font-['Playfair_Display'] font-bold mb-10">
        My Favorite Perfumes ❤️
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {favorites.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-black/30 border border-white/10 backdrop-blur-xl rounded-xl p-4 group hover:border-yellow-400/30 transition"
          >
            {/* IMAGE */}
            <Link to={`/product/${item.id}`}>
              <div className="w-full h-64 rounded-xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            </Link>

            {/* TITLE */}
            <h3 className="mt-4 text-xl font-['Playfair_Display'] font-semibold">
              {item.title}
            </h3>

            {/* CATEGORY */}
            <p className="text-gray-400 text-sm">{item.category}</p>

            {/* PRICE */}
            <h4 className="text-yellow-400 text-xl font-bold mt-2">
              ${item.price}
            </h4>

            {/* ACTION BUTTONS */}
            <div className="flex items-center justify-between mt-4">

              {/* Remove */}
              <button
                onClick={() => removeFavorite(item.id)}
                className="p-3 rounded-lg bg-white/10 border border-white/10 hover:border-red-400 text-red-400 transition"
              >
                <FaTrash />
              </button>

              {/* Add to Cart */}
              <button
                onClick={() => addToCart(item)}
                className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 flex items-center gap-2 transition"
              >
                <FaShoppingCart />
                Add
              </button>
            </div>
          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Favorites;
