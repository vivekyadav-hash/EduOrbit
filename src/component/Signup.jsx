import { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.type === "text" && e.target.placeholder.includes("name")
        ? "name"
        : e.target.type === "email"
        ? "email"
        : "password"]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); 
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#020a2a]">
      <div className="bg-[#0b1a3a] p-8 rounded-xl w-96 flex flex-col gap-4">

        <h1 className="text-white text-xl font-semibold text-center">
          Sign Up to Start!
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="p-2 rounded bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="p-2 rounded bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-2 rounded bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white rounded-full py-2 hover:bg-blue-600 transition"
          >
            Sign Up
          </button>

        </form>
      </div>
    </div>
  );
}

export default Signup;