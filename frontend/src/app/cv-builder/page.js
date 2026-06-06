"use client";

import { useState } from "react";
import API from "@/utils/api";
import { FiHome, FiArrowLeft } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function CVBuilder() {
  const router = useRouter();

  const [data, setData] = useState({
    photo: "",
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    skills: "",
    experience: "",
    education: "",
  });

  const [template, setTemplate] = useState("modern");
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const improveResume = async () => {
    try {
      if (!data.name || !data.skills) {
        setError("Name and Skills required");
        return;
      }

      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await API.post("/ai/improve-resume", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAiResult(res.data || null);
    } catch (err) {
      setError(err.message || "AI failed");
    } finally {
      setLoading(false);
    }
  };

  const downloadResume = async () => {
    const html2pdf = (await import("html2pdf.js")).default;
    const element = document.getElementById("resume");

    html2pdf()
      .set({
        margin: 0,
        filename: `${data.name || "resume"}.pdf`,
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  const templates = {
    modern: { bg: "#556b2f", accent: "#dbe7c9" },
    corporate: { bg: "#f8fafc", accent: "#1d4ed8" },
    minimal: { bg: "#ffffff", accent: "#111111" },
    dark: { bg: "#0b0f19", accent: "#22c55e" },
    gradient: { bg: "linear-gradient(135deg,#667eea,#764ba2)", accent: "#fff" },
    creative: { bg: "#1f2937", accent: "#f59e0b" },
    executive: { bg: "#ffffff", accent: "#b91c1c" },
    tech: { bg: "#0a192f", accent: "#64ffda" },
  };

  const t = templates[template];

  const defaultAvatar =
    "https://api.dicebear.com/7.x/bottts/svg?seed=careerforge";

  return (
    <div className="min-h-screen text-white relative">

      <div className="fixed inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
          className="w-full h-full object-cover scale-105 blur-[2px]"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-[#556b2f]/20" />
      </div>

      <div className="flex justify-between items-center p-4 bg-white/10 backdrop-blur-xl border-b border-white/10">
        <button onClick={() => router.back()}>
          <FiArrowLeft />
        </button>

        <h1 className="text-[#dbe7c9] font-extrabold text-xl">
          CV BUILDER PRO
        </h1>

        <button onClick={() => router.push("/")}>
          <FiHome />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 p-4 justify-center">
        {Object.keys(templates).map((key) => (
          <button
            key={key}
            onClick={() => setTemplate(key)}
            className={`px-3 py-1 rounded ${
              template === key ? "bg-[#556b2f]" : "bg-white/10"
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">

        <div className="bg-white/10 backdrop-blur-xl p-5 rounded-xl">

          <input
            type="file"
            className="mb-3"
            onChange={(e) => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onloadend = () =>
                setData({ ...data, photo: reader.result });
              reader.readAsDataURL(file);
            }}
          />

          {["name","email","phone","location","linkedin","github","portfolio"].map((k)=>(
            <input
              key={k}
              placeholder={k}
              value={data[k]}
              onChange={(e)=>setData({...data,[k]:e.target.value})}
              className="w-full p-2 mb-2 bg-black/40 rounded"
            />
          ))}

          <textarea placeholder="Summary" className="w-full p-2 mb-2 bg-black/40"
            onChange={(e)=>setData({...data,summary:e.target.value})}/>

          <textarea placeholder="Skills" className="w-full p-2 mb-2 bg-black/40"
            onChange={(e)=>setData({...data,skills:e.target.value})}/>

          <textarea placeholder="Experience" className="w-full p-2 mb-2 bg-black/40"
            onChange={(e)=>setData({...data,experience:e.target.value})}/>

          <textarea placeholder="Education" className="w-full p-2 mb-2 bg-black/40"
            onChange={(e)=>setData({...data,education:e.target.value})}/>

          <div className="flex gap-3 mt-3">
            <button onClick={improveResume} className="bg-[#556b2f] px-4 py-2 rounded">
              ✨ Improve
            </button>

            <button onClick={downloadResume} className="bg-green-600 px-4 py-2 rounded">
              📥 PDF
            </button>
          </div>
        </div>

        <div
          id="resume"
          style={{
            display: "flex",
            width: "210mm",
            minHeight: "297mm",
            background: t.bg,
            fontFamily: "Arial",
          }}
        >

          <div style={{
            width: "30%",
            padding: 20,
            background: "rgba(0,0,0,0.4)",
            color: "#fff"
          }}>

            {/* ✅ ONLY CHANGE (AS REQUESTED) */}
            {data.photo ? (
              <img
                src={data.photo}
                style={{
                  width: 85,
                  height: 85,
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: 10,
                }}
              />
            ) : (
              <img
                src={defaultAvatar}
                style={{
                  width: 85,
                  height: 85,
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginBottom: 10,
                }}
              />
            )}

            <h3 style={{ color: t.accent }}>PROFILE</h3>

            <h2 style={{ color: t.accent }}>{data.name}</h2>

            <p>{data.email}</p>
            <p>{data.phone}</p>
            <p>{data.location}</p>

            <hr />

            <h3 style={{ color: t.accent, marginTop: 10 }}>CONTACT</h3>

            <p>{data.linkedin}</p>
            <p>{data.github}</p>
            <p>{data.portfolio}</p>

            <hr />

            <h3 style={{ color: t.accent }}>Skills</h3>
            <p>{data.skills}</p>
          </div>

          <div style={{ width: "70%", padding: 25, color: "#fff" }}>

            <h2 style={{ color: t.accent }}>Summary</h2>
            <p>{data.summary}</p>

            <h2 style={{ color: t.accent }}>Experience</h2>
            <p>{data.experience}</p>

            <h2 style={{ color: t.accent }}>Education</h2>
            <p>{data.education}</p>

            {aiResult && (
              <>
                <h2 style={{ color: t.accent }}>AI Tips</h2>
                <p>{aiResult.suggestions}</p>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}