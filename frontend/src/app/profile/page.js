"use client";

import { useEffect, useState } from "react";
import API from "@/utils/api";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  const [data, setData] = useState({
    github: "",
    linkedin: "",
    portfolio: "",
  });

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchProfiles = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await API.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProfiles(res.data || []);
    } catch (err) {
      setProfiles(JSON.parse(localStorage.getItem("savedProfiles")) || []);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const save = async () => {
    setError("");
    setSuccess("");

    if (!data.github && !data.linkedin && !data.portfolio) {
      setError("Please enter at least one field");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await API.put("/auth/update", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const updated = [res.data, ...profiles];
      setProfiles(updated);

      localStorage.setItem("savedProfiles", JSON.stringify(updated));

      setSuccess("Profile saved successfully ✅");
      setData({ github: "", linkedin: "", portfolio: "" });
    } catch (err) {
      setError("Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  const deleteProfile = (index) => {
    const updated = profiles.filter((_, i) => i !== index);
    setProfiles(updated);
  };

  const editProfile = (profile, index) => {
    setData(profile);
    deleteProfile(index);
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* ================= STRONG OLIVE SAAS BACKGROUND ================= */}
      <div className="fixed inset-0 -z-50">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2400&q=80"
          className="w-full h-full object-cover blur-[2px] scale-110"
        />
      </div>

      {/* DARK LAYER */}
      <div className="fixed inset-0 bg-black/55 -z-40"></div>

      {/* OLIVE STRONG SAAS TINT (UPDATED) */}
      <div className="fixed inset-0 bg-[#556b2f]/45 mix-blend-multiply -z-30"></div>

      {/* EXTRA SOFT GREEN GLOW FOR PREMIUM LOOK */}
      <div className="fixed inset-0 bg-green-900/10 -z-20"></div>

      {/* CONTENT */}
      <div className="relative z-10 p-6">

        {/* NAVBAR */}
        <div className="flex items-center justify-between mb-6 bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl">

          <button onClick={() => router.back()} className="flex gap-2 items-center">
            <FiArrowLeft />
            Back
          </button>

          <h1 className="text-[#dbe7c9] font-bold">
            Profile Dashboard
          </h1>

          <button onClick={() => router.push("/")} className="flex gap-2 items-center">
            Home
            <FiHome />
          </button>

        </div>

        {/* TITLE */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-[#dbe7c9]">
            👤 Profile Dashboard
          </h1>
        </div>

        {/* FORM */}
        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20">

          <input
            placeholder="GitHub"
            className="w-full mb-3 p-3 rounded-xl bg-black/40"
            value={data.github}
            onChange={(e) => setData({ ...data, github: e.target.value })}
          />

          <input
            placeholder="LinkedIn"
            className="w-full mb-3 p-3 rounded-xl bg-black/40"
            value={data.linkedin}
            onChange={(e) => setData({ ...data, linkedin: e.target.value })}
          />

          <input
            placeholder="Portfolio"
            className="w-full mb-4 p-3 rounded-xl bg-black/40"
            value={data.portfolio}
            onChange={(e) => setData({ ...data, portfolio: e.target.value })}
          />

          <button
            onClick={save}
            disabled={loading}
            className="w-full bg-[#556b2f] py-2 rounded-xl font-bold hover:bg-[#6f8f3a]"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>

          {error && <p className="text-red-400 mt-2">{error}</p>}
          {success && <p className="text-green-300 mt-2">{success}</p>}
        </div>

        {/* LIST */}
        <div className="max-w-3xl mx-auto mt-6 space-y-4">

          {profiles.map((p, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-xl p-4 rounded-xl border border-white/20 hover:scale-[1.01] transition"
            >
              <p>GitHub: {p.github}</p>
              <p>LinkedIn: {p.linkedin}</p>
              <p>Portfolio: {p.portfolio}</p>

              <div className="flex gap-3 mt-3">
                <button onClick={() => editProfile(p, i)} className="bg-yellow-500 px-3 py-1 rounded">
                  Edit
                </button>

                <button onClick={() => deleteProfile(i)} className="bg-red-500 px-3 py-1 rounded">
                  Delete
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}