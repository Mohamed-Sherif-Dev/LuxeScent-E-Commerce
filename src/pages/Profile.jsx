import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../Context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  


  const [loading, setLoading] = useState(!profile);

  useEffect(() => {
    if (!user) return;
    if (profile) setLoading(false);
  }, [user, profile]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading...
      </div>
    );



  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-white/10 border border-white/20 backdrop-blur-xl p-10 rounded-2xl w-full max-w-lg shadow-xl">

        <h1 className="text-4xl font-semibold text-center text-white mb-6 tracking-wide">
          My Profile
        </h1>

        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <img
            src={
              profile?.avatars_url ||
              "https://i.ibb.co/4pDNDk1/avatar-default-icon.png"
            }
            alt="avatar"
            className="w-32 h-32 rounded-full border-2 border-yellow-500 object-cover"
          />
        </div>

        {/* Info */}
        <div className="space-y-4 text-white text-lg">

          <div className="border-b border-white/20 pb-2">
            <p className="text-gray-300 text-sm">Full Name</p>
            <p className="font-medium">{profile?.name}</p>
          </div>

          <div className="border-b border-white/20 pb-2">
            <p className="text-gray-300 text-sm">Email</p>
            <p className="font-medium">{user?.email}</p>
          </div>

          {profile?.role && (
            <div className="border-b border-white/20 pb-2">
              <p className="text-gray-300 text-sm">Role</p>
              <p className="font-medium capitalize">{profile.role}</p>
            </div>
          )}

          {profile?.bio && (
            <div className="border-b border-white/20 pb-2">
              <p className="text-gray-300 text-sm">Bio</p>
              <p className="font-medium">{profile.bio}</p>
            </div>
          )}
        </div>

        {/* Edit */}
        <button
          onClick={() => navigate("/edit-profile")}
          className="w-full mt-8 py-3 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold rounded-lg hover:opacity-90 transition"
        >
          Edit Profile
        </button>

        {/* My Orders */}
          <Link to="/my-orders" className="w-full h-full mt-8 block text-center py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-bold rounded-lg hover:opacity-90 transition">
            My Orders
          </Link>

        {/* Dashboard for Admin */}
        {profile?.role === "admin" && (
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-blue-400 text-white font-bold rounded-lg hover:opacity-90 transition"
          >
            Dashboard
          </button>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full mt-4 py-3 bg-gradient-to-r from-red-600 to-red-400 text-black font-bold rounded-lg hover:opacity-90 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default Profile;