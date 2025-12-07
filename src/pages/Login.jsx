import { useState } from "react";
import { supabase } from "../supabase/supabaseClient";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword(form);
    if (error) return setError(error.message);

    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl text-white text-center mb-6 tracking-wide font-semibold">
          Welcome Back
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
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

          <button className="w-full py-3 rounded-lg bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold tracking-wide hover:opacity-90 transition">
            Login
          </button>
        </form>

        <p className="text-gray-300 text-center mt-4">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-yellow-400 cursor-pointer hover:text-yellow-300"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;