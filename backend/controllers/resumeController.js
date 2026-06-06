const Groq = require("groq-sdk");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const Resume = require("../models/Resume");


// ===============================
// SAFE JSON PARSER
// ===============================
function safeJSONParse(text) {
  try {
    if (!text) throw new Error("Empty response");

    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found");

    return JSON.parse(match[0]);
  } catch (e) {
    console.log("JSON PARSE FAILED:", e.message);

    return {
      atsScore: 0,
      missingSkills: [],
      suggestions: "AI response format error",
    };
  }
}


// ===============================
// UPLOAD RESUME
// ===============================
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // ===============================
    // FILE TEXT EXTRACTION
    // ===============================
    let resumeText = "";

    try {
      const filePath = req.file.path;

      if (req.file.mimetype === "application/pdf") {
        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);
        resumeText = pdfData.text || "";
      } 
      else if (
        req.file.mimetype ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ) {
        const result = await mammoth.extractRawText({ path: filePath });
        resumeText = result.value || "";
      } 
      else {
        resumeText = req.file.originalname;
      }
    } catch (fileErr) {
      console.log("FILE PARSE ERROR:", fileErr.message);
      resumeText = req.file.originalname;
    }

    // ===============================
    // AI CALL
    // ===============================
    let aiResponse;

    try {
      const completion = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: `
You are an ATS resume analyzer.

Return ONLY valid JSON in this EXACT format:

{
  "atsScore": number,
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "suggestions": ""
}

Resume:
${resumeText.slice(0, 3000)}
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

      aiResponse = safeJSONParse(output);

    } catch (aiErr) {
      console.log("AI ERROR:", aiErr.message);

      aiResponse = {
        atsScore: 0,
        strengths: [],
        weaknesses: [],
        missingSkills: [],
        suggestions: "AI temporarily unavailable. Try again.",
      };
    }

    // ===============================
    // SAVE TO DB
    // ===============================
    await Resume.create({
      userId: req.user.id,
      file: req.file.filename,
      atsScore: aiResponse.atsScore,
      missingSkills: aiResponse.missingSkills,
      suggestions: aiResponse.suggestions,
    });

    // ===============================
    // RESPONSE (FIXED FOR FRONTEND)
    // ===============================
    return res.json({
      atsScore: aiResponse.atsScore || 0,
      strengths: aiResponse.strengths || [],
      weaknesses: aiResponse.weaknesses || [],
      missingSkills: aiResponse.missingSkills || [],
      suggestions: aiResponse.suggestions || ""
    });

  } catch (err) {
    console.log("UPLOAD CRASH:", err);

    return res.status(500).json({
      message: "Upload failed",
      error: err.message,
    });
  }
};


// ===============================
// GET RESUMES
// ===============================
exports.getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};