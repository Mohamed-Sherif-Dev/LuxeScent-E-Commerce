import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



// const handleRegister = async (e) => {
//   e.preventDefault();
//   setError("");

//   console.log("REGISTER Function");

//   // Step 1: Sign Up
//   const { data, error } = await supabase.auth.signUp({
//     email: form.email,
//     password: form.password,
//   });

//   console.log("SIGNUP DATA:", data);
//   console.log("SIGNUP ERROR:", error);

//   if (error) return setError(error.message);

//   // Step 2: Login immediately (important for RLS)
//   await supabase.auth.signInWithPassword({
//     email: form.email,
//     password: form.password,
//   });

//   // Step 3: Get user ID after login
//   const { data: userData } = await supabase.auth.getUser();
//   const userId = userData.user.id;

//   console.log("USER ID:", userId);

//   // Step 4: Insert into user_profiles
//   const { error: insertError, data: insertData } = await supabase
//     .from("user_profiles")
//     .insert([
//       {
//         id: userId,
//         name: form.name,
//         avatar_url: null,
//         bio: "",
//       }
//     ]);

//   console.log("INSERT ERROR:", insertError);
//   console.log("INSERT RESULT:", insertData);

//   navigate("/login");
// };
const handleRegister = async (e) => {
  e.preventDefault();
  setError("");

  console.log("REGISTER Function");

  // Step 1: Sign Up
  const { data, error } = await supabase.auth.signUp({
    email: form.email,
    password: form.password,
  });

  console.log("SIGNUP DATA:", data);
  console.log("SIGNUP ERROR:", error);

  if (error) return setError(error.message);

  // Step 2: Login immediately (important for RLS)
  await supabase.auth.signInWithPassword({
    email: form.email,
    password: form.password,
  });

  // Step 3: Get user ID after login
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user.id;

  console.log("USER ID:", userId);

  // Step 4: Insert into user_profiles
  const { error: insertError, data: insertData } = await supabase
    .from("user_profiles")
    .insert([
      {
        id: userId,
        name: form.name,
        avatar_url: null,
        bio: "",
      }
    ]);

  console.log("INSERT ERROR:", insertError);
  console.log("INSERT RESULT:", insertData);

  navigate("/login");
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-90">
      <div className="w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl">

        <h1 className="text-3xl font-semibold text-center text-white tracking-wide mb-6">
          Create Account
        </h1>

        <form onSubmit={handleRegister} className="space-y-4">
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold tracking-wide hover:opacity-90 transition"
          >
            Register
          </button>

        </form>

        <p className="text-gray-300 text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-yellow-400 cursor-pointer hover:text-yellow-300"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;