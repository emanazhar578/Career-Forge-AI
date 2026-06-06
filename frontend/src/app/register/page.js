"use client";

import { useState } from "react";
import API from "@/utils/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiLock,
  FiArrowLeft,
  FiHome,
  FiEye,
  FiEyeOff
} from "react-icons/fi";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const register = async () => {
    try {
      await API.post("/auth/register", form);
      router.push("/login");
    } catch {
      alert("Register Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden text-white">

      {/* BACKGROUND IMAGE + OLIVE BLUR SAAS STYLE */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/forge.png"
          className="w-full h-full object-cover scale-110"
          alt="bg"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        {/* OLIVE TINT */}
        <div className="absolute inset-0 bg-[#556b2f]/25 mix-blend-multiply" />
      </div>

      {/* TOP NAV ICONS */}
      <div className="absolute top-5 left-5 right-5 flex justify-between z-20">

        <Link href="/login">
          <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white/10 border border-white/20 backdrop-blur-xl hover:scale-110 transition">
            <FiArrowLeft />
          </div>
        </Link>

        <Link href="/">
          <div className="w-11 h-11 rounded-full flex items-center justify-center bg-white/10 border border-white/20 backdrop-blur-xl hover:scale-110 transition">
            <FiHome />
          </div>
        </Link>

      </div>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-md mx-4"
      >

        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1f4d3a] via-[#a47148] to-[#1f4d3a] blur-2xl opacity-40 rounded-3xl scale-105" />

        {/* FORM CARD */}
        <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          {/* TITLE */}
          <h1 className="text-3xl font-bold text-center">
            Create Account
          </h1>

          <p className="text-center text-white/60 text-sm mt-2 mb-6">
            Join CareerForge AI
          </p>

          {/* NAME */}
          <div className="relative mb-4">
            <FiUser className="absolute left-3 top-3 text-white/60" />
            <input
              placeholder="Full Name"
              className="w-full pl-10 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-[#a47148]"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-4">
            <FiMail className="absolute left-3 top-3 text-white/60" />
            <input
              placeholder="Email Address"
              className="w-full pl-10 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-[#a47148]"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* PASSWORD (SHOW/HIDE ADDED) */}
          <div className="relative mb-4">
            <FiLock className="absolute left-3 top-3 text-white/60" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-[#a47148]"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-white/70"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {/* BUTTON */}
          <button
            onClick={register}
            className="w-full mt-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#1f4d3a] to-[#a47148] hover:scale-[1.02] transition shadow-lg"
          >
            Create Account
          </button>

          {/* LOGIN LINK */}
          <p className="text-center text-sm text-white/60 mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-[#a47148] hover:underline">
              Sign in
            </Link>
          </p>

        </div>
      </motion.div>
    </div>
  );
}