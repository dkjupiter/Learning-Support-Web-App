import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navbar */}
      <header className="flex items-center p-4 bg-gray-200">
        <button className="mr-2 w-8 h-8 bg-gray-400 rounded"></button>
        <h1 className="text-2xl font-extrabold tracking-widest">GUASKREAL!</h1>
      </header>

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

        <p className="mb-6">
          Don't have an account?{" "}
          <Link to="/register" className="underline font-medium hover:text-blue-600">
            Sign up
          </Link>
        </p>

        <button className="w-32 py-3 bg-gray-200 rounded-md hover:bg-gray-300 transition">
          Enter
        </button>
      </main>
    </div>
  );
}
