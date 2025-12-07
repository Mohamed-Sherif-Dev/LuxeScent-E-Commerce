import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [fetching, setFetching] = useState(true);

  // STEP 1 — Wait for Auth to finish loading
  if (loading) {
    return (
      <div className="text-white text-center text-xl p-10">
        Loading...
      </div>
    );
  }

  // STEP 2 — Only admin can access this page
  useEffect(() => {
    if (!profile) return;

    if (profile.role !== "admin") {
      navigate("/");
    } else {
      fetchProducts();
    }
  }, [profile]);

  // STEP 3 — Fetch products from Supabase
  const fetchProducts = async () => {
    setFetching(true);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id");

    if (!error) setProducts(data);

    setFetching(false);
  };

  // Delete product
  const deleteProduct = async (id) => {
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  };

  if (fetching) {
    return (
      <div className="text-white text-center text-xl p-10">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <button
  onClick={() => navigate("/dashboard/products/add")}
  className="px-4 py-2 bg-yellow-500 text-black rounded font-bold mb-6 hover:bg-yellow-400"
>
  + Add Product
</button>

      <div className="overflow-x-auto bg-white/10 rounded-xl p-4 border border-white/20">
        <table className="w-full text-left">
          <thead>
            <tr className="text-yellow-400 border-b border-white/20">
              <th className="p-3">Image</th>
              <th className="p-3">Title</th>
              <th className="p-3">Price</th>
              <th className="p-3">Category</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/10">
                <td className="p-3">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-12 h-12 rounded object-cover"
                  />
                </td>

                <td className="p-3">{p.title}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3">{p.category}</td>

                <td className="p-3 space-x-2">
                  <button className="px-3 py-1 bg-gray-400 text-black rounded">
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="px-3 py-1 bg-red-600 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Products;