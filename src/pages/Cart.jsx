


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