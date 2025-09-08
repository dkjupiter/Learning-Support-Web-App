import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* เรียก Navbar ตรงๆ */}
      <Sidebar />

      {/* Main content */}
      <main className="flex flex-col items-center justify-center flex-1 p-6">
        <h2 className="text-2xl font-bold mb-6">Sign in</h2>

        {/* Email */}
        <label htmlFor="email" className="block mb-4">
          <span className="block mb-1 text-gray-700">Email</span>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        {/* Password */}
        <label htmlFor="password" className="block mb-4">
          <span className="block mb-1 text-gray-700">Password</span>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <div className="w-72 border-b border-black mb-4"></div>

        <button className="w-72 flex items-center justify-center gap-2 bg-gray-200 py-3 rounded-md mb-6 hover:bg-gray-300 transition">
          <span className="w-6 h-6 bg-gray-500 rounded-full"></span>
          Continue with Google
        </button>

        {/* Buttons */}
        <button
          onClick={() => navigate("/myclass")}
          className="w-72 py-3 mt-9 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
        >
          Sign in
        </button>
        <button
          onClick={() => navigate("/register")}
          className="w-72 py-3 mt-4 bg-white border border-gray-400 text-gray-700 rounded-md hover:bg-gray-100 transition"
        >
          No account? Register!
        </button>
      </main>
    </div>
  );
}
