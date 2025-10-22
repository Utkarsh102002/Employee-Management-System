import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#1C1C1C] ">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Sign In</h2>
          <p className="text-gray-500 mt-2">Access your task dashboard</p>
        </div>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-300 text-gray-800 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:bg-white transition-all placeholder-gray-400"
              type="email"
              placeholder="Email address"
            />
          </div>

          <div>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-300 text-gray-800 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 focus:bg-white transition-all placeholder-gray-400"
              type="password"
              placeholder="Password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl py-3 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95"
          >
            Log In
          </button>
        </form>
        <div>
          Testing Accounts:
          <br />
          Admin:utkarshshrivastava102002@gmail.com password:123
          <br />
          Employee:e@gmail.com password:123
        </div>
      </div>
    </div>
  );
};

export default Login;
