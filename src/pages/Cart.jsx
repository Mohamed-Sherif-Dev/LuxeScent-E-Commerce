// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
// import { useCart } from "../Context/CartContext";

// const Cart = () => {
//   const {
//     cart,
//     removeFromCart,
//     increaseQty,
//     decreaseQty,
//     totalPrice,
//     totalQty,
//   } = useCart();

//   return (
//     <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-black">

//       {/* TITLE */}
//       <motion.h1
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] mb-10"
//       >
//         Your <span className="text-yellow-500">Shopping Cart</span>
//       </motion.h1>

//       {/* EMPTY CART */}
//       {cart.length === 0 && (
//         <div className="text-center py-20 text-gray-600 text-xl">
//           <p>Your cart is empty 🛒</p>
//           <Link
//             to="/products"
//             className="mt-6 inline-block bg-yellow-500 px-6 py-3 rounded-lg font-semibold text-black hover:bg-yellow-400 transition"
//           >
//             Continue Shopping
//           </Link>
//         </div>
//       )}

//       {/* CART ITEMS */}
//       <div className="space-y-6">
//         {cart.map((item) => (
//           <motion.div
//             key={item.id}
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="flex items-center gap-6 bg-white shadow-md rounded-xl p-4 border border-black/10"
//           >
//             {/* IMAGE */}
//             <img
//               src={item.image}
//               alt={item.title}
//               className="w-28 h-28 object-cover rounded-lg shadow-md"
//             />

//             {/* DETAILS */}
//             <div className="flex-1">
//               <h3 className="text-xl font-semibold">{item.title}</h3>
//               <p className="text-gray-500 text-sm">{item.category}</p>

//               <p className="text-yellow-600 font-bold text-lg mt-1">
//                 ${item.price}
//               </p>

//               {/* Quantity Controls */}
//               <div className="flex items-center gap-3 mt-3">

//                 <button
//                   onClick={() => decreaseQty(item.id)}
//                   className="p-2 bg-black/10 rounded-full hover:bg-black/20 transition"
//                 >
//                   <FaMinus size={12} />
//                 </button>

//                 <span className="text-lg font-semibold">{item.quantity}</span>

//                 <button
//                   onClick={() => increaseQty(item.id)}
//                   className="p-2 bg-black/10 rounded-full hover:bg-black/20 transition"
//                 >
//                   <FaPlus size={12} />
//                 </button>
//               </div>
//             </div>

//             {/* REMOVE BUTTON */}
//             <button
//               onClick={() => removeFromCart(item.id)}
//               className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition shadow-md"
//             >
//               <FaTrash />
//             </button>
//           </motion.div>
//         ))}
//       </div>

//       {/* CART SUMMARY */}
//       {cart.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mt-16 bg-white shadow-xl rounded-xl p-6 border border-black/10 max-w-md ml-auto"
//         >
//           <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

//           <div className="flex justify-between text-gray-700 text-lg mb-2">
//             <span>Total Items:</span>
//             <span>{totalQty}</span>
//           </div>

//           <div className="flex justify-between text-lg font-semibold text-yellow-600">
//             <span>Total Price:</span>
//             <span>${totalPrice.toFixed(2)}</span>
//           </div>

//           <Link
//             to="/checkout"
//             className="w-full block text-center bg-yellow-500 text-black py-3 mt-6 rounded-lg font-semibold hover:bg-yellow-400 transition"
//           >
//             Proceed to Checkout
//           </Link>
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default Cart;


import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrash, FaMinus, FaPlus, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../Context/CartContext";

const CartItem = ({ item, increaseQty, decreaseQty, removeFromCart }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex gap-4 items-center bg-black/30 border border-white/10 rounded-xl p-4"
    >
      <div className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1">
        <h4 className="text-white font-['Playfair_Display'] text-lg">{item.title}</h4>
        <p className="text-gray-300 text-sm mt-1">{item.category}</p>
        <p className="text-yellow-400 font-semibold mt-2">${item.price}</p>
      </div>

      <div className="flex flex-col items-end gap-3">
        <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-md p-1">
          <button
            onClick={() => decreaseQty(item.id)}
            className="p-2 hover:text-yellow-400 transition text-gray-200"
            aria-label="decrease"
          >
            <FaMinus />
          </button>
          <div className="px-3 text-white">{item.quantity}</div>
          <button
            onClick={() => increaseQty(item.id)}
            className="p-2 hover:text-yellow-400 transition text-gray-200"
            aria-label="increase"
          >
            <FaPlus />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-400 hover:text-red-500 transition"
            aria-label="remove"
          >
            <FaTrash />
          </button>

          <div className="text-gray-300 text-sm">Subtotal: <span className="text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</span></div>
        </div>
      </div>
    </motion.div>
  );
};

const Cart = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty, totalPrice, totalQty } = useCart();
  const navigate = useNavigate();

  const goToCheckout = () => {
    // لو عايز تضيف تحقق قبل التحويل (مثلاً login)، اعملها هنا
    navigate("/checkout");
  };

  return (
    <section className="min-h-screen pt-28 pb-20 bg-gradient-to-b from-black/60 to-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-center mb-8"
        >
          Your <span className="text-yellow-400">Cart</span>
        </motion.h1>

        {cart.length === 0 ? (
          <div className="py-32 text-center text-gray-300">
            <p className="text-2xl mb-4">Your cart is empty</p>
            <Link to="/" className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                  removeFromCart={removeFromCart}
                />
              ))}
            </div>

            {/* Right: Summary */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black/30 border border-white/10 rounded-xl p-6 h-fit"
            >
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

              <div className="flex items-center justify-between text-gray-300">
                <span>Items ({totalQty})</span>
                <span className="text-white font-semibold">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="mt-6">
                <p className="text-gray-400 text-sm">Shipping</p>
                <p className="text-white font-semibold mt-1">Calculated at checkout</p>
              </div>

              <button
                onClick={goToCheckout}
                className="mt-8 w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition flex items-center justify-center gap-3"
              >
                <FaShoppingCart />
                Proceed to Checkout
              </button>

              <Link to="/collections" className="block mt-4 text-center text-gray-300 hover:text-yellow-400 transition">
                Continue Shopping
              </Link>
            </motion.aside>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;