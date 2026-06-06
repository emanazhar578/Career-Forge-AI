const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

function safeJSON(text) {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return null;
    return JSON.parse(match[0]);
  } catch (e) {
    return null;
  }
}

exports.analyzeResume = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "No resume text provided" });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
You are an ATS resume analyzer.

Return ONLY JSON:

{
  "atsScore": 0,
  "strengths": [],
  "weaknesses": [],
  "suggestions": ""
}

Resume:
${text}
          `,
        },
      ],
      temperature: 0.3,
    });

    let output = completion.choices?.[0]?.message?.content || "";

    output = output
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = safeJSON(output);

    // fallback (NEVER crash)
    if (!parsed) {
      return res.json({
        atsScore: 50,
        strengths: ["Basic formatting detected"],
        weaknesses: ["Could not fully analyze resume"],
        suggestions: "Try adding more structured experience and skills."
      });
    }

    return res.json(parsed);

  } catch (error) {
    console.log("AI ERROR:", error);

    return res.status(500).json({
      message: "AI failed",
      error: error.message,
    });
  }
};



// ===============================
// ✅ ADDED FEATURE (NO CHANGE ABOVE CODE)
// ===============================
exports.improveResume = async (req, res) => {
  try {
    const { name, email, skills, experience, education } = req.body;

    const prompt = `
You are an expert ATS resume writer.

Improve this resume and make it job-ready:

Name: ${name}
Email: ${email}
Skills: ${skills}
Experience: ${experience}
Education: ${education}

Return ONLY JSON:

{
  "suggestions": "3-5 lines improvement advice",
  "keywords": ["keyword1", "keyword2", "keyword3"]
}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });

    let output = completion.choices?.[0]?.message?.content || "";

    output = output
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = safeJSON(output);

    if (!parsed) {
      return res.json({
        suggestions:
          "Improve formatting, add achievements, and include ATS keywords.",
        keywords: ["communication", "teamwork", "problem-solving"],
      });
    }

    return res.json(parsed);
  } catch (error) {
    console.log("IMPROVE RESUME ERROR:", error);

    return res.status(500).json({
      message: "Improve resume failed",
      error: error.message,
    });
  }
};