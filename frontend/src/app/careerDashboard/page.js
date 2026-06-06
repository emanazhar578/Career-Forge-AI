"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { FiArrowLeft, FiHome } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function CareerDashboard() {
  const router = useRouter();

  const [resumeScore, setResumeScore] = useState(0);
  const [interviewScore, setInterviewScore] = useState(0);
  const [careerScore, setCareerScore] = useState(0);

  const [level, setLevel] = useState("");
  const [feedback, setFeedback] = useState("");
  const [nextSteps, setNextSteps] = useState([]);

  const [previousCareerScore, setPreviousCareerScore] = useState(0);
  const [improvement, setImprovement] = useState("");

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const resume = Number(localStorage.getItem("resumeScore")) || 0;
    const interview = Number(localStorage.getItem("mockScore")) || 0;

    setResumeScore(resume);
    setInterviewScore(interview);

    const avg = Math.round((resume + interview) / 2);
    setCareerScore(avg);

    const previous = Number(localStorage.getItem("lastCareerScore"));
    setPreviousCareerScore(previous || 0);

    const diff = avg - (previous || 0);

    if (!previous) {
      setImprovement("Starting your AI journey 🚀");
    } else if (diff > 0) {
      setImprovement(`🔥 Growth +${diff} points`);
    } else if (diff < 0) {
      setImprovement(`⚠️ Drop ${Math.abs(diff)} points`);
    } else {
      setImprovement("Stable performance");
    }

    localStorage.setItem("lastCareerScore", String(avg));

    if (avg >= 80) {
      setLevel("Elite Developer");
      setFeedback("Outstanding performance. You are ready for top tech roles.");
      setNextSteps(["FAANG Applications", "System Design", "Open Source"]);
    } else if (avg >= 60) {
      setLevel("Skilled Developer");
      setFeedback("Good progress. Focus on consistency.");
      setNextSteps(["Daily Coding", "Mock Interviews", "Build Projects"]);
    } else {
      setLevel("Rising Beginner");
      setFeedback("Focus on fundamentals and practice daily.");
      setNextSteps(["DSA Basics", "Web Basics", "Small Projects"]);
    }

    setChartData([
      { name: "Resume", value: resume },
      { name: "Interview", value: interview },
      { name: "Career", value: avg },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f1e8] text-[#2b2b2b] overflow-y-auto">

      {/* ✅ NAVBAR (ONLY ADDED PART) */}
      <div className="w-full flex items-center justify-between px-6 py-4 bg-white/70 backdrop-blur-xl border-b border-[#e5ded3] sticky top-0 z-50">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#1f4d3a] font-semibold hover:opacity-70"
        >
          <FiArrowLeft />
          Back
        </button>

        <h1 className="text-lg font-bold text-[#1f4d3a]">
          Career Dashboard
        </h1>

        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-[#1f4d3a] font-semibold hover:opacity-70"
        >
          Home
          <FiHome />
        </button>

      </div>

      {/* 🌿 BACKGROUND GLOW */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-[#1f4d3a] blur-[160px] opacity-20 top-10 left-10 rounded-full" />
        <div className="absolute w-[450px] h-[450px] bg-[#a47148] blur-[160px] opacity-20 bottom-10 right-10 rounded-full" />
      </div>

      {/* HERO */}
      <div className="relative w-full h-[340px] flex items-center justify-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          className="absolute w-full h-full object-cover opacity-20"
        />

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-5xl font-extrabold text-[#1f4d3a] drop-shadow-sm">
            AI Career Dashboard
          </h1>

          <p className="text-[#6b6b6b] mt-3">
            Track your growth with AI intelligence
          </p>
        </motion.div>
      </div>

      {/* SCORE CARDS */}
      <div className="grid md:grid-cols-3 gap-6 px-6 -mt-10">

        {[
          { title: "Resume Score", value: resumeScore, color: "text-[#1f4d3a]" },
          { title: "Interview Score", value: interviewScore, color: "text-[#a47148]" },
          { title: "Career Score", value: careerScore, color: "text-[#2f5d50]" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-6 rounded-2xl bg-white/80 backdrop-blur-xl border border-[#e5ded3] shadow-lg"
          >
            <p className="text-sm text-[#7a7a7a]">{item.title}</p>
            <h2 className={`text-4xl font-bold mt-2 ${item.color}`}>
              {item.value}/100
            </h2>
          </motion.div>
        ))}

      </div>

      {/* GRAPH */}
      <div className="px-6 mt-6">

        <div className="p-6 rounded-2xl bg-white border border-[#e5ded3] shadow-xl">

          <h2 className="text-xl font-bold text-[#1f4d3a] mb-4">
            📊 Performance Analytics
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>

                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1f4d3a" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a47148" stopOpacity={0}/>
                  </linearGradient>
                </defs>

                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <CartesianGrid strokeDasharray="3 3" />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#1f4d3a"
                  fill="url(#g1)"
                />

              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* LEVEL + FEEDBACK */}
      <div className="grid md:grid-cols-2 gap-6 px-6 mt-6">

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-[#1f4d3a] text-white shadow-xl"
        >
          <h2 className="text-lg opacity-80">🎯 Level</h2>
          <p className="text-3xl font-bold mt-2">{level}</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-2xl bg-white border border-[#e5ded3] shadow"
        >
          <h2 className="text-lg text-[#1f4d3a] font-bold">🧠 AI Feedback</h2>
          <p className="text-[#6b6b6b] mt-3">{feedback}</p>
        </motion.div>

      </div>

      {/* ROADMAP */}
      <div className="px-6 mt-6">

        <div className="p-6 rounded-2xl bg-white border border-[#e5ded3] shadow">

          <h2 className="text-xl font-bold text-[#1f4d3a] mb-3">
            🚀 Growth Roadmap
          </h2>

          <div className="space-y-3">
            {nextSteps.map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 8 }}
                className="p-3 rounded-xl bg-[#f6f1e8] border border-[#e5ded3]"
              >
                {step}
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* PROGRESS */}
      <div className="px-6 mt-6 pb-10">

        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1f4d3a]/10 to-[#a47148]/10 border border-[#e5ded3]">

          <h2 className="text-xl font-bold text-[#1f4d3a]">
            📈 Progress Tracking
          </h2>

          <p className="mt-2 text-[#6b6b6b]">
            Previous: <span className="text-[#a47148]">{previousCareerScore}</span>
          </p>

          <p className="text-[#6b6b6b]">
            Current: <span className="text-[#1f4d3a]">{careerScore}</span>
          </p>

          <p className="mt-3 font-semibold text-[#2b2b2b]">
            {improvement}
          </p>

        </div>
      </div>

    </div>
  );
}