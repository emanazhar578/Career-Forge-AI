const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

console.log("GROQ KEY EXISTS:", !!process.env.GROQ_API_KEY);

function safeJSON(text) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;
    return JSON.parse(match[0]);
  } catch (e) {
    return null;
  }
}

// ==============================
// 🔥 ADDED: SAFE FALLBACK BUILDER
// ==============================
function buildFallback(careerScore, level) {
  return {
    feedback:
      careerScore >= 75
        ? "Excellent progress. You are job-ready, just polish advanced skills and keep building real-world projects."
        : careerScore >= 50
        ? "Good improvement, but you need more consistency in interview practice and resume optimization."
        : "You are in learning phase. Focus on basics, build projects and practice daily.",
    nextSteps:
      careerScore >= 75
        ? [
            "Apply for internships",
            "Build advanced projects",
            "Practice system design",
          ]
        : careerScore >= 50
        ? [
            "Daily mock interviews",
            "Improve coding skills",
            "Build 2–3 projects",
          ]
        : [
            "Learn fundamentals",
            "Practice coding daily",
            "Improve resume structure",
          ],
  };
}

exports.getCareerAnalysis = async (req, res) => {
  try {
    const {
      resumeScore = 0,
      interviewScore = 0,
      resumeText = "",
      interviewHistory = [],
    } = req.body;

    // REAL CAREER SCORE
    const careerScore = Math.round(
      (Number(resumeScore) + Number(interviewScore)) / 2
    );

    let level = "Beginner";

    if (careerScore >= 75) {
      level = "Advanced";
    } else if (careerScore >= 50) {
      level = "Intermediate";
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
Generate career feedback.

Career Score: ${careerScore}
Level: ${level}

Resume:
${resumeText}

Interview History:
${JSON.stringify(interviewHistory)}

Return ONLY JSON:

{
  "feedback": "3-4 lines",
  "nextSteps": ["step1","step2","step3"]
}
          `,
        },
      ],
      temperature: 0.3,
    });

    let output =
      completion.choices?.[0]?.message?.content || "";

    output = output
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = safeJSON(output);

    // ==============================
    // 🔥 ADDED SAFE FALLBACK FLOW
    // ==============================
    const fallback = buildFallback(careerScore, level);

    if (!parsed) {
      return res.json({
        resumeScore,
        interviewScore,
        careerScore,
        level,
        feedback: fallback.feedback,
        nextSteps: fallback.nextSteps,
      });
    }

    return res.json({
      resumeScore,
      interviewScore,
      careerScore,
      level,
      feedback: parsed.feedback,
      nextSteps: parsed.nextSteps || fallback.nextSteps,
    });

  } catch (err) {
    console.log("CAREER ERROR:", err.message);

    // ==============================
    // 🔥 ADDED SAFE ERROR RESPONSE
    // ==============================
    const fallback = buildFallback(
      Number(req.body.resumeScore || 0) +
        Number(req.body.interviewScore || 0),
      "Beginner"
    );

    res.status(500).json({
      message: "Career analysis failed",
      error: err.message,
      feedback: fallback.feedback,
      nextSteps: fallback.nextSteps,
    });
  }
};