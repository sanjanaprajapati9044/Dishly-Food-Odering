import axios from "axios";
import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from 'react-toastify';

const Login = () => {

    const api_url = import.meta.env.VITE_API_URL
    const [form, setForm] = useState({
        email:'',
        passowrd:'',
    });

    const handleChange = (e) =>{
    const {name, value} = e.target
    setForm((prev)=>({...prev, [name]:value}));
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${api_url}/api/user/admin-login`, form)
            
            if(res.data.success){
                localStorage.setItem('token', res.data.token)
                window.location.href='/'
            }

        } catch (error) {
            if(error.status === 401){
                localStorage.removeItem('token')
                toast.error("Invalid Credentials");

            }else{
                localStorage.removeItem('token')
                toast.error("Server Error");
            }
        }
    }

  return (
    <div className="min-h-screen flex bg-white">

      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-amber-500 to-orange-600 p-12 flex-col justify-between text-white">

        <img
          src="/logo.png"
          alt="Dishly"
          className="w-32 h-auto object-contain brightness-0 invert"
        />

        <div className="max-w-md">
          <div className="text-7xl mb-8">🍔 🍕</div>

          <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
            Welcome Back to Dishly!
          </h1>

          <p className="mt-5 text-amber-50 text-lg leading-relaxed">
            Manage your food business, track orders and
            keep everything running smoothly.
          </p>
        </div>

        <p className="text-sm text-amber-100">
          © 2026 Dishly. All rights reserved.
        </p>

      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-5 sm:p-10">

        <div className="w-full max-w-md">

          <div className="lg:hidden mb-10 text-center">
            <img
              src="/logo.png"
              alt="Dishly"
              className="w-28 mx-auto object-contain"
            />
          </div>

          <div className="mb-8">
            <span className="text-sm font-semibold text-amber-600">
              ADMIN ACCOUNT
            </span>

            <h2 className="text-3xl font-bold text-gray-900 mt-3">
              Login to your account
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              Enter your details to access your dashboard.
            </p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-12 px-4 rounded-xl border border-gray-300 outline-none text-sm focus:border-amber-600 focus:ring-4 focus:ring-amber-600/10 transition"
                required
                name="email"
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full h-12 px-4 rounded-xl border border-gray-300 outline-none text-sm focus:border-amber-600 focus:ring-4 focus:ring-amber-600/10 transition"
                required
                name="password"
                onChange={handleChange}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm font-semibold text-amber-600 hover:text-amber-700"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 shadow-lg shadow-amber-600/20 transition active:scale-[0.98]"
            >
              Login
            </button>

          </form>

          <div className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-amber-600 hover:text-amber-700"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
