import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar */}
      <header className="flex items-center p-4 bg-gray-200">
        <button className="mr-2 w-8 h-8 bg-gray-400 rounded"></button>
        <h1 className="text-2xl font-extrabold tracking-widest">GUASKREAL!</h1>
      </header>

      {/* Main content */}
      <main className="flex flex-col flex-1 p-6">
        {/* ปุ่ม Back */}
        <button
          onClick={() => navigate("/")}
          className="self-start mb-4 text-gray-700 hover:underline transition"
        >
          ← Back
        </button>

        <div className="flex flex-col items-center justify-center flex-1">
          <h2 className="text-2xl font-bold mb-6">Register</h2>

          {/* Name */}
          <label htmlFor="name" className="block mb-4">
            <span className="block mb-1 text-gray-700">Name</span>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              className="w-72 p-3 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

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

          <button
            onClick={() => navigate("/")}
            className="w-32 py-3 mt-9 bg-gray-200 rounded-md hover:bg-gray-300 transition"
          >
            Enter
          </button>
        </div>
      </main>
    </div>
  );
}
