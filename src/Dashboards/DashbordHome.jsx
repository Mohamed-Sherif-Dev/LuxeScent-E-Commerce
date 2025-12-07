


import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../supabase/supabaseClient";

import { FiUsers, FiShoppingBag, FiBox, FiStar } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const DashbordHome = () => {
  const [stats, setStats] = useState({
    users: 0,
    orders: 0,
    products: 0,
    reviews: 0,
  });

  const fetchStats = async () => {
    // ---- USERS COUNT ----
    const { count: usersCount } = await supabase
      .from("user_profiles")
      .select("*", { count: "exact", head: true });

    // ---- ORDERS COUNT ----
    const { count: ordersCount } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true });

    // ---- PRODUCTS COUNT ----
    const { count: productsCount } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true });

    // ---- REVIEWS COUNT (لو عندك جدول reviews) ----
    const { count: reviewsCount } = await supabase
      .from("reviews")
      .select("*", { count: "exact", head: true });

    setStats({
      users: usersCount || 0,
      orders: ordersCount || 0,
      products: productsCount || 0,
      reviews: reviewsCount || 0,
    });
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const cards = [
    { name: "Users", value: stats.users, icon: <FiUsers /> },
    { name: "Orders", value: stats.orders, icon: <FiShoppingBag /> },
    { name: "Products", value: stats.products, icon: <FiBox /> },
    { name: "Reviews", value: stats.reviews, icon: <FiStar /> },
  ];

  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <div className="mt-10">
      <h1 className="text-4xl font-bold text-yellow-400 mb-10">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/10 backdrop-blur-xl rounded-xl border border-white/10 text-center shadow-lg"
          >
            <div className="text-3xl text-yellow-400 mb-3">{item.icon}</div>

            <div className="text-3xl font-bold mb-2">{item.value}</div>

            <div className="text-gray-300">{item.name}</div>
          </motion.div>
        ))}
      </div>

      <div className="">
        {/* 🔥 Top Navigation (Home - Profile - Logout) */}
      <div className="flex justify-end gap-4 mb-8 mt-6 px-4">

        <Link 
          to="/" 
          className="px-5 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
        >
          🏠 Home
        </Link>

        <Link 
          to="/profile" 
          className="px-5 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition"
        >
          👤 Profile
        </Link>

        <button
          onClick={handleLogout}
          className="px-5 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          🚪 Logout
        </button>

      </div>
      </div>
    </div>
  );
};

export default DashbordHome;