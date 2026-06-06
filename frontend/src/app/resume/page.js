"use client";

import { useState } from "react";
import API from "@/utils/api";
import { Upload, FileText, Copy, Trash2, Sparkles, Home, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ResumePage() {
  const router = useRouter();

  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const [fileLoading, setFileLoading] = useState(false);
  const [textLoading, setTextLoading] = useState(false);

  const [error, setError] = useState("");

  const uploadFile = async () => {
    if (!file) return setError("Please select a file");

    const token = localStorage.getItem("token");
    if (!token) return setError("Login required");

    try {
      setFileLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("file", file);

      const res = await API.post("/resume/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
    } catch {
      setError("Upload failed");
    } finally {
      setFileLoading(false);
    }
  };

  const analyzeText = async () => {
    if (!text) return setError("Paste resume text");

    const token = localStorage.getItem("token");
    if (!token) return setError("Login required");

    try {
      setTextLoading(true);
      setError("");

      const res = await API.post(
        "/ai/resume",
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult(res.data);
    } catch {
      setError("Analysis failed");
    } finally {
      setTextLoading(false);
    }
  };

  const copyResult = () => {
    if (!result) return;

    navigator.clipboard.writeText(`
ATS Score: ${result.atsScore}
Strengths: ${result.strengths?.join(", ") || "N/A"}
Weaknesses: ${result.weaknesses?.join(", ") || "N/A"}
Suggestions: ${result.suggestions || "N/A"}
    `);

    alert("Copied!");
  };

  const clearAll = () => {
    setFile(null);
    setText("");
    setResult(null);
    setError("");
  };

  return (
    <div className="min-h-screen relative text-white px-6 py-10 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
          className="w-full h-full object-cover blur-sm scale-110"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-[#556b2f]/40 mix-blend-multiply" />
      </div>

      <div className="relative z-10">

        {/* NAVBAR */}
        <div className="flex items-center justify-between mb-8 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl">

          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-[#556b2f]/40"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="text-[#dbe7c9] font-bold text-lg">
            AI Resume Analyzer
          </h1>

          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-[#556b2f]/40"
          >
            Home
            <Home size={18} />
          </button>

        </div>

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold flex justify-center items-center gap-3">
            <Sparkles className="text-[#dbe7c9]" />
            AI Resume Analyzer
          </h1>
          <p className="text-white/60 mt-3">
            Upload file or paste text — get instant AI feedback
          </p>
        </div>

        {/* INPUT */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* FILE */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
            <h2 className="text-xl mb-4 text-[#dbe7c9] flex items-center gap-2">
              <Upload />
              Upload Resume
            </h2>

            <label className="block border-2 border-dashed border-white/30 p-6 rounded-xl text-center cursor-pointer hover:border-[#556b2f]">
              <input
                type="file"
                hidden
                onChange={(e) => setFile(e.target.files[0])}
              />
              <FileText className="mx-auto mb-2 text-white/60" />
              <p className="text-sm text-white/70">
                {file ? file.name : "Click to upload file"}
              </p>
            </label>

            <button
              onClick={uploadFile}
              disabled={fileLoading}
              className="w-full mt-4 bg-[#556b2f] hover:bg-[#6f8f3a] py-2 rounded-xl"
            >
              {fileLoading ? "Analyzing..." : "Upload & Analyze"}
            </button>
          </div>

          {/* TEXT */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
            <h2 className="text-xl mb-4 text-[#dbe7c9] flex items-center gap-2">
              <FileText />
              Paste Resume
            </h2>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-44 p-4 rounded-xl bg-black/50 border border-white/10"
              placeholder="Paste resume here..."
            />

            <button
              onClick={analyzeText}
              disabled={textLoading}
              className="w-full mt-4 bg-[#556b2f] hover:bg-[#6f8f3a] py-2 rounded-xl"
            >
              {textLoading ? "Analyzing..." : "Analyze Text"}
            </button>
          </div>
        </div>

        {/* RESULT */}
        {result && (
          <div className="mt-10 bg-white/10 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">

            <h2 className="text-2xl font-bold mb-5 text-[#dbe7c9]">
              AI Result
            </h2>

            <div className="text-4xl font-bold text-[#dbe7c9] mb-6">
              ATS Score: {result.atsScore}
            </div>

            <div className="grid md:grid-cols-3 gap-4">

              {/* STRENGTHS */}
              <div className="bg-[#556b2f]/20 p-4 rounded-xl">
                <h3 className="text-[#dbe7c9] font-bold text-lg mb-2">
                  ✦ Strengths
                </h3>
                <p className="text-white/80">
                  {result.strengths?.join(", ")}
                </p>
              </div>

              {/* WEAKNESSES */}
              <div className="bg-black/30 p-4 rounded-xl">
                <h3 className="text-[#ffb4b4] font-bold text-lg mb-2">
                  ⚠ Weaknesses
                </h3>
                <p className="text-white/80">
                  {result.weaknesses?.join(", ")}
                </p>
              </div>

              {/* SUGGESTIONS */}
              <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                <h3 className="text-[#a7f3d0] font-bold text-lg mb-2">
                  ✨ Suggestions
                </h3>
                <p className="text-white/80">
                  {result.suggestions || "N/A"}
                </p>
              </div>

            </div>

            <button
              onClick={copyResult}
              className="mt-5 bg-[#556b2f] px-4 py-2 rounded-xl"
            >
              Copy Result
            </button>

          </div>
        )}

      </div>
    </div>
  );
}