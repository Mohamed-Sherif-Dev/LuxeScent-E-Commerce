import React, { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const statusOptions = ["pending", "paid", "shipped", "completed", "cancelled"];

const Orderss = () => {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  // -------- Fetch Orders --------
  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log("❌ Error fetching orders:", error);
      return;
    }

    setOrders(data);
  };

  // -------- Update Status --------
  const updateOrderStatus = async (orderId, status) => {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", orderId);

    if (error) {
      alert("❌ Failed to update order status");
      console.log(error);
      return;
    }

    alert("✅ Order status updated!");
    setEditingOrder(null);
    fetchOrders();
  };

  // -------- Delete Order --------
  const deleteOrder = async (orderId) => {
    const confirmDelete = window.confirm("⚠️ Delete this order permanently?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", orderId);

    if (error) {
      alert("❌ Failed to delete order");
      console.log(error);
      return;
    }

    alert("🗑️ Order deleted successfully!");
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-yellow-400 mb-8">Orders</h1>

      <div className="bg-white/10 rounded-xl p-5 overflow-x-auto border border-white/10">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-300 border-b border-white/10">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td
                  className="p-4 text-center text-gray-400"
                  colSpan={6}
                >
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-white/5 text-white"
                >
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.name}</td>
                  <td className="p-3 text-yellow-400">${order.total}</td>

                  {/* ---- STATUS ---- */}
                  <td className="p-3">
                    {editingOrder === order.id ? (
                      <select
                        className="bg-black text-white border border-white/20 p-2 rounded"
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded text-sm ${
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
                    )}
                  </td>

                  {/* ---- DATE ---- */}
                  <td className="p-3">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>

                  {/* ---- ACTIONS ---- */}
                  <td className="p-3 flex items-center gap-4">
                    {editingOrder === order.id ? (
                      <>
                        <button
                          onClick={() =>
                            updateOrderStatus(order.id, newStatus)
                          }
                          className="bg-green-400 text-black px-4 py-1 rounded"
                        >
                          Save
                        </button>

                        <button
                          onClick={() => setEditingOrder(null)}
                          className="bg-gray-400 text-black px-4 py-1 rounded"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingOrder(order.id);
                            setNewStatus(order.status);
                          }}
                          className="text-yellow-400 hover:text-yellow-300"
                        >
                          <FiEdit size={20} />
                        </button>

                        <button
                          onClick={() => deleteOrder(order.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <FiTrash2 size={20} />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orderss;