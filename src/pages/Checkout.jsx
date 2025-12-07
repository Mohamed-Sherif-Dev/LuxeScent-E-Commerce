import React, { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import {supabase} from "../supabase/supabaseClient"
import {useAuth} from "../Context/AuthContext"
const Checkout = () => {
  const { cart, totalPrice , clearCart } = useCart();
  const navigate = useNavigate();
const {user} = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async(e) => {
    e.preventDefault();

    // Check form validation
    if (!form.name || !form.email || !form.phone || !form.address || !form.city) {
      alert("Please fill in all fields.");
      return;
    }

    if(!user){
      alert("Please login to checkout");
      return
    }

    const {data , error } = await supabase.from("orders").insert([
      {
        user_id: user.id,
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        items: JSON.stringify(cart),
        total: totalPrice,
        status: "pending",
      }
    ])

    if(error){
      console.log(error);
      alert("Something went wrong");
      return
    }

    // Clear cart
    clearCart();
    // Mock Payment Success
    navigate("/order-success", {
      state: {
        orderInfo: form,
        cartItems: cart,
        total: totalPrice,
      },
    });
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-black">

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold font-['Playfair_Display'] text-center mb-10"
      >
        Checkout <span className="text-yellow-400">Details</span>
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* LEFT — FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 bg-black/30 border border-white/10 rounded-xl p-6 shadow-xl"
        >
          <h2 className="text-2xl font-semibold mb-6">Billing Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="p-3 rounded-lg bg-black/40 border border-white/10 text-white"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="p-3 rounded-lg bg-black/40 border border-white/10 text-white"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="p-3 rounded-lg bg-black/40 border border-white/10 text-white"
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="p-3 rounded-lg bg-black/40 border border-white/10 text-white"
            />
          </div>

          <textarea
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
            rows={4}
            className="w-full mt-6 p-3 rounded-lg bg-black/40 border border-white/10 text-white"
          ></textarea>

          <button
            type="submit"
            className="mt-6 w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Proceed to Payment (Mock)
          </button>
        </motion.form>

        {/* RIGHT — ORDER SUMMARY */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-black/30 border border-white/10 rounded-xl p-6 shadow-xl"
        >
          <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-white">{item.title}</p>
                <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
              </div>
              <p className="text-yellow-400 font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <div className="flex justify-between mt-6 text-xl font-semibold">
            <span>Total:</span>
            <span className="text-yellow-400">${totalPrice.toFixed(2)}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Checkout;