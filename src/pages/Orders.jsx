

import React, { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <section className="min-h-screen pt-28 pb-20 px-6 bg-black/70 text-white">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold font-['Playfair_Display'] text-center mb-10">
          My <span className="text-yellow-400">Orders</span>
        </h1>

        {loading ? (
          <p className="text-center text-gray-300 text-lg">Loading...</p>
        ) : orders.length === 0 ? (
          <div className="text-center text-gray-400 text-xl">
            You have no orders yet.
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white/10 border border-white/10 rounded-xl p-6 shadow-lg"
              >
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-xl font-semibold">
                    Order ID:{" "}
                    <span className="text-yellow-400">{order.id.slice(0, 8)}...</span>
                  </h2>

                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold
                      ${
                        order.status === "pending"
                          ? "bg-yellow-500 text-black"
                          : order.status === "paid"
                          ? "bg-blue-500 text-white"
                          : order.status === "shipped"
                          ? "bg-purple-500 text-white"
                          : order.status === "completed"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                  >
                    {order.status}
                  </span>
                </div>

                <p className="text-gray-300">
                  <span className="text-white font-medium">Name:</span> {order.name}
                </p>

                <p className="text-gray-300 mt-1">
                  <span className="text-white font-medium">Address:</span> {order.address}, {order.city}
                </p>

                <p className="text-gray-300 mt-1">
                  <span className="text-white font-medium">Total:</span>{" "}
                  <span className="text-yellow-400">${order.total}</span>
                </p>

                <p className="text-gray-400 text-sm mt-3">
                  Ordered on: {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;