import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Sidebar from "../Sidebar";

export default function CreateClass() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* เรียก Navbar ตรงๆ */}
      <Sidebar />
      
      {/* Main content */}
      <main className="flex flex-col flex-1 p-6">
        <div className="flex flex-col items-center justify-center flex-1">
          <h2 className="text-2xl font-bold mb-6">Create Class</h2>

          {/* Class Name */}
          <label htmlFor="class_name" className="block mb-4">
            <span className="block mb-1 text-gray-700">Class name</span>
            <input
              id="class_name"
              type="text"
              placeholder="Enter class name"
              className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          {/* Section */}
          <label htmlFor="section" className="block mb-4">
            <span className="block mb-1 text-gray-700">Section</span>
            <input
              id="section"
              type="text"
              placeholder="Enter section"
              className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          {/* Subject */}
          <label htmlFor="password" className="block mb-4">
            <span className="block mb-1 text-gray-700">Subject</span>
            <input
              id="subject"
              type="text"
              placeholder="Enter subject"
              className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          {/* Code Room */}
          <label htmlFor="code_room" className="block mb-4">
            <span className="block mb-1 text-gray-700">Code Room</span>
            <input
              id="code"
              type="text"
              placeholder="Enter subject"
              className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          {/* Buttons */}
          <button
            onClick={() => navigate("/myclass")}
            className="w-72 py-3 mt-9 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
          >
            Create
          </button>

          <button
            onClick={() => navigate("/myclass")}
            className="w-72 py-3 mt-4 bg-white border border-gray-400 text-gray-700 rounded-md hover:bg-gray-100 transition"
          >
            Back
          </button>
        </div>
      </main>
    </div>
  );
}
