"use client";

import { useState, useEffect } from "react";
import API from "@/utils/api";

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  // LOAD PREVIOUS RECORD
  useEffect(() => {
    const saved = localStorage.getItem("careerReport");

    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  const fetchCareer = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/ai/career-analysis",
        {
          resumeText: "Sample resume text here",
          interviewHistory: [],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);

      // SAVE RECORD
      localStorage.setItem(
        "careerReport",
        JSON.stringify(res.data)
      );

    } catch (err) {
      console.log(err);
      alert("Career analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = () => {
    localStorage.removeItem("careerReport");
    setData(null);
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-6">
        🚀 Career Dashboard
      </h1>

      <button
        onClick={fetchCareer}
        className="bg-cyan-500 px-6 py-3 rounded-lg text-black font-bold"
      >
        {loading ? "Analyzing..." : "Generate Career Report"}
      </button>

      {data && (
        <div className="mt-6 bg-gray-900 p-6 rounded-xl">

          <div className="text-center mb-4">
            <div className="text-5xl font-bold text-green-400">
              {data.careerScore || data.score}/100
            </div>
            <p className="text-gray-400">Career Score</p>
          </div>

          <p className="mb-2">
            <b>📊 Level:</b> {data.level}
          </p>

          <p className="mb-2">
            <b>💡 Feedback:</b> {data.feedback}
          </p>

          <div className="mb-4">
            <b>🚀 Next Steps:</b>

            <ul className="list-disc ml-6 mt-2">
              {(data.nextSteps || []).map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>

          <button
            onClick={deleteRecord}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
          >
            Delete Record
          </button>

        </div>
      )}

    </div>
  );
}