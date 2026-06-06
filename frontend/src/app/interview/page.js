"use client";

import { useState } from "react";
import API from "@/utils/api";
import { FiArrowLeft, FiHome } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function InterviewPage() {
  const router = useRouter();

  const [role, setRole] = useState("");
  const [customRole, setCustomRole] = useState("");

  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);

  const [answers, setAnswers] = useState([]);
  const [answer, setAnswer] = useState("");

  const [result, setResult] = useState(null);

  const [loadingStart, setLoadingStart] = useState(false);
  const [loadingFinish, setLoadingFinish] = useState(false);

  const [error, setError] = useState("");

  const currentQuestion = questions?.[index];
  const finalRole = role === "Other" ? customRole : role;

  // ================= START =================
  const startInterview = async () => {
    try {
      setError("");

      const cleanRole = finalRole?.trim();

      if (!cleanRole) {
        setError("Please select or enter a role");
        return;
      }

      setLoadingStart(true);

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/interview/start",
        { role: cleanRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const q = res.data?.questions;

      if (!Array.isArray(q) || q.length === 0) {
        setError("No questions received from AI");
        return;
      }

      setQuestions(q);
      setIndex(0);
      setAnswer("");
      setAnswers([]);
      setResult(null);

    } catch (err) {
      setError("Failed to start interview");
    } finally {
      setLoadingStart(false);
    }
  };

  // ================= NEXT =================
  const nextQuestion = () => {
    if (!answer.trim()) {
      setError("Please write an answer first");
      return;
    }

    const updated = [...answers];
    updated[index] = {
      question: currentQuestion,
      answer: answer,
    };

    setAnswers(updated);
    setAnswer("");
    setError("");

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      finishInterview(updated);
    }
  };

  // ================= FINISH =================
  const finishInterview = async (finalAnswers) => {
    try {
      setLoadingFinish(true);

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/interview/final-evaluate",
        { role: finalRole, answers: finalAnswers },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult(res.data);

      let rawScore = Number(res.data?.score || 0);
      let normalized = rawScore;

      if (normalized < 40) normalized = 40 + Math.floor(rawScore / 2);
      if (normalized > 100) normalized = 100;

      localStorage.setItem("mockScore", String(normalized));
      res.data.score = normalized;

      localStorage.setItem("interviewResult", JSON.stringify(res.data));

      const history =
        JSON.parse(localStorage.getItem("interviewHistory")) || [];

      history.push({
        score: normalized,
        feedback: res.data?.feedback || "",
        date: new Date().toLocaleString(),
      });

      localStorage.setItem("interviewHistory", JSON.stringify(history));

    } catch (err) {
      setError("Final evaluation failed");
    } finally {
      setLoadingFinish(false);
    }
  };

  return (
    <div className="min-h-screen text-white relative overflow-y-auto">

      {/* ✅ NAVBAR */}
      <div className="w-full flex items-center justify-between px-6 py-4 bg-white/10 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#a3a06d] font-semibold hover:opacity-70"
        >
          <FiArrowLeft />
          Back
        </button>

        <h1 className="text-lg font-bold text-[#a3a06d]">
          Mock Interview
        </h1>

        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-[#a3a06d] font-semibold hover:opacity-70"
        >
          Home
          <FiHome />
        </button>
      </div>

      {/* 🌿 BACKGROUND (NEW INTERVIEW IMAGE) */}
      <div className="fixed inset-0 -z-10">

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          className="w-full h-full object-cover scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1f14]/85 via-[#1a2e1f]/80 to-black/90" />

        <div className="absolute w-[500px] h-[500px] bg-[#1f4d3a] blur-[160px] opacity-30 top-10 left-10 rounded-full" />
        <div className="absolute w-[450px] h-[450px] bg-[#a3a06d] blur-[160px] opacity-20 bottom-10 right-10 rounded-full" />
      </div>

      {/* HEADER */}
      <div className="text-center pt-10 mb-10">
        <h1 className="text-4xl font-bold text-[#a3a06d]">
          AI Mock Interview Platform
        </h1>
        <p className="text-white/60 mt-2">
          Practice real interviews with AI feedback
        </p>
      </div>

      {/* ROLE CARD */}
      <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl">

        <h2 className="text-xl font-bold mb-4 text-[#a3a06d]">
          🎯 Select Role
        </h2>

        <select
          className="w-full p-3 rounded-lg bg-black/40 border border-white/10 mb-4"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">-- Select Role --</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="AI Engineer">AI Engineer</option>
          <option value="Data Scientist">Data Scientist</option>
          <option value="Other">Other</option>
        </select>

        {role === "Other" && (
          <input
            className="w-full p-3 rounded-lg bg-black/40 border border-white/10 mb-4"
            placeholder="Enter custom role"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
          />
        )}

        <button
          onClick={startInterview}
          disabled={loadingStart}
          className="w-full bg-gradient-to-r from-[#a3a06d] to-[#1f4d3a] text-black font-bold py-3 rounded-lg"
        >
          {loadingStart ? "Generating..." : "Start Interview"}
        </button>

        {error && <p className="mt-3 text-red-400">{error}</p>}
      </div>

      {/* QUESTION */}
      {questions.length > 0 && currentQuestion && !result && (
        <div className="max-w-3xl mx-auto mt-10 bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">

          <h2 className="text-white/60 mb-2">
            Question {index + 1} of {questions.length}
          </h2>

          <h1 className="text-xl font-bold text-[#a3a06d] mb-4">
            {typeof currentQuestion === "string"
              ? currentQuestion
              : currentQuestion?.prompt}
          </h1>

          <textarea
            className="w-full h-32 p-3 rounded-lg bg-black/40 border border-white/10"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <button
            onClick={nextQuestion}
            className="mt-4 w-full bg-gradient-to-r from-[#1f4d3a] to-[#a3a06d] text-black font-bold py-3 rounded-lg"
          >
            {index === questions.length - 1
              ? loadingFinish ? "Finishing..." : "Finish Interview"
              : "Next Question"}
          </button>
        </div>
      )}

      {/* RESULT */}
      {result && (
        <div className="max-w-3xl mx-auto mt-10 bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl text-center">

          <h2 className="text-2xl font-bold text-[#a3a06d] mb-4">
            🎉 Interview Completed
          </h2>

          <div className="w-32 h-32 mx-auto rounded-full border-8 border-[#a3a06d] flex items-center justify-center mb-4">
            <span className="text-2xl font-bold">
              {result.score}%
            </span>
          </div>

          <p className="text-white/70">
            {result.feedback}
          </p>
        </div>
      )}

    </div>
  );
}