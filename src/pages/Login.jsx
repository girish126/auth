import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../utils/api";

const Login = ({ setToken }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", form);

      // Store tokens
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      // Update state
      setToken(res.data.accessToken);

      // Redirect
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-gray-100">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
          alt="Corporate Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" /> 
      </div>

      {/* Login Card */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/95 p-8 rounded-3xl shadow-2xl w-full max-w-md"
      >
        {/* Title */}
        <h2 className="text-3xl font-extrabold mb-2 text-center text-indigo-700">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Please login to your account
        </p>

        {/* Error message */}
        {error && (
          <div className="mb-4 text-red-600 bg-red-100 border border-red-300 p-2 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        {/* Email Input */}
        <label className="block text-gray-700 font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />

        {/* Password Input */}
        <label className="block text-gray-700 font-medium mb-1">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          required
        />

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold shadow-md transition active:scale-95 ${
            loading ? "opacity-70 cursor-not-allowed" : "hover:bg-indigo-700"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Links */}
        <div className="flex justify-between items-center mt-4 text-sm">
          <Link
            to="/send-otp"
            className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline"
          >
            Forgot Password?
          </Link>
          <span className="text-gray-600">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </span>
        </div>
      </form>
    </div>
  );
};

export default Login;
