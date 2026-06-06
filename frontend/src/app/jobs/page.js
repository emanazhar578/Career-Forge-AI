"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiHome, FiArrowLeft } from "react-icons/fi";

export default function JobsPage() {
  const router = useRouter();

  const [jobType, setJobType] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [customField, setCustomField] = useState("");

  const [jobMode, setJobMode] = useState("");
  const [level, setLevel] = useState("");

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      setError("");
      setJobs([]);

      if (!jobType) return setError("Please select a field.");
      if (jobType === "Other" && !customField.trim())
        return setError("Please specify your field.");
      if (!workMode) return setError("Please select Remote or Physical.");

      setLoading(true);

      const field = jobType === "Other" ? customField : jobType;

      const res = await fetch("http://127.0.0.1:5000/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, workMode, jobMode, level }),
      });

      const data = await res.json();

      let jobsArray = Array.isArray(data)
        ? data
        : data.jobs || data.data || [];

      if (jobMode) {
        jobsArray = jobsArray.filter((j) =>
          (j.type || "").toLowerCase().includes(jobMode.toLowerCase())
        );
      }

      if (level) {
        jobsArray = jobsArray.filter((j) =>
          (j.level || "").toLowerCase().includes(level.toLowerCase())
        );
      }

      if (!jobsArray.length) {
        setError("No jobs found for your criteria.");
        setJobs([]);
        return;
      }

      setJobs(jobsArray);
    } catch (err) {
      setError(err.message || "Failed to fetch jobs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* ================= BACKGROUND IMAGE ================= */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
          className="w-full h-full object-cover scale-110 blur-sm"
        />

        {/* DARK BASE */}
        <div className="absolute inset-0 bg-black/50" />

        {/* ⭐ MAIN OLIVE SAAS BLUR TINT (FIXED PART) */}
        <div className="absolute inset-0 bg-[#556b2f]/55 mix-blend-multiply" />

        {/* EXTRA SOFT GREEN GLOW FOR PREMIUM FEEL */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#556b2f]/30 via-transparent to-black/60" />
      </div>

      {/* ================= NAVBAR ================= */}
      <div className="flex items-center justify-between px-6 py-4 mx-4 mt-4 rounded-2xl 
                      bg-white/10 backdrop-blur-xl border border-white/20">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 px-3 py-2 rounded-xl 
                     hover:bg-[#556b2f]/40 transition"
        >
          <FiArrowLeft />
          Back
        </button>

        <h1 className="text-lg font-bold text-[#e6eddc]">
          Jobs Finder
        </h1>

        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 px-3 py-2 rounded-xl 
                     hover:bg-[#556b2f]/40 transition"
        >
          Home
          <FiHome />
        </button>

      </div>

      {/* ================= CONTENT ================= */}
      <div className="max-w-4xl mx-auto p-6 relative z-10">

        <h1 className="text-4xl font-bold text-center text-[#e6eddc] mb-6">
          💼 Jobs & Internships Finder
        </h1>

        {/* FILTER CARD */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 mb-4"
          >
            <option value="">Choose Field</option>
            <option>Software Engineering</option>
            <option>Data Science</option>
            <option>AI / Machine Learning</option>
            <option>Cyber Security</option>
            <option>Web Development</option>
            <option>Mobile App Development</option>
            <option>UI/UX Design</option>
            <option>Graphic Design</option>
            <option>Digital Marketing</option>
            <option>Other</option>
          </select>

          {jobType === "Other" && (
            <input
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10 mb-4"
              placeholder="Specify Field"
              value={customField}
              onChange={(e) => setCustomField(e.target.value)}
            />
          )}

          <select
            value={jobMode}
            onChange={(e) => setJobMode(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 mb-4"
          >
            <option value="">Job Type</option>
            <option value="Job">Job</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 mb-4"
          >
            <option value="">Level</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Graduate">Graduate</option>
          </select>

          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="w-full p-3 rounded-xl bg-black/40 border border-white/10 mb-4"
          >
            <option value="">Work Mode</option>
            <option>Remote</option>
            <option>Physical</option>
          </select>

          {error && (
            <div className="text-red-300 mb-3">{error}</div>
          )}

          <button
            onClick={handleSearch}
            className="w-full bg-[#556b2f] hover:bg-[#6f8f3a] p-3 rounded-xl font-semibold"
          >
            {loading ? "Searching..." : "Find Jobs"}
          </button>
        </div>

        {/* RESULTS */}
        {jobs.length > 0 && (
          <div className="mt-8 space-y-4">

            {jobs.map((job, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-2xl flex gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#556b2f]/40 flex items-center justify-center">
                  🏢
                </div>

                <div className="flex-1">
                  <h3 className="text-xl text-[#e6eddc] font-bold">
                    {job.title}
                  </h3>

                  <p className="text-sm text-white/70">
                    {job.company}
                  </p>

                  <p className="text-xs text-white/50">
                    {job.location}
                  </p>

                  <div className="flex gap-2 mt-2 text-xs">
                    <span className="bg-black/30 px-2 py-1 rounded">
                      {job.type || jobMode}
                    </span>
                    <span className="bg-black/30 px-2 py-1 rounded">
                      {job.level || level}
                    </span>
                  </div>
                </div>

                <a
                  href={job.applyLink}
                  target="_blank"
                  className="bg-[#6f8f3a] hover:bg-[#556b2f] px-4 py-2 rounded-xl"
                >
                  Apply
                </a>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}