"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiHome,
  FiArrowLeft,
  FiLogOut,
  FiFileText,
  FiMessageSquare,
  FiUser,
  FiAward,
  FiBriefcase,
  FiTrendingUp,
} from "react-icons/fi";

export default function Dashboard() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const fallbackImg = "/forge.png";

  const cards = [
    {
      title: "Resume Analyzer",
      desc: "AI ATS score & improvement suggestions",
      icon: <FiFileText />,
      href: "/resume",
      img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4",
    },
    {
      title: "Mock Interview",
      desc: "Practice AI interview questions",
      icon: <FiMessageSquare />,
      href: "/interview",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      title: "Profile Review",
      desc: "LinkedIn & GitHub analysis",
      icon: <FiUser />,
      href: "/profile",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
    },
    {
      title: "CV Builder",
      desc: "Generate professional CV instantly",
      icon: <FiAward />,
      href: "/cv-builder",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
    },
    {
      title: "Career Score",
      desc: "Track your professional growth",
      icon: <FiTrendingUp />,
      href: "/careerDashboard",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    },
    {
      title: "Jobs Portal",
      desc: "Find internships & jobs",
      icon: <FiBriefcase />,
      href: "/jobs",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden text-white">

      {/* BACKGROUND (UNCHANGED) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#061a14]/95 via-[#0f2e24]/85 to-[#2b1b12]/90" />

        <div className="absolute top-0 left-0 w-[520px] h-[520px] bg-[#1f4d3a] blur-[180px] opacity-30 rounded-full" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[520px] bg-[#a47148] blur-[200px] opacity-30 rounded-full" />
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-[#2f5d50] blur-[160px] opacity-20 rounded-full" />
      </div>

      {/* NAVBAR */}
      <div className="sticky top-0 z-50 backdrop-blur-2xl bg-white/5 border-b border-white/10">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">

            <Link href="/">
              <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#1f4d3a] transition">
                <FiHome />
              </div>
            </Link>

            <button
              onClick={() => router.back()}
              className="w-11 h-11 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:bg-[#1f4d3a] transition"
            >
              <FiArrowLeft />
            </button>

          </div>

          <h1 className="text-xl md:text-2xl font-bold">
            CareerForge AI
          </h1>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#1f4d3a] to-[#a47148] hover:scale-105 transition"
          >
            <FiLogOut />
            Logout
          </button>

        </div>
      </div>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-14 text-center">

        <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm mb-5">
          🚀 AI Powered Career Platform
        </div>

        <h2 className="text-5xl font-extrabold">
          Welcome Back 👋
        </h2>

        <p className="text-white/70 mt-4 max-w-2xl mx-auto">
          Manage your career journey using AI-powered tools for resumes,
          interviews, professional growth and job opportunities.
        </p>

      </section>

      {/* CARDS */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {cards.map((item, i) => (
            <Link key={i} href={item.href}>

              <div className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 hover:border-[#a47148] transition duration-300 hover:-translate-y-2">

                {/* IMAGE WITH FALLBACK */}
                <img
                  src={item.img}
                  onError={(e) => (e.target.src = fallbackImg)}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

                <div className="relative p-8">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#1f4d3a] to-[#a47148] flex items-center justify-center text-2xl mb-6 shadow-lg">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-white/70">
                    {item.desc}
                  </p>

                  <div className="mt-6 text-[#d8b27a] font-semibold">
                    Open Tool →
                  </div>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-6 text-center text-white/50">
        © 2026 CareerForge AI — Premium AI Career Platform
      </footer>

    </div>
  );
}