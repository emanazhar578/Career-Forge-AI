"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FiArrowRight,
  FiCpu,
  FiCheckCircle,
  FiBriefcase,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

export default function Home() {

  const [activeCard, setActiveCard] = useState(null);

  const features = [
    {
      icon: <FiCpu />,
      title: "AI Resume Analyzer",
      desc: "ATS score + keyword optimization in seconds.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=60",
    },
    {
      icon: <FiCheckCircle />,
      title: "Mock Interviews",
      desc: "Real-time AI interview simulation with feedback.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=60",
    },
    {
      icon: <FiBriefcase />,
      title: "Smart Job Matching",
      desc: "AI matches jobs based on your skills.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=60",
    },
    {
      icon: <FiTrendingUp />,
      title: "Career Growth Tracker",
      desc: "Visual progress of your career journey.",
      img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=60",
    },
    {
      icon: <FiUsers />,
      title: "AI Career Mentor",
      desc: "24/7 personalized guidance system.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=60",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden text-[#2b2b2b] bg-[#f5f1ea] scroll-smooth">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-[#2f5d50] blur-[150px] opacity-25 top-10 left-10 rounded-full" />
        <div className="absolute w-[450px] h-[450px] bg-[#a47148] blur-[160px] opacity-25 bottom-10 right-10 rounded-full" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-[#e5ded3]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <h1 className="text-xl font-extrabold text-[#2f5d50]">
            CareerForge AI
          </h1>

          {/* NAV LINKS (NOW WORKING SCROLL) */}
          <nav className="hidden md:flex gap-8 text-sm text-[#5b5b5b]">

            <a href="#home" className="hover:text-[#2f5d50] hover:drop-shadow-[0_0_8px_#2f5d50] transition">
              Home
            </a>

            <a href="#features" className="hover:text-[#2f5d50] hover:drop-shadow-[0_0_8px_#2f5d50] transition">
              Features
            </a>

            <a href="#cta" className="hover:text-[#2f5d50] hover:drop-shadow-[0_0_8px_#2f5d50] transition">
              Get Started
            </a>

            <a href="#footer" className="hover:text-[#2f5d50] hover:drop-shadow-[0_0_8px_#2f5d50] transition">
              Contact
            </a>

          </nav>

          <Link
            href="/register"
            className="px-5 py-2 rounded-xl bg-[#2f5d50] text-white hover:scale-105 transition"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          <p className="text-[#a47148] font-medium">
            🚀 Build Your Career With AI Intelligence
          </p>

          <h1 className="text-5xl font-extrabold mt-4 leading-tight">
            Grow into a <span className="text-[#2f5d50]">job-ready professional</span>
          </h1>

          <p className="text-[#6b6b6b] mt-6 text-lg">
            AI-powered resume scoring, interview training, job matching and career roadmap — all in one platform built for modern students.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8">
            <Link
              href="/register"
              className="px-6 py-4 rounded-xl bg-[#2f5d50] text-white flex items-center gap-2 hover:scale-105 transition"
            >
              Start Free <FiArrowRight />
            </Link>

            <Link
              href="/jobs"
              className="px-6 py-4 rounded-xl border border-[#d6c9b8] bg-white hover:shadow-md transition"
            >
              Explore Jobs
            </Link>
          </div>

          {/* 🔥 ADDED DETAIL BELOW BUTTONS (AS YOU REQUESTED) */}
          <p className="mt-6 text-sm text-[#6b6b6b] leading-relaxed">
            Join thousands of students already improving their careers with AI.
            Get instant resume feedback, practice real interviews, and find jobs that match your skills perfectly — all in one place.
          </p>

        </motion.div>

        {/* HERO IMAGE */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <Image
            src="/forge.png"
            alt="dashboard"
            width={900}
            height={700}
            className="w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2f5d50]/30 to-transparent" />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">

        <h2 className="text-3xl font-bold text-center text-[#2f5d50]">
          Powerful AI Career Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {features.map((f, i) => (
            <motion.div
              key={i}
              onClick={() => setActiveCard(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}

              className={`relative h-[240px] rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-300
              ${activeCard === i ? "ring-4 ring-green-400 shadow-green-300" : ""}`}
            >

              <Image
                src={f.img}
                alt={f.title}
                fill
                className="object-cover"
              />

              {activeCard === i && (
                <div className="absolute inset-0 bg-green-500/20 animate-pulse" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="absolute bottom-0 p-5 text-white">

                <div className="flex items-center gap-2 text-lg font-semibold">
                  {f.icon}
                  {f.title}
                </div>

                <p className="text-sm text-gray-200 mt-1">
                  {f.desc}
                </p>

              </div>

            </motion.div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 flex justify-center">

        <div className="text-center max-w-3xl">

          <h2 className="text-4xl font-bold text-[#2f5d50]">
            Start Your AI Career Journey
          </h2>

          <p className="mt-4 text-[#6b6b6b]">
            Get AI guidance, resume scoring & job matching instantly
          </p>

          <div className="flex justify-center gap-4 mt-8">

            <Link href="/register" className="px-8 py-4 rounded-xl bg-[#2f5d50] text-white">
              Get Started
            </Link>

            <Link href="/jobs" className="px-8 py-4 rounded-xl border border-[#d6c9b8] bg-white">
              Explore Jobs
            </Link>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="py-10 text-center text-[#6b6b6b] border-t border-[#e5ded3]">
        © 2026 CareerForge AI
      </footer>

    </div>
  );
}