import { useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({ name: "", bio: "", avatar_url: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (!error) setProfile(data);

    setLoading(false);
  };

  // Upload avatar to Supabase Storage
  const uploadAvatar = async (file) => {
    const fileName = `${user.id}-${Date.now()}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(fileName, file);

    if (uploadError) {
      console.log(uploadError);
      return null;
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("avatars").getPublicUrl(fileName);

    return publicUrl;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const { name, bio, avatar_url } = profile;

    const { error } = await supabase
      .from("user_profiles")
      .update({ name, bio, avatar_url })
      .eq("id", user.id);

    setSaving(false);

    if (!error) navigate("/profile");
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
          Edit Profile
        </h1>

        <form onSubmit={handleSave} className="space-y-5">

          {/* Avatar Upload */}
          <div className="flex flex-col items-center">
            <img
              src={
                profile.avatar_url ||
                "https://i.ibb.co/4pDNDk1/avatar-default-icon.png"
              }
              className="w-32 h-32 rounded-full border-2 border-yellow-500 mb-3 object-cover"
            />

            <input
              type="file"
              accept="image/*"
              className="text-white cursor-pointer"
              onChange={async (e) => {
                const file = e.target.files[0];
                const url = await uploadAvatar(file);
                if (url) setProfile({ ...profile, avatar_url: url });
              }}
            />
          </div>

          {/* Name */}
          <div>
            <label className="text-gray-300 text-sm">Full Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 mt-1 rounded-lg bg-black/40 text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none"
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
            />
          </div>

          {/* Bio */}
          <div>
            <label className="text-gray-300 text-sm">Bio</label>
            <textarea
              className="w-full px-4 py-3 mt-1 rounded-lg bg-black/40 text-white placeholder-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none"
              rows="3"
              value={profile.bio}
              onChange={(e) =>
                setProfile({ ...profile, bio: e.target.value })
              }
            ></textarea>
          </div>

          <button
            disabled={saving}
            className="w-full py-3 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold rounded-lg hover:opacity-90 transition tracking-wide"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditProfile;