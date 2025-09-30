import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

const Dashboard = ({ setToken }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data.user);
      } catch {
        localStorage.removeItem("accessToken");
        setToken(null);
        navigate("/login");
      }
    };
    fetchUser();
  }, [navigate, setToken]);

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
    } catch {}
    localStorage.removeItem("accessToken");
    setToken(null);
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300">
        <p className="text-lg font-semibold text-gray-700 animate-pulse">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex flex-col">
      {/* Navbar */}
      <header className="w-full flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <h1 className="text-xl font-bold text-blue-600">My Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      {/* Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome, {user.name} 👋
        </h2>
        <p className="text-gray-700 mb-6">{user.email}</p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate("/complaints")}
            className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition shadow"
          >
            📝 Complaints
          </button>
          <button
            onClick={() => setShowProfile(true)}
            className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition shadow"
          >
            👤 Profile
          </button>
        </div>
      </main>

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm text-center relative">
            <button
              onClick={() => setShowProfile(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg"
            >
              ✖
            </button>
            <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-2">{user.email}</p>
            <p className="text-gray-500 mb-4">User ID: {user.id}</p>
            <button
              onClick={() => setShowProfile(false)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
