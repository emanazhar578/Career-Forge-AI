"use client";

import { useState } from "react";
import API from "@/utils/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiLogIn, FiUser, FiArrowLeft, FiHome, FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ONLY ADDED (password toggle state)
  const [showPassword, setShowPassword] = useState(false);

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/forge.png"
          className="w-full h-full object-cover scale-110"
          alt="bg"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      </div>

      {/* BACK BUTTON */}
      <button
        onClick={() => router.back()}
        className="absolute top-6 left-6 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 border border-white/20 backdrop-blur-xl hover:scale-110 transition"
      >
        <FiArrowLeft className="text-[#a47148] text-lg" />
      </button>

      {/* HOME BUTTON */}
      <button
        onClick={() => router.push("/")}
        className="absolute top-6 right-6 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 border border-white/20 backdrop-blur-xl hover:scale-110 transition"
      >
        <FiHome className="text-[#a47148] text-lg" />
      </button>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-md mx-4"
      >

        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1f4d3a] via-[#a47148] to-[#1f4d3a] blur-2xl opacity-40 rounded-3xl scale-105" />

        {/* FORM */}
        <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          {/* TITLE */}
          <div className="flex items-center justify-center gap-2 text-white mb-1">
            <FiUser className="text-[#a47148] text-xl" />
            <h1 className="text-3xl font-bold">Welcome Back</h1>
          </div>

          <p className="text-center text-white/60 text-sm mb-6">
            Login to CareerForge AI
          </p>

          {/* EMAIL */}
          <div className="relative mb-4">
            <FiMail className="absolute left-3 top-3.5 text-[#a47148] text-lg" />
            <input
              className="w-full pl-10 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 outline-none focus:border-[#a47148]"
              placeholder="Email Address"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* PASSWORD (UPDATED ONLY HERE) */}
          <div className="relative mb-5">
            <FiLock className="absolute left-3 top-3.5 text-[#a47148] text-lg" />

            <input
              type={showPassword ? "text" : "password"}
              className="w-full pl-10 pr-10 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 outline-none focus:border-[#a47148]"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            {/* TOGGLE ICON */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-[#a47148]"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {/* BUTTON */}
          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#1f4d3a] to-[#a47148] hover:scale-[1.02] transition shadow-lg"
          >
            <FiLogIn />
            Login
          </button>

          {/* LINK */}
          <p className="text-center text-sm text-white/60 mt-5">
            Don’t have an account?{" "}
            <Link href="/register" className="text-[#a47148] hover:underline">
              Create account
            </Link>
          </p>

        </div>
      </motion.div>
    </div>
  );
}