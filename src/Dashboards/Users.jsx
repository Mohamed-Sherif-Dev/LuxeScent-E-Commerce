import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Step 1 — Wait for AuthContext to finish loading
  if (loading) {
    return (
      <div className="text-white text-center text-xl p-10">
        Loading...
      </div>
    );
  }

  // Step 2 — Only admin can access this page
  useEffect(() => {
    if (!profile) return;

    if (profile.role !== "admin") {
      navigate("/");
    } else {
      fetchUsers();
    }
  }, [profile]);

  // Step 3 — Fetch all users
  const fetchUsers = async () => {
    setFetching(true);

    const { data, error } = await supabase
      .from("user_profiles")
      .select("id, name, role, created_at");

    if (!error) {
      setUsers(data);
    }

    setFetching(false);
  };

  // Change role
  const updateRole = async (id, newRole) => {
    await supabase
      .from("user_profiles")
      .update({ role: newRole })
      .eq("id", id);

    fetchUsers();
  };

  // Delete user
  const deleteUser = async (id) => {
    await supabase.from("user_profiles").delete().eq("id", id);
    fetchUsers();
  };

  if (fetching) {
    return (
      <div className="text-white text-center text-xl p-10">
        Loading Users...
      </div>
    );
  }

  return (
    <div className="text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Users Management</h1>

      <div className="overflow-x-auto bg-white/10 rounded-xl p-4 border border-white/20">
        <table className="w-full text-left">
          <thead>
            <tr className="text-yellow-400 border-b border-white/20">
              <th className="p-3">Name</th>
              <th className="p-3">Role</th>
              <th className="p-3">ID</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-white/10">
                <td className="p-3">{u.name || "No Name"}</td>
                <td className="p-3 capitalize">{u.role}</td>
                <td className="p-3 text-xs text-gray-300">{u.id}</td>

                <td className="p-3 space-x-2">

                  {u.role !== "admin" ? (
                    <button
                      onClick={() => updateRole(u.id, "admin")}
                      className="px-3 py-1 bg-yellow-500 text-black rounded"
                    >
                      Make Admin
                    </button>
                  ) : (
                    <button
                      onClick={() => updateRole(u.id, "user")}
                      className="px-3 py-1 bg-gray-400 text-black rounded"
                    >
                      Remove Admin
                    </button>
                  )}

                  <button
                    onClick={() => deleteUser(u.id)}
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

export default Users;