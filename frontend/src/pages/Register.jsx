import { useState } from "react";
import API from "../utils/axiosClient";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-xl w-96">
        <h1 className="text-3xl font-bold mb-6 text-center">Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <input
            className="w-full p-3 bg-gray-700 rounded-lg outline-none"
            placeholder="Name"
            type="text"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full p-3 bg-gray-700 rounded-lg outline-none"
            placeholder="Email"
            type="email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full p-3 bg-gray-700 rounded-lg outline-none"
            placeholder="Password"
            type="password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="w-full bg-blue-600 p-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account?  
          <Link to="/" className="text-blue-400 ml-1">Login</Link>
        </p>
      </div>
    </div>
  );
}
